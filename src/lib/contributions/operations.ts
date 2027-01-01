import type { InvestigationAudience, InvestigationDomain } from './model.js';
import type { InvestigationContract, InvestigationCatalog } from './investigations.js';
import { componentSelectorGuidance } from './catalog.js';
import { digest, methods } from '../identity.js';
import { freezeOwned } from '../immutable.js';
import type { DialogOperation } from './dialog.js';
import type { ResultContract } from './outcomes.js';
import { stateBehaviorContract, stateBehaviorGuidance, stateDiagramContract } from './state-model.js';
import { organizingOperations, organizingResults } from './book-organizing.js';
import { bookAccountOperations, bookAccountResults } from './book-accounts.js';

/**
 * An agentic operation retained through common contributions. `subject` is its hard
 * subject signature: one discovered module, or exact selected retained content.
 */
export interface ContributionOperation extends Omit<DialogOperation, 'contract'> {
  readonly audience: InvestigationAudience;
  readonly domain: InvestigationDomain | 'subjects';
  readonly subject: 'module' | 'selected-content' | 'project' | 'architecture-set' | 'book-set' | 'node' | 'page' | 'none';
  readonly identity?: InvestigationContract['identity'];
  readonly maintenance?: InvestigationContract['maintenance'];
  readonly placementAdvice?: true;
  readonly firstAnswer?: InvestigationContract['firstAnswer'];
  readonly answerDesignationScope?: InvestigationContract['answerDesignationScope'];
  readonly parameters?: InvestigationContract['parameters'];
  readonly resultContracts?: InvestigationContract['resultContracts'];
  readonly authority?: InvestigationContract['authority'];
  readonly registrations?: readonly string[];
  readonly outputs?: readonly string[];
  readonly destinations?: readonly string[];
  /** Independent of registration, destination selection and output authority. */
  readonly evaluations?: readonly string[];
  /** Possible host work for admission only. Listing an operation never dispatches it. */
  readonly possiblePrerequisites?: readonly string[];
  readonly implementation?: 'dialog' | 'stub';
}
export function operationContracts(operations: ContributionOperationCatalog): InvestigationCatalog {
  return Object.fromEntries(Object.values(operations).map(operation => [operation.id, {
    id: operation.id, audience: operation.audience, domain: operation.domain,
    ...(operation.placementAdvice ? { placementAdvice: true as const } : {}),
    ...(operation.maintenance ? { maintenance: operation.maintenance } : {}),
    ...(operation.identity ? { identity: operation.identity } : {}), ...(operation.firstAnswer ? { firstAnswer: operation.firstAnswer } : {}),
    ...(operation.answerDesignationScope ? { answerDesignationScope: operation.answerDesignationScope } : {}),
    subjects: operation.subject === 'none' ? [] : operation.subject === 'module' ? ['module'] : operation.subject === 'project' ? ['scope']
      : operation.subject === 'architecture-set' ? ['entity', 'scope'] : operation.subject === 'node' ? ['book-node'] : ['book-set', 'page'].includes(operation.subject) ? ['book-object'] : ['content', 'designation', 'investigram'],
    cardinality: operation.subject === 'none' ? 'none' : operation.subject.endsWith('-set') ? 'unordered-nonempty' : 'one',
    parameters: operation.parameters ?? {}, resultContracts: operation.resultContracts ?? [null, stateDiagramContract.id],
    ...(operation.registrations ? { registrations: operation.registrations } : {}),
    ...(operation.authority ? { authority: operation.authority } : {}), ...(operation.outputs ? { outputs: operation.outputs } : {}), ...(operation.destinations ? { destinations: operation.destinations } : {}),
  } satisfies InvestigationContract]));
}
export type ContributionOperationCatalog = Readonly<Record<string, ContributionOperation>>;
/** The authored method and actual fixed operation guidance both qualify reusable work. */
export function contributionOperationMethod(operation: ContributionOperation, catalog: ContributionOperationCatalog = contributionOperations): string {
  return `${operation.method} definition:${digest({ operation, catalog })}`;
}
export const contributionOperations: Readonly<Record<string, ContributionOperation>> = freezeOwned({
  ...bookAccountOperations, ...organizingOperations([]),
  functionality: { id: 'functionality', maintenance: { answers: 'required', dynamic: true }, subject: 'module', audience: 'human-facing', domain: 'architecture', method: `${methods.contributionDialog} postcode/functionality@2`,
    objective: 'Give a deliberately terse account of apparent module functionality and division of responsibility. Explain significant mechanisms, cases and delegation. Follow useful delegation across multiple modules; avoid structural labels as a substitute for functionality. Do not invent a unifying role for mixed responsibilities.' },
  clarification: { id: 'clarification', maintenance: { answers: 'required', dynamic: true }, subject: 'selected-content', audience: 'human-facing', domain: 'architecture', method: `${methods.contributionDialog} postcode/clarification@2`,
    objective: 'Make the exact selected program aspect more understandable, adding useful clarification omitted for brevity. New findings are not required. Preserve its qualifications and underlying program context. Avoid a general programming tutorial.' },
  decomposition: { id: 'decomposition', maintenance: { answers: 'required', dynamic: true }, subject: 'selected-content', audience: 'human-facing', domain: 'architecture', method: `${methods.contributionDialog} postcode/decomposition@2`,
    objective: 'Identify smaller, tersely described selectable aspects of the exact selected functionality. Supply independently addressable qualified items or contributions and designate the answer explicitly; there is no parent/child contribution tree. Preserve necessary qualifications on each aspect. Do not imply the aspects are exhaustive or mutually exclusive without support.' },
  examination: { id: 'examination', maintenance: { answers: 'may-be-empty', dynamic: true }, subject: 'selected-content', audience: 'human-facing', domain: 'architecture', method: `${methods.contributionDialog} postcode/examination@2`,
    objective: 'Investigate the exact selected aspect more deeply. Supply substantive findings, sharper limitations, explicit organizing changes, or a candid report that no useful addition was established. Preserve the selected information even when its uses have been displaced; do not retarget it to a current answer.' },
  'state-behavior': { id: 'state-behavior', maintenance: { answers: 'required', dynamic: true }, subject: 'module', audience: 'human-facing', domain: 'architecture', method: `${methods.contributionDialog} postcode/state-behavior@1`,
    objective: 'Establish whether the behavior of the subject module depends on state and, if it does, explain that state-dependent behavior: what bears the state, the states, how each is entered and left, and what each transition does. Follow the behavior into other modules only where the evidence requires it.',
    resultContracts: [null, stateBehaviorContract.id, stateDiagramContract.id], guidance: stateBehaviorGuidance },
  'examine-content': { id: 'examine-content', maintenance: { answers: 'may-be-empty', dynamic: true }, subject: 'selected-content', audience: 'human-facing', domain: 'architecture', method: `${methods.contributionDialog} postcode/examine-content@1`,
    objective: 'Investigate the selected retained content more deeply. The subject is exactly the selected information as retained, with its own question and standing, not whatever now answers that question. Supply substantive findings, sharper limitations, explicit organizing changes, or a candid report that nothing useful could be added.',
    guidance: stateBehaviorGuidance },
});
const contributionResultContracts: Readonly<Record<string, ResultContract>> = freezeOwned({ [stateDiagramContract.id]: stateDiagramContract,
  [stateBehaviorContract.id]: stateBehaviorContract,
  ...Object.fromEntries([...bookAccountResults, ...organizingResults].map(contract => [contract.id, contract])) });
/** The supported result contract with this identity. An unknown identity is not a contract. */
export function resultContract(id: string | null): ResultContract | null | undefined {
  return id === null ? null : Object.hasOwn(contributionResultContracts, id) ? contributionResultContracts[id] : undefined;
}

export function supportsFollowUp(operation: ContributionOperation): boolean {
  return operation.audience === 'human-facing' && ['module', 'selected-content'].includes(operation.subject);
}

/** Current executable follow-ups, derived from the same operation and contract registrations as invocation. */
export function followUpInstructions(catalog: ContributionOperationCatalog = contributionOperations): string {
  const executable = Object.values(catalog).filter(supportsFollowUp);
  const promised = new Set(executable.flatMap(operation => operation.resultContracts ?? [null, stateDiagramContract.id]));
  return [
    'SUPPORTED FOLLOW-UP OPERATIONS (exactly one subject):',
    ...executable.map(operation => `${operation.id}: ${operation.subject === 'module'
      ? 'one discovered module Entity, { kind: "entity", entity }. A newly invented Entity is not a discovered module.'
      : 'one exact content item { kind: "content", item: { investigram, item }, component?: string }, result designation { kind: "designation", entry: { investigram, declaration }, interpretation?: key }, or contribution { kind: "investigram", investigram }. Submission-local references are allowed.'} ${operation.objective}`),
    'OPTIONAL SELECTED CONTEXT. An option request may include context: [subject, ...] for additional selected input the later investigator should receive alongside its investigation subjects. Context does not change what is being investigated. Omit it when no additional input is needed; it is not required on every option. Entries are direct subject references, without the { subject } wrapper used in subjects. Use an Entity { kind: "entity", entity }, exact item/component { kind: "content", item: { investigram, item }, component?: string }, result designation { kind: "designation", entry: { investigram, declaration }, interpretation?: key }, or contribution { kind: "investigram", investigram }. Existing handles and submission-local references use the same forms as subjects. A scope { kind: "scope", scope } identifies a scope only and yields an unavailable initial-content response. Selected input retains its qualification and is delivered only within the normal acquisition and dispatch bounds.',
    componentSelectorGuidance,
    'For state-model content, components are state:<key> for each state key and transition:<key> for each transition key.',
    'SUPPORTED OPTIONAL RESULT CONTRACTS: omit resultContract when no specialized form is promised.',
    ...Object.values(contributionResultContracts).filter(contract => promised.has(contract.id)).map(contract => `${contract.id}: ${contract.requirements.map(requirement => requirement.description).join(' ')}`),
    'Set the option meaning to the specific question being proposed. Invoking that exact owner/key preserves its meaning as the delegated question; another option is a different question even if operation and subjects match.',
  ].join('\n');
}
