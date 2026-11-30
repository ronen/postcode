import { capturePageAnswers, pageAnswerContext } from './book-organizing.js';
import { canonical } from '../identity.js';
import { freezeOwned } from '../immutable.js';
import type { ContributionLedger } from './ledger.js';
import { InvalidContribution } from './model.js';
import type { InvestigationAudience, InvestigationDomain, InvocationRequest, SubjectRef } from './model.js';

/** Host-captured inquiry declarations. Authority belongs to the registered contract, never to a submitted domain label. */
export interface InvestigationContract {
  readonly id: string;
  readonly audience: InvestigationAudience;
  readonly domain: InvestigationDomain | 'subjects';
  readonly subjects: readonly ('entity' | 'module' | 'scope' | 'content' | 'designation' | 'investigram' | 'book-object')[];
  readonly cardinality: 'one' | 'unordered-nonempty';
  readonly parameters: Readonly<Record<string, { readonly meaning: string; readonly kind?: 'page-answers'; readonly choices?: readonly string[] }>>;
  readonly resultContracts: readonly (string | null)[];
  readonly authority?: 'book-organizer' | 'book-account';
  /** Explicit contracts whose outputs this producer may supply without executing their inquiries. */
  readonly outputs?: readonly string[];
  readonly destinations?: readonly string[];
}
export type InvestigationCatalog = Readonly<Record<string, InvestigationContract>>;

export function captureInvestigations(catalog: InvestigationCatalog): InvestigationCatalog {
  const captured = freezeOwned(structuredClone(catalog));
  for (const [id, entry] of Object.entries(captured)) {
    if (id !== entry.id || !id || !['human-facing', 'agent-facing'].includes(entry.audience)
      || !['architecture', 'book', 'subjects'].includes(entry.domain)
      || !['one', 'unordered-nonempty'].includes(entry.cardinality) || !entry.subjects.length
      || entry.subjects.some(kind => !['entity', 'module', 'scope', 'content', 'designation', 'investigram', 'book-object'].includes(kind))
      || !entry.resultContracts.length) throw new Error('Invalid investigation contract');
    if (entry.authority && (entry.audience !== 'agent-facing' || !['book-organizer', 'book-account'].includes(entry.authority))) throw new Error('Invalid book investigation authority');
    if (entry.authority === 'book-organizer' && entry.domain !== 'book') throw new Error('Organizing authority requires a book-domain inquiry');
    if (entry.domain === 'architecture' && entry.subjects.includes('book-object')) throw new Error('Architecture investigations cannot declare book-object subjects');
    for (const [key, parameter] of Object.entries(entry.parameters)) {
      if (!key || !parameter.meaning.trim() || parameter.choices && (!parameter.choices.length || new Set(parameter.choices).size !== parameter.choices.length
        || parameter.choices.some(choice => typeof choice !== 'string' || !choice.trim()))) throw new Error('Invalid investigation parameter guidance');
    }
    for (const destination of entry.destinations ?? []) if (entry.authority !== 'book-organizer' || captured[destination]?.audience !== 'human-facing') throw new Error('Invalid organizer destination repertoire');
    for (const parameter of Object.values(entry.parameters)) if (parameter.kind !== undefined && (parameter.kind !== 'page-answers' || entry.id !== 'page-situation')) throw new Error('Unsupported parameter kind');
    for (const output of entry.outputs ?? []) {
      const contract = Object.hasOwn(captured, output) ? captured[output] : undefined;
      if (entry.authority !== 'book-organizer' || contract?.audience !== 'agent-facing' || contract.authority !== 'book-account'
        || contract.domain === 'subjects') throw new Error('Permitted outputs require a fixed-domain agent-facing book-account contract');
    }
  }
  return captured;
}

export function subjectDomain(ledger: ContributionLedger, subject: SubjectRef): InvestigationDomain {
  switch (subject.kind) {
    case 'book-object': ledger.bookObject(subject.object); return 'book';
    case 'content': return ledger.item(subject.item).domain;
    case 'designation': return ledger.association(subject.association).declaration.domain;
    case 'investigram': {
      const owner = ledger.investigram(subject.investigram);
      return owner.domain === 'book' || [...owner.items, ...owner.declarations, ...owner.options, ...owner.illustrations, ...owner.inconsistencies].some(item => item.domain === 'book') ? 'book' : 'architecture';
    }
    default: return 'architecture';
  }
}

/** Context cannot promote an architectural subject inquiry into the book domain. */
export function inquiryDomain(ledger: ContributionLedger, request: InvocationRequest, domain: InvestigationContract['domain']): InvestigationDomain {
  return domain === 'subjects' ? request.subjects.some(entry => subjectDomain(ledger, entry.subject) === 'book') ? 'book' : 'architecture' : domain;
}

/** Validate and normalize before inquiry identity allocation; failed registration leaves no identities behind. */
export function normalizeInquiry(ledger: ContributionLedger, request: InvocationRequest, contract: InvestigationContract): InvocationRequest {
  const fail = (message: string): never => { throw new InvalidContribution(message); };
  if (request.operation !== contract.id || !request.subjects.length || contract.cardinality === 'one' && request.subjects.length !== 1) fail('Investigation subject cardinality does not match its contract');
  for (const { subject, role } of request.subjects) {
    const module = subject.kind === 'entity' && ledger.entity(subject.entity).entityKind === 'module' && ledger.entity(subject.entity).native !== null;
    if (!contract.subjects.includes(subject.kind) && !(module && contract.subjects.includes('module'))) fail('Unsupported investigation subject');
    if (contract.cardinality === 'unordered-nonempty' && role !== null) fail('Unordered subject sets do not accept subject roles');
    if (subject.kind === 'scope' && subject.scope !== 'configured-project') fail('Only the configured project scope is supported');
  }
  if (!contract.resultContracts.includes(request.resultContract)) fail('Unsupported investigation result contract');
  if (Object.keys(request.parameters).some(key => !Object.hasOwn(contract.parameters, key)) || Object.keys(contract.parameters).some(key => !Object.hasOwn(request.parameters, key))) fail('Investigation parameters do not match its declaration');
  for (const [key, rule] of Object.entries(contract.parameters)) {
    if (rule.kind === 'page-answers') continue;
    const value = request.parameters[key];
    if (typeof value !== 'string' || !value.trim() || rule.choices && !rule.choices.includes(value)) fail('Unsupported investigation parameter value');
  }
  if (contract.id === 'book-survey' && (request.context.length || request.subjects[0]?.role !== null)) fail('Book survey has only the configured project subject, without additional selected context or roles');
  if (contract.id === 'page-situation') {
    const subject = request.subjects[0]?.subject;
    if (request.subjects.length !== 1 || request.subjects[0]?.role !== null || subject?.kind !== 'book-object') fail('Page situation requires one PageNode');
    const answers = capturePageAnswers(ledger, (subject as Extract<SubjectRef, {kind: 'book-object'}>).object as import('./model.js').BookNodeId, request.parameters.answers);
    return { ...request, parameters: { ...request.parameters, answers }, context: pageAnswerContext(answers) };
  }
  if (contract.cardinality === 'one') return request;
  const subjects = [...new Map(request.subjects.map(subject => [canonical(subject), subject])).entries()]
    .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([, subject]) => subject);
  return { ...request, subjects };
}
