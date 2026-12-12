import { workState, recordExpansionWork } from '../work-attribution.js';
import type { WorkScope } from '../work-attribution.js';
import { capturedDiagnostic, diagnosticLookup } from './diagnostics.js';
import { outputBoundary, OutputBoundaryFailure } from '../output-boundary.js';
import type { RunGit } from '../git-execution.js';
import { moduleLimitations } from '../qualification-policy.js';
import { completedMaterialization } from '../evaluation-state.js';
import { freezeOwned } from '../immutable.js';
import path from 'node:path';
import ts from 'typescript';
import { identityReference, canonical, compare, digest, methods, recordId, sessionId } from '../identity.js';
import type { DiscoveryResult, ModuleAnalysis } from '../evaluation.js';
import type { CapturedContentRecord, ContentResult } from '../evidence-access.js';
import type { ClaimContextRecord, ModuleClaim, ModuleExpansion, ModuleDiscoveryFacet, ProgramRecord, ProgramRecordStore, RecordId, SessionId, SourceEvidenceRecord } from '../records.js';
import { captureInputs } from './inputs.js';
import { prepareComposition } from './composition.js';
import { prepareDependencies } from './dependencies.js';
import { prepareExpansions } from './expansions.js';
import { captureRepository, repositoryInputMethod } from '../repository/capture.js';
import { deriveLayout, repositoryLayoutMethod } from '../repository/layout.js';

const method = `${methods.discovery};typescript@${ts.version}`;
const inputMethod = methods.inputs;

export type ProjectOpenResult =
  | { readonly status: 'opened'; readonly session: SessionId; readonly retainOpeningBasis: (store: ProgramRecordStore) => void; readonly analysis: ModuleAnalysis; readonly changed: () => Promise<boolean> }
  | { readonly status: 'project-open-failed'; readonly operational?: { readonly operation: string; readonly path: string; readonly reason: string }; readonly diagnostics: readonly { readonly code: number; readonly message: string }[] };

export interface ProjectOptions {
  readonly configPath: string;
  /** Every known generated-output destination must be supplied before any filesystem evidence is read. */
  readonly excludedOutputDirectories?: readonly string[];
}

/** Operational setup follows TS config inheritance/selection/resolution without executing target code. */
export async function openTypeScriptProject(options: ProjectOptions, runGit?: RunGit): Promise<ProjectOpenResult> {
  options = { ...options, excludedOutputDirectories: [...(options.excludedOutputDirectories ?? [])] };
  const environment = canonical([process.cwd(), process.env, process.versions]);
  const configPath = path.resolve(options.configPath);
  const base = path.dirname(configPath);
  let policy;
  try { policy = outputBoundary(options.excludedOutputDirectories ?? []); }
  catch (error) {
    if (!(error instanceof OutputBoundaryFailure)) throw error;
    return { status: 'project-open-failed', diagnostics: [], operational: {
      operation: 'resolve generated-output boundary', path: error.path, reason: error.reason,
    } };
  }
  const inputs = captureInputs(policy);
  const diagnostics: ts.Diagnostic[] = [];
  const parsed = ts.getParsedCommandLineOfConfigFile(configPath, { noEmit: true }, {
    ...inputs.system,
    readFile: name => {
      const text = inputs.system.readFile(name);
      if (text !== undefined) {
        // TS 6.0 omits root syntax errors from parsed.errors; keep this validation.
        const syntax = ts.parseConfigFileTextToJson(name, text);
        if (syntax.error) diagnostics.push(syntax.error);
      }
      return text;
    },
    onUnRecoverableConfigFileDiagnostic: diagnostic => diagnostics.push(diagnostic),
  });
  // An empty configured selection is meaningful, including `files: []`.
  const isEmpty = (diagnostic: ts.Diagnostic) => diagnostic.code === 18002 || diagnostic.code === 18003;
  diagnostics.push(...(parsed?.errors.filter(diagnostic => !isEmpty(diagnostic)) ?? []));
  const failure = (): ProjectOpenResult => {
    const seen = new Set<string>();
    return {
      status: 'project-open-failed',
      diagnostics: diagnostics.flatMap(diagnostic => {
        const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
        // Repeated parser reports are one occurrence; equal messages elsewhere remain distinct.
        const key = JSON.stringify([diagnostic.file ? path.resolve(diagnostic.file.fileName) : null,
          diagnostic.start, diagnostic.length, diagnostic.category, diagnostic.code, message]);
        if (seen.has(key)) return [];
        seen.add(key);
        const file = diagnostic.file;
        const position = file && diagnostic.start !== undefined
          ? ts.getLineAndCharacterOfPosition(file, diagnostic.start) : undefined;
        const location = file ? `${file.fileName}${position ? `:${position.line + 1}:${position.character + 1}` : ''}: ` : '';
        return [{ code: diagnostic.code, message: `${location}${message}` }];
      }),
    };
  };
  if (!parsed || diagnostics.length > 0) return failure();
  const host = ts.createCompilerHost(parsed.options, true);
  host.readFile = inputs.system.readFile;
  host.fileExists = inputs.system.fileExists;
  host.directoryExists = inputs.system.directoryExists;
  host.getDirectories = inputs.system.getDirectories;
  host.realpath = inputs.system.realpath!;
  host.readDirectory = inputs.system.readDirectory;
  host.getCurrentDirectory = () => base;
  host.writeFile = () => { throw new Error('Analysis must not emit'); };
  host.getSourceFile = (name, languageVersion, onError) => {
    const text = host.readFile(name);
    if (text === undefined) {
      onError?.('Source input unavailable');
      return undefined;
    }
    return ts.createSourceFile(name, text, languageVersion, true);
  };
  const program = ts.createProgram({
    rootNames: parsed.fileNames.filter(name => !inputs.excluded(name)), options: parsed.options, host,
    ...(parsed.projectReferences ? { projectReferences: parsed.projectReferences } : {}),
    configFileParsingDiagnostics: parsed.errors.filter(diagnostic => !isEmpty(diagnostic)),
  });
  diagnostics.push(...program.getOptionsDiagnostics(), ...program.getConfigFileParsingDiagnostics());
  if (diagnostics.length > 0) return failure();

  // Repository capture begins only after the configured project opens. Its
  // result is retained independently of later requested module evaluation.
  const repository = await captureRepository(configPath, policy, runGit);
  const repositoryBasis = canonical(repository);
  const layout = repository.status === 'available' ? deriveLayout(repository.evidence) : null;

  const session = sessionId();
  const repositoryId = recordId(session, 'repository-evidence', repositoryInputMethod);
  const openingBasis: readonly ProgramRecord[] = [{
    kind: 'session', id: session, session, method: methods.records,
    repository: repositoryId,
    methods: [...Object.values(methods), method, repositoryInputMethod, repositoryLayoutMethod],
    analysis: { provider: 'typescript', coverage: 'external-source-files-and-visible-named-ambient-modules',
      inputConsistency: 'first-observed', excludedOutputLocations: inputs.excludedLocationCount },
  },
  { kind: 'repository-evidence', id: repositoryId, session, method: `${repositoryInputMethod};${repositoryLayoutMethod}`, capture: repository, layout }];

  const materializers = new WeakMap<ProgramRecordStore, ReturnType<typeof prepareDiscovery>>();

  // Compiler state never escapes the language integration. Discovery writes domain records atomically.
  return { status: 'opened', session, retainOpeningBasis: store => store.put(openingBasis), changed: async () =>
    canonical([process.cwd(), process.env, process.versions]) !== environment || inputs.changed()
      || canonical(await captureRepository(configPath, policy, runGit)) !== repositoryBasis,
    analysis: { discover: (store, expansions, dependencies, work) => materialize(store, expansions ?? [], dependencies ?? false, work), acquireContent } };

  function acquireContent(store: ProgramRecordStore, subjectId: RecordId, work?: WorkScope): ContentResult {
    work?.check();
    const subject = store.lookup(subjectId);
    const unavailable = (reason: string): ContentResult => {
      work?.record('content', 'unavailable', { records: [], limitations: [reason] });
      return { status: 'unavailable', captures: [], limitations: [reason] };
    };
    if (!subject || subject.session !== session) return unavailable('Unknown subject in the opened project.');
    const mappings: { id: RecordId; path: string; expected?: string }[] = [];
    if (subject.kind === 'module') {
      const claim = store.get(subject.claim);
      if (claim.kind !== 'claim') throw new Error('Invalid module claim');
      const context = store.get(claim.context);
      if (context.kind !== 'claim-context') throw new Error('Invalid module context');
      for (const id of context.evidence) {
        const evidence = store.get(id);
        if (evidence.kind === 'source-evidence' && !mappings.some(item => item.path === evidence.path)) {
          mappings.push({ id, path: evidence.path, expected: evidence.contentDigest });
        }
      }
    } else if (subject.kind === 'repository-artifact') {
      const captured = store.get(subject.repository);
      if (captured.kind !== 'repository-evidence' || captured.capture.status !== 'available') return unavailable('Repository capture unavailable.');
      const artifact = subject.artifact;
      const sourcePath = artifact.kind === 'file' ? path.resolve(captured.capture.evidence.root, artifact.path)
        : artifact.link?.status === 'resolved' && artifact.link.targetKind === 'file' ? artifact.link.resolved : null;
      if (!sourcePath) return unavailable('Artifact is opaque, unresolved, or not a supported file.');
      mappings.push({ id: subject.id, path: sourcePath });
    } else return unavailable('Content requires a module or organization artifact.');
    const captures: RecordId[] = [];
    const limitations: string[] = [];
    for (const mapping of mappings) {
      work?.check();
      if (inputs.excluded(mapping.path)) { limitations.push('Mapped content is excluded by the shared output boundary.'); continue; }
      const id = recordId(session, 'captured-content', { method: methods.content, subject: identityReference(session, subject.id), mapping: identityReference(session, mapping.id) });
      const existing = store.lookup(id);
      if (existing) {
        if (existing.kind !== 'captured-content') throw new Error('Expected retained subject content');
        captures.push(id);
        work?.record('content', 'reused', { records: [id], limitations: existing.limitations });
        continue;
      }
      const text = inputs.system.readFile(mapping.path);
      if (text === undefined || text.includes('\u0000')) { limitations.push('Mapped content is unavailable or not supported text.'); continue; }
      if (mapping.expected !== undefined && digest(text) !== mapping.expected) throw new Error('Captured compiler content does not match its source evidence');
      const value = inputs.identity();
      const inputId = recordId(session, 'analysis-inputs', value);
      const record: CapturedContentRecord = { kind: 'captured-content', id, session, method: methods.content,
        subject: subject.id, mapping: mapping.id, inputs: inputId, path: mapping.path, text, contentDigest: digest(text), coverage: 'full-file',
        limitations: ['First-observed content; acquisition is not atomic.',
          'Full mapped file content can include code outside the selected subject.',
          ...(subject.kind === 'repository-artifact' ? ['Artifact placement does not establish documentation applicability or truth.'] : [])] };
      store.put([{ kind: 'analysis-inputs', id: inputId, session, method: inputMethod, value }, record]);
      captures.push(id);
      work?.record('content', 'established', { records: [id], limitations: record.limitations });
    }
    if (!mappings.length) limitations.push('No supported source mapping is established.');
    if (limitations.length) work?.record('content', 'unavailable', { records: [], limitations });
    return { status: captures.length === 0 ? 'unavailable' : limitations.length ? 'partial' : 'available', captures, limitations };
  }

  function materialize(store: ProgramRecordStore, expansions: readonly ModuleExpansion[], dependencies: boolean, work?: WorkScope) {
    work?.check();
    let discovery = materializers.get(store);
    if (!discovery) { discovery = prepareDiscovery(); materializers.set(store, discovery); }
    return discovery(store, expansions, dependencies, work);
  }

  function prepareDiscovery() {
    const checker = program.getTypeChecker();
    const files = [...program.getSourceFiles()].sort((a, b) => compare(a.fileName, b.fileName));
    const encountered = diagnosticLookup(program.getSyntacticDiagnostics());
    const roots = new Set(program.getRootFileNames());
    const candidates: { key: string; name: string | null; compilerName: string | null; symbol: ts.Symbol | undefined;
      declarations: readonly ts.Declaration[]; discoveryFacets: ModuleDiscoveryFacet[] }[] = [];
    for (const file of files) {
      if (!ts.isExternalModule(file)) continue;
      candidates.push({
        key: `source:${host.getCanonicalFileName(file.fileName)}`, name: file.moduleName ?? null,
        symbol: checker.getSymbolAtLocation(file),
        compilerName: checker.getSymbolAtLocation(file)?.getName() ?? null, declarations: [file],
        discoveryFacets: [program.isSourceFileFromExternalLibrary(file) ? 'external' : 'project',
          file.isDeclarationFile ? 'declaration-only' : 'implementation-available'],
      });
    }
    for (const symbol of checker.getAmbientModules()) {
      const declarations = symbol.getDeclarations() ?? [];
      candidates.push({
        key: `ambient:${symbol.getName()}`, name: symbol.getName().replace(/^"|"$/g, ''),
        symbol,
        compilerName: symbol.getName(), declarations,
        discoveryFacets: ['ambient',
          ...(declarations.some(declaration => !program.isSourceFileFromExternalLibrary(declaration.getSourceFile())) ? ['project' as const] : []),
          ...(declarations.some(declaration => program.isSourceFileFromExternalLibrary(declaration.getSourceFile())) ? ['external' as const] : []),
          ...(declarations.length > 0 && declarations.every(declaration =>
          declaration.getSourceFile().isDeclarationFile || (ts.getCombinedModifierFlags(declaration) & ts.ModifierFlags.Ambient) !== 0)
          ? ['declaration-only' as const] : [])],
      });
    }
    candidates.sort((a, b) => compare(a.key, b.key));
    const moduleKeys = new Map(candidates.filter(candidate => candidate.symbol).map(candidate => [candidate.symbol!, candidate.key]));
    const resolutions: { node: ts.StringLiteralLike; targetKey: string | undefined }[] = [];
    const visit = (node: ts.Node): void => {
      const specifier = ts.isImportDeclaration(node) || ts.isExportDeclaration(node) ? node.moduleSpecifier
        : ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference) ? node.moduleReference.expression
          : ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument) ? node.argument.literal
            : ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword ? node.arguments[0] : undefined;
      if (specifier && ts.isStringLiteralLike(specifier)) {
        const symbol = checker.getSymbolAtLocation(specifier);
        resolutions.push({ node: specifier, targetKey: symbol ? moduleKeys.get(symbol) : undefined });
      }
      ts.forEachChild(node, visit);
    };
    files.forEach(visit);
    // Evidence can refer to one captured file thousands of times. Reuse its
    // content digest only within this discovery, keyed by the compiler object
    // rather than a path that could denote different input in another opening.
    const sourceDigests = new Map<ts.SourceFile, string>();
    const sourceDigest = (file: ts.SourceFile): string => {
      let value = sourceDigests.get(file);
      if (value === undefined) {
        value = digest(file.text);
        sourceDigests.set(file, value);
      }
      return value;
    };
    let core: { globalContext: RecordId; moduleIds: RecordId[] } | undefined;
    type Retained<T> = { value: T; revision: number | null };
    const current = <T>(entry: Retained<T> | undefined): T | undefined =>
      entry && (entry.revision === null || entry.revision === inputs.revision()) ? entry.value : undefined;
    const keep = <T>(value: T, complete: boolean, revision: number): Retained<T> => ({ value, revision: complete ? null : revision });
    const expansionCache = new Map<string, Retained<ReturnType<ReturnType<typeof prepareExpansions>>>>();
    let compositionCache: Retained<ReturnType<ReturnType<typeof prepareComposition>>> | undefined;
    let dependencyCache: Retained<ReturnType<ReturnType<typeof prepareDependencies>>> | undefined;
    const results = new Map<string, Retained<DiscoveryResult>>();
    return function discover(store: ProgramRecordStore, requested: readonly ModuleExpansion[], dependencies: boolean, work?: WorkScope): DiscoveryResult {
      work?.check();
      const requestKey = canonical([[...new Set(requested)].sort(compare), dependencies]);
      const prior = current(results.get(requestKey));
      if (prior) {
        attribute(prior, true, true, true);
        return prior;
      }
      const reusedCore = core !== undefined;
      // Acquire dependency inputs before deciding whether partial expansions need another attempt.
      const cachedDependencies = dependencies ? current(dependencyCache) : undefined;
      const preparedDependencies = dependencies && !cachedDependencies ? prepareDependencies(program, host, candidates) : undefined;
      const dependencyRevision = inputs.revision();
      const existingExpansions = requested.filter(requirement => requirement !== 'composition');
      const expansionKey = canonical([...new Set(existingExpansions)].sort(compare));
      const cachedExpansions = current(expansionCache.get(expansionKey));
      const preparedExpansions = existingExpansions.length && !cachedExpansions
        ? prepareExpansions(checker, candidates, existingExpansions) : undefined;
      const expansionRevision = inputs.revision();
      const cachedComposition = requested.includes('composition') ? current(compositionCache) : undefined;
      const preparedComposition = requested.includes('composition') && !cachedComposition ? prepareComposition(program, candidates) : undefined;
      const compositionRevision = inputs.revision();
      const capturedInputs = {
        method, methods, configPath, cwd: base, node: process.versions.node,
        repository, repositoryMethods: [repositoryInputMethod, repositoryLayoutMethod],
        platform: process.platform, arch: process.arch, inputs: inputs.identity(),
        options: parsed!.options, roots: program.getRootFileNames(),
        sources: files.map(file => [file.fileName, sourceDigest(file)]),
        population: candidates.map(candidate => candidate.key),
      };
      const inputId = recordId(session, 'analysis-inputs', capturedInputs);
      const records: ProgramRecord[] = [...openingBasis, { kind: 'analysis-inputs', id: inputId, session, method: inputMethod, value: capturedInputs }];
      const evidence = (declaration: ts.Node, compilerName: string | null, resolution?: SourceEvidenceRecord['resolution'], dependencyResolution?: SourceEvidenceRecord['dependencyResolution']): RecordId => {
        // Retain enough enclosing syntax to show declaration/export/import relationships.
        if (ts.isVariableDeclaration(declaration) || ts.isBindingElement(declaration)
          || ts.isExportSpecifier(declaration) || ts.isImportSpecifier(declaration)) {
          for (let parent: ts.Node | undefined = declaration.parent; parent && !ts.isSourceFile(parent); parent = parent.parent) {
            if (ts.isVariableStatement(parent) || ts.isExportDeclaration(parent) || ts.isImportDeclaration(parent)) {
              declaration = parent;
              break;
            }
            if (ts.isFunctionLike(parent)) break;
          }
        }
        const file = declaration.getSourceFile();
        const start = ts.isSourceFile(declaration) ? 0 : declaration.getStart(file);
        const position = (offset: number) => {
          const point = file.getLineAndCharacterOfPosition(offset);
          return { line: point.line + 1, column: point.character + 1 };
        };
        // Capture from the already-observed compiler input; presentation never rereads source.
        const span = ts.isSourceFile(declaration) ? '' : file.text.slice(start, declaration.end);
        let excerpt = '', characters = 0, kept = 0, line = 0;
        for (const character of span) {
          characters++;
          if (character === '\n') line++;
          if (kept < 300 && line < 4) { excerpt += character; kept++; }
        }
        const detail: SourceEvidenceRecord = {
          kind: 'source-evidence', id: recordId(session, 'source', [file.fileName, start, declaration.end, ts.isSourceFile(declaration) ? 'file' : 'span', compilerName, resolution ? { ...resolution, target: identityReference(session, resolution.target) } : null, dependencyResolution ?? null]),
          session, method, path: file.fileName, contentDigest: sourceDigest(file),
          start, length: declaration.end - start,
          location: ts.isSourceFile(declaration) ? { association: 'file' } : {
            association: 'span', from: position(start), to: position(declaration.end),
            excerpt: { text: excerpt, omittedCharacters: characters - kept },
          },
          configuredRoot: roots.has(file.fileName), compilerName,
          ...(resolution ? { resolution } : {}),
          ...(dependencyResolution ? { dependencyResolution } : {}),
        };
        records.push(detail);
        return detail.id;
      };
      const qualifications = (sourceFiles: readonly ts.SourceFile[], projectWide: boolean) => encountered(sourceFiles, projectWide)
        .map(capturedDiagnostic)
        .sort((a, b) => a.code - b.code || compare(a.category, b.category));
      const makeContext = (scope: 'configured-project' | RecordId, evidenceIds: readonly RecordId[], sourceFiles: readonly ts.SourceFile[]): RecordId => {
        const relevant = qualifications(sourceFiles, scope === 'configured-project');
        const context: ClaimContextRecord = {
          kind: 'claim-context', id: recordId(session, 'context', scope === 'configured-project' ? scope : identityReference(session, scope)), session, method,
          scope, evidence: [...new Set(evidenceIds)], status: 'mechanically-derived',
          guarantee: relevant.length > 0
            ? 'Compiler-established module information with encountered syntax diagnostics; correctness is qualified.'
            : 'Module membership established by the supported TypeScript compiler operations.',
          limitations: [moduleLimitations.population,
            ...(inputs.excludedLocationCount > 0 ? [moduleLimitations.excludedOutput] : []),
            moduleLimitations.firstObserved,
            ...(relevant.length > 0 ? ['Encountered syntax diagnostics may limit the module interpretation.'] : [])],
          diagnostics: relevant,
        };
        records.push(context);
        return context.id;
      };
      const materializeCore = () => {
        const resolutionEvidence = resolutions.map(({ node, targetKey }, order) => ({ node, order, id: evidence(node, null, {
          writtenSpecifier: node.text, target: targetKey ? recordId(session, 'module', targetKey) : null,
          status: targetKey ? 'established' : 'not-established',
        }) }));
        const resolutionsByFile = new Map<ts.SourceFile, typeof resolutionEvidence>();
        for (const item of resolutionEvidence) {
          const file = item.node.getSourceFile(), bucket = resolutionsByFile.get(file) ?? [];
          bucket.push(item); resolutionsByFile.set(file, bucket);
        }
        const globalContext = makeContext('configured-project', [...files.map(file => evidence(file, null)), ...resolutionEvidence.map(item => item.id)], files);
        const moduleIds: RecordId[] = [];
        const mnemonic = (candidate: typeof candidates[number]): Pick<ModuleClaim['information'], 'handle' | 'handleProvenance'> => {
          // Declared export names are conceptual recognition evidence, not inferred module responsibilities.
          const exported = [...(candidate.symbol?.exports?.values() ?? [])].filter(symbol => !symbol.getName().startsWith('__'));
          exported.sort((a, b) => Number(Boolean(b.flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Function)))
            - Number(Boolean(a.flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Function))) || compare(a.getName(), b.getName()));
          const types = exported.filter(symbol => Boolean(symbol.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)));
          // A mostly-type module is better cued by an actual exported type than by a lone helper predicate.
          const representative = types.length >= 3 && types.length * 2 > exported.length
            ? [...types].sort((a, b) => compare(a.getName(), b.getName())) : exported;
          const source = candidate.declarations.find(ts.isSourceFile);
          const basename = source ? path.basename(source.fileName).replace(/(?:\.d)?\.[cm]?[jt]sx?$/i, '') : null;
          const filename = basename && !['index', 'main', 'entry', 'mod'].includes(basename.toLowerCase()) ? basename : null;
          const exportCue = representative.map(symbol => {
            if (symbol.getName() !== 'default') return symbol.getName();
            const named = symbol.getDeclarations()?.find(node => (ts.isClassDeclaration(node) || ts.isFunctionDeclaration(node)) && node.name);
            return named && (ts.isClassDeclaration(named) || ts.isFunctionDeclaration(named)) ? named.name?.text : undefined;
          }).find(Boolean);
          const cue = candidate.name ?? filename ?? exportCue;
          const handleProvenance = candidate.name ? 'language-name' : filename ? 'source-basename' : exportCue ? 'declared-export' : 'anonymous-fallback';
          const slug = cue?.replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').replace(/([a-z0-9])([A-Z])/g, '$1-$2')
            .normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
          // Preserve the established handle naming method, including its reserved spellings; compact lookup is retired.
          const handle = slug && /^(?:module|group)-[a-f0-9]{8,64}$/.test(slug) ? `handle-${slug}` : slug || 'anonymous';
          return { handle, handleProvenance: slug ? handleProvenance : 'anonymous-fallback' };
        };
        for (const candidate of candidates) {
          const id = recordId(session, 'module', candidate.key);
          const claim = recordId(session, 'claim', identityReference(session, id));
          const context = makeContext(id, [...candidate.declarations.map(declaration => evidence(declaration, candidate.compilerName)),
            ...[...new Set(candidate.declarations.map(declaration => declaration.getSourceFile()))]
              .flatMap(file => resolutionsByFile.get(file) ?? [])
              .filter(item => candidate.declarations.some(declaration => item.node.getSourceFile() === declaration.getSourceFile()
                && item.node.pos >= declaration.pos && item.node.end <= declaration.end))
              .sort((a, b) => a.order - b.order).map(item => item.id)],
            candidate.declarations.map(declaration => declaration.getSourceFile()));
          records.push({ kind: 'module', id, session, method, claim }, {
            kind: 'claim', id: claim, session, method, subject: id, context,
            information: { type: 'module', name: candidate.name,
              ...mnemonic(candidate), handleStatus: 'generated-navigation-aid',
              discoveryFacets: candidate.discoveryFacets },
          });
          moduleIds.push(id);
        }
        return { globalContext, moduleIds };
      };
      const { globalContext, moduleIds } = core ?? materializeCore();
      const expansions = preparedExpansions?.(session, evidence);
      const composition = preparedComposition?.(session, evidence);
      const dependencyResult = preparedDependencies?.(session, evidence);
      const firstRetained = new Set<RecordId>();
      store.put([...records, ...(expansions?.records ?? []), ...(dependencyResult?.records ?? []), ...(composition?.records ?? [])]
        .map(record => {
          if (record.kind !== 'claim-context') return record;
          // A repeated claim keeps the input basis on which it was first established.
          // The store still checks every other field for immutable-record collisions.
          const retained = store.lookup(record.id);
          if (!retained) firstRetained.add(record.id);
          if (retained && retained.kind !== 'claim-context') throw new Error('Expected historical Claim context');
          const basis = retained?.inputs ?? inputId;
          return { ...record, inputs: basis };
        }));
      core ??= { globalContext, moduleIds };
      if (expansions) expansionCache.set(expansionKey, keep(expansions, expansions.results.every(completedMaterialization), expansionRevision));
      if (composition) compositionCache = keep(composition, composition.results.every(completedMaterialization), compositionRevision);
      if (dependencyResult) dependencyCache = keep(dependencyResult, completedMaterialization(dependencyResult.result), dependencyRevision);
      const selectedExpansions = expansions ?? cachedExpansions;
      const selectedComposition = composition ?? cachedComposition;
      const selectedDependencies = dependencyResult ?? cachedDependencies;
      // If later preparation acquired inputs, an earlier partial component must retry next time.
      const stable = (!existingExpansions.length || current(expansionCache.get(expansionKey)) !== undefined)
        && (!requested.includes('composition') || current(compositionCache) !== undefined)
        && (!dependencies || current(dependencyCache) !== undefined);
      const result: DiscoveryResult = {
        ...(stable ? { retryBasis: inputId } : {}),
        session, modules: moduleIds, contexts: [globalContext], applicability: 'applicable', availability: 'available',
        execution: 'completed', materialization: 'full', reason: null, cost: { measure: 'module-count', value: moduleIds.length },
        ...(requested.length ? { expansions: [...(selectedExpansions?.results ?? []), ...(requested.includes('composition') ? selectedComposition?.results ?? [] : [])] } : {}),
        ...(dependencies && selectedDependencies ? { dependencies: selectedDependencies.result } : {}),
      };
      freezeOwned(result);
      if (stable) results.set(requestKey, keep(result,
        (result.expansions ?? []).every(completedMaterialization) && (!result.dependencies || completedMaterialization(result.dependencies)), inputs.revision()));
      attribute(result, reusedCore, !!cachedExpansions, !!cachedComposition, !!cachedDependencies, firstRetained);
      return result;

      function attribute(result: DiscoveryResult, reusedCore: boolean, reusedExpansions: boolean,
        reusedComposition: boolean, reusedDependencies = true, firstRetained = new Set<RecordId>()) {
        work?.record('provider-modules', reusedCore ? 'reused' : 'established', {
          records: result.contexts, state: workState(result), limitations: ['Materialization over captured Session inputs; no new freshness guarantee.'],
        }, result.contexts.filter(id => firstRetained.has(id)));
        if (work) recordExpansionWork(work, 'provider-expansion', (result.expansions ?? []).map(expansion => ({
          requirement: expansion.requirement,
          disposition: (expansion.requirement === 'composition' ? reusedComposition : reusedExpansions) ? 'reused' : 'established',
          records: expansion.contexts, state: expansion, firstRetained: expansion.contexts.filter(id => firstRetained.has(id)),
        })));
        if (result.dependencies) work?.record('provider-dependencies', reusedDependencies ? 'reused' : 'established', {
          records: result.dependencies.contexts, state: workState(result.dependencies),
        }, result.dependencies.contexts.filter(id => firstRetained.has(id)));
      }
    };
  }
}
