import { captureInvestigations } from '../contributions/investigations.js';
import { representationProblem } from './input.js';
import { contributionLenses, lenses } from './lenses.js';
import { contributionOperations, operationContracts, resultContract } from '../contributions/operations.js';
import type { LensDefinition } from './lenses.js';
import type { ContributionOperationCatalog as OperationCatalog } from '../contributions/operations.js';
import { freezeOwned } from '../immutable.js';
import { canonical } from '../identity.js';
import { mechanicalImplementation } from '../mechanical-implementations.js';
import { capturePresentations } from './consumption.js';
import type { PresentationDeclaration } from './consumption.js';

export interface ApplicationCatalog {
  readonly lenses: Readonly<Record<string, LensDefinition>>;
  readonly operations: OperationCatalog;
  /** Build-time destination declarations with executable bindings; independent of public lenses. */
  readonly repertoire?: readonly { readonly operation: string; readonly implementation: 'dialog' | 'stub' }[];
  /** Supplied by assembly for operations generated here, as well as custom bindings. */
  readonly evaluationRepertoires?: Readonly<Record<string, readonly string[]>>;
  readonly presentations?: readonly PresentationDeclaration[];
}
export const applicationCatalog: ApplicationCatalog = freezeOwned({ lenses: { ...lenses, ...contributionLenses }, operations: contributionOperations });
export type CapturedApplicationCatalog = ApplicationCatalog & { readonly presentations: readonly PresentationDeclaration[] };
export function captureApplicationCatalog(source: ApplicationCatalog): CapturedApplicationCatalog {
  const problem = representationProblem(source, 'catalog');
  if (problem) throw new Error(`Invalid application catalog at ${problem.field}: ${problem.reason}`);
  const repertoire = source.repertoire ?? [];
  if (new Set(repertoire.map(entry => entry.operation)).size !== repertoire.length) throw new Error('Duplicate repertoire entry');
  for (const entry of repertoire) {
    const operation = source.operations[entry.operation];
    if (!operation || operation.audience !== 'human-facing' || !['dialog', 'stub'].includes(entry.implementation)) throw new Error('Repertoire requires a human-facing declaration and executable binding');
    if (entry.implementation === 'stub' && (operation.resultContracts ?? [null]).some(contract => contract !== null)) throw new Error('Stub destinations support the unspecialized result contract only');
  }
  const operations = { ...source.operations };
  for (const [id, operation] of Object.entries(operations)) {
    if (!operation.maintenance) throw new Error('Application investigations require maintenance contracts');
    if (operation.authority === 'book-organizer' && source.repertoire) {
      operations[id] = { ...operation, destinations: repertoire.map(entry => entry.operation) };
    }
  }
  for (const { operation, implementation } of repertoire) {
    operations[operation] = { ...operations[operation]!, implementation, ...(implementation === 'stub' ? { resultContracts: [null] } : {}) };
  }
  if (source.evaluationRepertoires !== undefined && (!source.evaluationRepertoires || typeof source.evaluationRepertoires !== 'object'
    || Array.isArray(source.evaluationRepertoires))) throw new Error('Invalid evaluation repertoires');
  for (const [id, targets] of Object.entries(source.evaluationRepertoires ?? {})) {
    if (!Object.hasOwn(operations, id) || !Array.isArray(targets)) throw new Error('Invalid evaluation repertoire owner or targets');
    operations[id] = { ...operations[id]!, evaluations: targets };
  }
  const captured = freezeOwned(structuredClone({ ...source, operations, repertoire, presentations: capturePresentations(source.presentations ?? []) }));
  captureInvestigations(operationContracts(captured.operations));
  for (const [id, operation] of Object.entries(captured.operations)) {
    if (id === 'global-book-survey' || id === 'local-book-survey') {
      const survey = contributionOperations[id]!;
      if (operation.subject !== survey.subject || operation.domain !== survey.domain || operation.authority !== survey.authority
        || operation.audience !== survey.audience || operation.maintenance?.answers !== 'required'
        || operation.maintenance.dynamic || operation.resultContracts?.length !== 1
        || operation.resultContracts[0] !== survey.resultContracts![0]) throw new Error('Incompatible Book survey contract');
    }
    if (operation.implementation !== undefined && !['dialog', 'stub'].includes(operation.implementation)) throw new Error('Unknown investigation binding');
    for (const names of [operation.evaluations ?? [], operation.possiblePrerequisites ?? []]) {
      if (!Array.isArray(names) || new Set(names).size !== names.length
        || names.some(name => typeof name !== 'string' || !Object.hasOwn(captured.operations, name))) throw new Error('Invalid evaluation repertoire or prerequisite');
    }
    for (const name of operation.evaluations ?? []) {
      const target = captured.operations[name]!;
      if (operation.domain === 'architecture' && target.domain === 'book'
        || operation.implementation === 'stub'
        || target.implementation === 'stub' && (!target.resultContracts || target.resultContracts.some(contract => contract !== null))) {
        throw new Error('Incompatible evaluation repertoire binding');
      }
    }
    if (operation.resultContracts?.some(id => resultContract(id) === undefined)) throw new Error('Unknown operation result contract');
    if (id !== operation.id || !id || !operation.objective.trim() || !operation.method.trim()
      || !['module', 'selected-content', 'project', 'architecture-set', 'book-set', 'node', 'none'].includes(operation.subject)) throw new Error('Invalid operation definition');
  }
  for (const [id, lens] of Object.entries(captured.lenses)) {
    if (id !== lens.id || !id || !lens.question.trim() || !lens.title.trim()) throw new Error('Invalid Lens definition');
    const builtin = Object.hasOwn(lenses, id) ? (lenses as Readonly<Record<string, LensDefinition>>)[id] : undefined;
    if (builtin && builtin.requirements.kind !== 'contribution' && canonical(lens) !== canonical(builtin)) throw new Error('Unsupported mechanical Lens definitions for built-in identity');
    if ((lens.requirements as { kind: string }).kind === 'interpretation') throw new Error('Legacy interpretation operations are not supported; register a contribution operation.');
    mechanicalImplementation(lens);
    if (lens.requirements.kind === 'contribution') {
      if (!lens.parameters || typeof lens.parameters !== 'object' || Array.isArray(lens.parameters) || Object.keys(lens.parameters).length) {
        throw new Error('Contribution Lens parameters must be an empty parameter object');
      }
      const operation = Object.hasOwn(captured.operations, lens.requirements.operation) ? captured.operations[lens.requirements.operation] : undefined;
      const subjects = operation?.subject === 'module' ? ['module'] : ['contribution', 'content', 'designation'];
      if (!operation || resultContract(lens.requirements.resultContract) === undefined || lens.cardinality !== 'one'
        || canonical(lens.subjects) !== canonical(subjects) || lens.results.length !== 1 || lens.results[0] !== 'contribution') throw new Error('Incompatible contribution Lens definition');
    }
    if (lens.requirements.kind === 'follow-up' && (lens.cardinality !== 'one' || lens.subjects.length !== 1 || lens.subjects[0] !== 'contribution'
      || lens.results.length !== 1 || lens.results[0] !== 'contribution' || Object.keys(lens.parameters).join() !== 'option')) throw new Error('Incompatible follow-up Lens definition');
  }
  return captured;
}
