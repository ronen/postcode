import { organizingOperations } from '../contributions/book-organizing.js';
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
  const operations = { ...source.operations, ...Object.fromEntries(repertoire.map(entry => [entry.operation, { ...source.operations[entry.operation]!, implementation: entry.implementation, ...(entry.implementation === 'stub' ? { resultContracts: [null] } : {}) }])),
    ...organizingOperations(repertoire.map(entry => entry.operation)) };
  const captured = freezeOwned(structuredClone({ ...source, operations, repertoire, presentations: capturePresentations(source.presentations ?? []) }));
  captureInvestigations(operationContracts(captured.operations));
  for (const [id, operation] of Object.entries(captured.operations)) {
    if (operation.resultContracts?.some(id => resultContract(id) === undefined)) throw new Error('Unknown operation result contract');
    if (id !== operation.id || !id || !operation.objective.trim() || !operation.method.trim()
      || !['module', 'selected-content', 'project', 'architecture-set', 'book-set', 'node', 'page', 'none'].includes(operation.subject)) throw new Error('Invalid operation definition');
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
