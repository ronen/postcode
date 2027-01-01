import { nativeCoverage } from './native-coverage.js';
import type { OrganizationEvaluationRecord } from '../organization/records.js';
import type { ContributionLedger } from './ledger.js';
import { completedAvailable } from '../evaluation-state.js';
import type { DependencyEvaluationRecord } from '../dependencies/records.js';
import type { MethodPass } from './method-authority.js';
import { providerPublisher } from './method-authority.js';
import { nativeIdentity, nativeRecordEntity, programProviderIdentityAuthority } from './native-identity.js';
import { digest, identityReference, methods, recordId } from '../identity.js';
import type { ClaimContextRecord, EvaluationRecord, ProgramRecord, ProgramRecordStore, RecordId, SessionId } from '../records.js';
import { sessionLedger } from './modules.js';
import type { EntityId, ItemAddress, SubmittedInvestigram } from './model.js';
import type { ProductionHandle } from './production.js';
import { isNativeFinding } from './native-contract.js';

const publisher = providerPublisher();
export const nativePasses = publisher.passes;
export const ownsNativeFinding = publisher.owns;

type NativeEntity = Extract<ProgramRecord, { kind: 'module' | 'symbol' | 'group' }>;
export function nativeEntity(store: ProgramRecordStore, id: RecordId): EntityId | undefined {
  const value = store.get(id);
  return value.kind === 'module' || value.kind === 'symbol' || value.kind === 'group'
    ? nativeRecordEntity(sessionLedger(store, value.session), value) : undefined;
}
/** Derived providers retain attempt-specific support records. Equality uses their statement,
 * actual qualification and fixed input population, not incidental evaluation record identity. */
export function nativeFindingKey(store: ProgramRecordStore, id: RecordId): string {
  const value = store.get(id), ref = (id: RecordId | null) => identityReference(value.session, id);
  if (value.kind !== 'claim' || !['module-placement', 'group-properties', 'dependency-organization'].includes(value.information.type)) {
    return `native-finding ${ref(id)}`;
  }
  const own = store.get(value.context);
  if (own.kind !== 'claim-context') throw new Error('Expected native Claim context');
  const qualification = { method: own.method, scope: own.scope === 'configured-project' ? own.scope : ref(own.scope),
    evidence: own.evidence.map(ref), status: own.status, guarantee: own.guarantee, limitations: own.limitations, diagnostics: own.diagnostics };
  let statement: unknown;
  const info = value.information;
  if (info.type === 'module-placement') statement = { ...info, groups: info.groups.map(ref), candidates: info.candidates.map(ref), artifacts: info.artifacts.map(ref) };
  if (info.type === 'group-properties') {
    const evaluation = store.get(info.evaluation);
    if (evaluation.kind !== 'organization-evaluation') throw new Error('Expected property evaluation');
    const modules = store.get(evaluation.moduleEvaluation);
    if (modules.kind !== 'evaluation') throw new Error('Expected property module population');
    const { evaluation: _evaluation, ...properties } = info;
    statement = { ...properties, population: modules.modules.map(ref), placement: evaluation.placement };
  }
  if (info.type === 'dependency-organization') {
    const endpoint = (value: typeof info.occurrences[number]['source']) => ({ ...value, groups: value.groups.map(ref),
      candidates: value.candidates.map(ref), artifacts: value.artifacts.map(ref), evidence: value.evidence.map(ref),
      claims: value.claims.map(id => nativeFindingKey(store, id)) });
    statement = { type: info.type, scheme: info.scheme, classification: info.classification, occurrences: info.occurrences.map(occurrence => ({
      ...occurrence, occurrence: ref(occurrence.occurrence), source: endpoint(occurrence.source), target: endpoint(occurrence.target),
      pairs: occurrence.pairs.map(pair => ({ ...pair, source: ref(pair.source), target: ref(pair.target), commonAncestors: pair.commonAncestors.map(ref), containment: pair.containment.map(ref) })),
    })) };
  }
  return `native-finding ${digest({ method: value.method, subject: ref(value.subject), statement, qualification })}`;
}

/** Explicit participants in a provider statement, without identifying a relationship as an Entity. */
function referents(store: ProgramRecordStore, value: ProgramRecord): readonly RecordId[] {
  const ids: RecordId[] = [];
  if (value.kind === 'claim') {
    ids.push(value.subject);
    const info = value.information;
    if (info.type === 'export') ids.push(...[info.symbol, info.origin, ...info.routes.map(route => route.via)].filter((id): id is RecordId => id !== null));
    if (info.type === 'dependency' || info.type === 'group-containment') ids.push(info.child);
    if (info.type === 'module-placement') ids.push(...info.groups, ...info.candidates);
    if (info.type === 'documentation-association' || info.type === 'dependency-organization') {
      ids.push(...referents(store, store.get(value.subject)));
    }
    if (info.type === 'dependency-organization') for (const occurrence of info.occurrences) {
      ids.push(...occurrence.source.groups, ...occurrence.source.candidates, ...occurrence.target.groups, ...occurrence.target.candidates);
    }
  }
  if (value.kind === 'dependency-occurrence') ids.push(value.owner, ...(value.target ? [value.target] : []));
  if (value.kind === 'dependency-coverage' && value.owner) ids.push(value.owner);
  return [...new Set(ids)].filter(id => { const item = store.get(id); return item.kind === 'module' || item.kind === 'symbol' || item.kind === 'group'; });
}

/** Exact correspondence, including the identifying findings already migrated in M2. No delivery. */
export function nativeItem(store: ProgramRecordStore, id: RecordId): ItemAddress | undefined {
  const value = store.get(id), ledger = sessionLedger(store, value.session);
  if (value.kind === 'module' || value.kind === 'symbol' || value.kind === 'group') return nativeItem(store, value.claim);
  const module = value.kind === 'claim' && value.information.type === 'module';
  const owner = ledger.established(module ? `module-identification ${identityReference(value.session, id)}` : nativeFindingKey(store, id));
  return owner ? { investigram: owner, item: module ? 'identification' : 'finding' } : undefined;
}

/** Find the provider's explicit semantic support, without enumerating unrelated stored findings. */
export function nativeFindingRecords(store: ProgramRecordStore, ids: readonly RecordId[]): readonly ProgramRecord[] {
  const found = new Map<RecordId, ProgramRecord>();
  const visit = (id: RecordId) => {
    if (found.has(id)) return;
    const value = store.get(id);
    if (value.kind === 'module' || value.kind === 'symbol' || value.kind === 'group') { visit(value.claim); return; }
    if (!isNativeFinding(value)) return;
    found.set(id, value);
    if (value.kind === 'claim') {
      const info = value.information;
      if (info.type === 'export') { if (info.symbol) visit(info.symbol); if (info.origin) visit(info.origin); }
      if (info.type === 'documentation-association') { visit(value.subject); visit(info.assertion); }
      if (info.type === 'dependency') { visit(value.subject); visit(info.child); info.occurrences.forEach(visit); }
      if (info.type === 'group-containment') { visit(value.subject); visit(info.child); }
      if (info.type === 'module-placement') { visit(value.subject); [...info.groups, ...info.candidates].forEach(visit); }
    }
    if (value.kind === 'dependency-occurrence') { visit(value.owner); if (value.target) visit(value.target); }
  };
  ids.forEach(visit);
  return [...found.values()];
}

/**
 * Retain exact provider statements once, with separately attributed deterministic uses.
 * Caller-supplied input records name actual retained inputs to a deriving producer. Compiler
 * findings independently obtained from source supply no such list. Fixed input is not an
 * acquired evolving inventory and a recomputation never renews a displaced use.
 */
export function contributeNativeFindings(store: ProgramRecordStore, session: SessionId, ids: readonly RecordId[],
  inputs: readonly RecordId[] = [], dependency?: DependencyEvaluationRecord): void {
  const ledger = sessionLedger(store, session);
  if (dependency && (dependency.session !== session || store.lookup(dependency.id) !== dependency)) {
    throw new Error('Expected the retained dependency evaluation');
  }
  const pending = nativeFindingRecords(store, dependency ? [...ids, ...dependency.coverage] : ids).filter(value => !nativeItem(store, value.id));
  const key = (id: RecordId) => nativeFindingKey(store, id);
  const localEntity = (id: RecordId) => `native ${identityReference(session, id)}`;
  const context = (value: ProgramRecord): ClaimContextRecord => {
    if (!('context' in value)) throw new Error('Native finding has no Claim context');
    const result = store.get(value.context);
    if (result.kind !== 'claim-context') throw new Error('Expected native Claim context');
    return result;
  };
  // A coverage record describes a single request. The policy selects the complete
  // module population on this evaluation, including already contributed records.
  const groups = new Map<RecordId, RecordId[]>();
  // An incomplete pass still contributes its individual records. It cannot
  // establish a complete ordered coverage concern for any particular owner.
  const coverage = dependency && (!ledger.maintained || completedAvailable(dependency)) ? dependency.coverage : [];
  for (const id of coverage) {
    const record = store.get(id);
    if (record.kind !== 'dependency-coverage') throw new Error('Expected dependency coverage');
    if (!record.owner) continue;
    const records = groups.get(record.owner) ?? [];
    records.push(id);
    groups.set(record.owner, records);
  }
  const organizing: SubmittedInvestigram[] = [];
  const assessments: MethodPass[] = [];
  if (ledger.maintained && dependency && completedAvailable(dependency)) {
    const project = new Set(dependency.projectModules);
    for (const module of new Set([...project, ...groups.keys()])) {
      const entity = nativeEntity(store, module)!;
      for (const attribute of project.has(module) ? ['dependency', 'dependency-coverage'] : ['dependency-coverage']) {
        const inquiry = ledger.attribute(entity, attribute).maintainer!;
        if (ledger.assessment(inquiry)) continue;
        assessments.push({ subject: { inquiry }, evaluation: dependency.id,
          scope: attribute === 'dependency' ? 'Recognized relationships and occurrences of this project module'
            : 'Ordered recognition records for this owner',
          limitations: ['Only the requests recognized on the captured pass. Coverage does not establish inspection of an excluded interior.'] });
      }
    }
    // Partial passes may already have supplied the individual statements.
    // Only the complete pass can select the collection, including an empty one.
    for (const id of [...dependency.relationships, ...dependency.occurrences]) {
      const value = store.get(id);
      const owner = value.kind === 'claim' ? value.subject : value.kind === 'dependency-occurrence' ? value.owner : null;
      if (!owner || !project.has(owner)) continue;
      const entity = nativeEntity(store, owner)!;
      if (ledger.assessment(ledger.attribute(entity, 'dependency').maintainer!)) continue;
      const providerKey = 'use ' + key(id);
      organizing.push({ key: providerKey, providerKey,
        qualification: { status: 'organizing-policy', limitations: ['Recognized on the captured dependency pass.'] },
        declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity,
          attribute: value.kind === 'claim' ? 'dependency' : 'dependency-occurrence' },
          members: [{ kind: 'item', item: nativeItem(store, id) ?? { investigram: { local: key(id) }, item: 'finding' } }] }] });
    }
  }
  for (const [module, records] of groups) {
    const entity = nativeEntity(store, module);
    if (!entity) throw new Error('Expected a module for recognition coverage');
    const method = context(store.get(records[0]!)).method;
    if (records.some(id => context(store.get(id)).method !== method)) throw new Error('Mixed dependency recognition methods');
    const providerKey = 'coverage ' + digest([method, identityReference(session, module), records.map(key)]);
    if (ledger.established(providerKey) || (ledger.maintained && ledger.assessment(ledger.attribute(entity, 'dependency-coverage').maintainer!))) continue;
    organizing.push({ key: providerKey, providerKey,
      qualification: { status: 'organizing-policy', limitations: ['Groups the exact recognition coverage records for this module and method. No additional recognition guarantee.'] },
      declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute: 'dependency-coverage' },
        members: records.map(id => ({ kind: 'item', item: nativeItem(store, id) ?? { investigram: { local: key(id) }, item: 'finding' } })) }] });
  }
  if (!pending.length && !organizing.length && !assessments.length) return;
  const inputItems = [...new Map(inputs.map(id => {
    const item = nativeItem(store, id);
    if (!item) throw new Error(`Expected contributed native input: ${id}`);
    return [JSON.stringify(item), item] as const;
  })).values()];
  const productions = new Map<string, { production: ProductionHandle; investigrams: SubmittedInvestigram[] }>();
  const batch = (method: string) => {
    let found = productions.get(method);
    if (!found) {
      const production = ledger.begin({ nativeIdentityAuthority: programProviderIdentityAuthority, producer: { mechanism: 'mechanical', method, agent: null },
        id: recordId(session, 'production', ['native-findings', method, pending.map(value => identityReference(session, value.id))]) });
      inputItems.forEach(item => production.item(item));
      production.supplied(inputs);
      found = { production, investigrams: [] }; productions.set(method, found);
    }
    return found;
  };
  const targetEntity = (id: RecordId): EntityId | { local: string } | undefined => {
    const value = store.get(id);
    if (value.kind !== 'module' && value.kind !== 'symbol' && value.kind !== 'group') return undefined;
    return nativeEntity(store, id) ?? { local: localEntity(id) };
  };
  for (const value of pending) {
    const own = context(value), producer = batch(own.method);
    producer.production.supplied([value.id, own.id, ...own.evidence]);
    const identification = value.kind === 'claim' && (value.information.type === 'symbol' || value.information.type === 'group');
    const subject = value.kind === 'claim' ? value.subject : value.kind === 'dependency-occurrence' ? value.owner : null;
    const entity = subject ? targetEntity(subject) : undefined;
    const native = identification ? store.get(value.subject) as NativeEntity : null;
    const item: SubmittedInvestigram = { key: key(value.id), providerKey: key(value.id),
      ...(native && !nativeEntity(store, native.id) ? { entities: [{ key: localEntity(native.id), entityKind: native.kind, native: nativeIdentity(native) }] } : {}),
      items: [{ key: 'finding', type: 'native-finding', body: { record: value.id, finding: value }, evidence: [value.id],
        referents: referents(store, value).map(id => targetEntity(id)!), qualification: {
          status: value.kind === 'recorded-assertion' ? 'recorded-assertion' : 'mechanically-derived',
          scope: own.scope === 'configured-project' ? own.scope : identityReference(session, own.scope),
          guarantee: own.guarantee, limitations: own.limitations, contexts: [own.id],
        } }],
    };
    producer.investigrams.push(item);
    if (!entity) continue;
    const attribute = identification ? 'name' : value.kind === 'claim' ? value.information.type : value.kind;
    // Identification establishes the Entity here. Other expansion and
    // organization tasks are assessed from explicit coverage once all
    // identities exist, including those with no positive finding.
    if (ledger.maintained && !identification) continue;
    // A new native finding does not implicitly amend an occupied concern.
    if (ledger.maintained && typeof entity === 'string' && ledger.attribute(entity, attribute).type === 'concern'
      && ledger.entries(entity, attribute).length) continue;
    if (ledger.maintained) assessments.push({ subject: { owner: 'use ' + key(value.id) }, evaluation: own.id,
      scope: 'Identification on the captured provider context', limitations: own.limitations });
    organizing.push({ key: `use ${key(value.id)}`, providerKey: `use ${key(value.id)}`,
      qualification: { status: 'organizing-policy', limitations: ['Deterministic wrapper use of a provider finding about its explicit subject; this organizing use adds no provider guarantee.'] },
      declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute },
      members: [{ kind: 'item', item: { investigram: { local: key(value.id) }, item: 'finding' } }] }] });
  }
  publish(ledger, organizing, assessments, productions.values());
}

/** After identities and findings have been retained, publish the method
 * assessments together, including subjects with no positive finding. */
export function assessNativeEvaluations(store: ProgramRecordStore, session: SessionId,
  evaluations: readonly (EvaluationRecord | OrganizationEvaluationRecord)[]) {
  const ledger = sessionLedger(store, session);
  if (!ledger.maintained) return;
  const organizing: SubmittedInvestigram[] = [];
  const assessments: MethodPass[] = [];
  const seen = new Set<string>();
  for (const pass of evaluations) {
    if (pass.session !== session) throw new Error('Expected evaluations in this Session');
    for (const task of nativeCoverage(store, pass)) {
      const entity = nativeEntity(store, task.subject);
      if (!entity) throw new Error('Expected the covered native subject');
      const inquiry = ledger.attribute(entity, task.attribute).maintainer!;
      // Several exports can reach the same symbol. An already assessed
      // value, even an empty one, requires the maintainer's revision policy.
      if (seen.has(inquiry) || ledger.assessment(inquiry)) continue;
      seen.add(inquiry);
      assessments.push({ subject: { inquiry }, evaluation: task.evaluation, scope: task.scope, limitations: task.limitations });
      for (const id of task.claims) {
        const claim = store.get(id), item = nativeItem(store, id);
        if (claim.kind !== 'claim' || !item) throw new Error('Expected an established native claim');
        const providerKey = 'use ' + nativeFindingKey(store, id);
        organizing.push({ key: providerKey, providerKey,
          qualification: { status: 'organizing-policy', limitations: ['Selection on the assessed provider population.'] },
          declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute: claim.information.type },
            members: [{ kind: 'item', item }] }] });
      }
    }
  }
  if (assessments.length) publish(ledger, organizing, assessments, []);
}

function publish(ledger: ContributionLedger, organizing: SubmittedInvestigram[], assessments: MethodPass[],
  productions: Iterable<{ production: ProductionHandle; investigrams: SubmittedInvestigram[] }>) {
  const { session } = ledger;
  const policy = organizing.length || assessments.length ? ledger.begin({ producer: { mechanism: 'mechanical', method: methods.nativeFindingPolicy, agent: null },
    id: recordId(session, 'production', [methods.nativeFindingPolicy, organizing.map(owner => owner.key), ...(ledger.maintained ? [
      assessments.map(({ subject, evaluation, ...reasons }) => ({ ...reasons,
        subject: 'owner' in subject ? subject : { inquiry: identityReference(session, subject.inquiry) },
        evaluation: identityReference(session, evaluation) })),
    ] : [])]) }) : null;
  publisher.publish(ledger, [
    ...[...productions].map(value => ({ production: value.production, contribution: { investigrams: value.investigrams } })),
    ...(policy ? [{ production: policy, assessments, contribution: { investigrams: organizing } }] : []),
  ]);
}
