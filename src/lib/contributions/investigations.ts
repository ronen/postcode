import { list, record, text } from './catalog.js';
import { capturePageAnswers, pageAnswerContext } from './book-organizing.js';
import { canonical } from '../identity.js';
import { freezeOwned } from '../immutable.js';
import type { ContributionLedger } from './ledger.js';
import { InvalidContribution } from './model.js';
import type { AssessmentInput, EstablishmentAddress, BookObjectId, InvestigationAudience, InvestigationDomain, InvocationRequest, SubjectRef } from './model.js';

/** Host-captured inquiry declarations. Authority belongs to the registered contract, never to a submitted domain label. */
export interface InvestigationContract {
  readonly id: string;
  readonly audience: InvestigationAudience;
  readonly domain: InvestigationDomain | 'subjects';
  readonly subjects: readonly ('entity' | 'module' | 'scope' | 'content' | 'designation' | 'investigram' | 'book-object' | 'book-node')[];
  readonly cardinality: 'none' | 'one' | 'unordered-nonempty';
  readonly identity?: 'explicit';
  /** Present only on the isolated maintenance contracts until the coordinated switch. */
  readonly maintenance?: {
    readonly answers: 'required' | 'may-be-empty';
    readonly dynamic: boolean;
  };
  /** Controlled composition fixture only. No production operation opts in. */
  readonly placementAdvice?: true;
  readonly firstAnswer?: 'required';
  /** Restricts this producer's additions and displacements of result designations. */
  readonly answerDesignationScope?: 'own-inquiry';
  readonly parameters: Readonly<Record<string, { readonly meaning: string; readonly kind?: 'page-answers'; readonly choices?: readonly string[] }>>;
  readonly resultContracts: readonly (string | null)[];
  readonly authority?: 'book-organizer' | 'book-account';
  /** Account inquiries the organizer may register, including bundled establishment. */
  readonly registrations?: readonly string[];
  /** Explicit contracts whose outputs this producer may supply without executing their inquiries. */
  readonly outputs?: readonly string[];
  readonly destinations?: readonly string[];
}
export type InvestigationCatalog = Readonly<Record<string, InvestigationContract>>;

export function captureInvestigations(catalog: InvestigationCatalog): InvestigationCatalog {
  const captured = freezeOwned(structuredClone(catalog));
  const maintained = Object.values(captured).some(entry => entry.maintenance !== undefined);
  for (const [id, entry] of Object.entries(captured)) {
    if (maintained && (!entry.maintenance || !['required', 'may-be-empty'].includes(entry.maintenance.answers)
      || typeof entry.maintenance.dynamic !== 'boolean' || entry.firstAnswer || entry.outputs?.length
      || entry.id.startsWith('method/'))) throw new Error('Incompatible maintenance contracts or supplied-answer permissions');
    if (id !== entry.id || !id || !['human-facing', 'agent-facing'].includes(entry.audience)
      || !['architecture', 'book', 'subjects'].includes(entry.domain)
      || !['none', 'one', 'unordered-nonempty'].includes(entry.cardinality) || (entry.cardinality === 'none') !== (entry.subjects.length === 0)
      || entry.cardinality === 'none' && (entry.domain === 'subjects' || entry.identity !== 'explicit')
      || entry.identity !== undefined && entry.identity !== 'explicit' || entry.firstAnswer !== undefined && entry.firstAnswer !== 'required'
      || entry.answerDesignationScope !== undefined && entry.answerDesignationScope !== 'own-inquiry'
      || entry.subjects.some(kind => !['entity', 'module', 'scope', 'content', 'designation', 'investigram', 'book-object', 'book-node'].includes(kind))
      || !entry.resultContracts.length) throw new Error('Invalid investigation contract');
    if (entry.placementAdvice !== undefined && (!maintained || entry.placementAdvice !== true
      || entry.audience !== 'human-facing' || entry.domain !== 'book')) throw new Error('Placement advice requires a maintained Book page');
    if (entry.authority && (entry.audience !== 'agent-facing' || !['book-organizer', 'book-account'].includes(entry.authority))) throw new Error('Invalid book investigation authority');
    if (entry.authority === 'book-organizer' && entry.domain !== 'book') throw new Error('Organizing authority requires a book-domain inquiry');
    if (entry.domain === 'architecture' && entry.subjects.some(kind => kind === 'book-object' || kind === 'book-node')) throw new Error('Architecture investigations cannot declare book-object subjects');
    for (const [key, parameter] of Object.entries(entry.parameters)) {
      if (!key || !parameter.meaning.trim() || parameter.choices && (!parameter.choices.length || new Set(parameter.choices).size !== parameter.choices.length
        || parameter.choices.some(choice => typeof choice !== 'string' || !choice.trim()))) throw new Error('Invalid investigation parameter guidance');
    }
    for (const destination of entry.destinations ?? []) if (entry.authority !== 'book-organizer' || captured[destination]?.audience !== 'human-facing') throw new Error('Invalid organizer destination repertoire');
    for (const parameter of Object.values(entry.parameters)) if (parameter.kind !== undefined && (parameter.kind !== 'page-answers' || entry.id !== 'page-situation')) throw new Error('Unsupported parameter kind');
    for (const names of [entry.registrations, entry.outputs]) {
      if (names === undefined) continue;
      if (!Array.isArray(names) || new Set(names).size !== names.length) throw new Error('Invalid account permission list');
      for (const name of names) {
        const contract = typeof name === 'string' && Object.hasOwn(captured, name) ? captured[name] : undefined;
        if (maintained && entry.id === 'node-characterization' && entry.domain === 'book' && names === entry.registrations
          && contract?.id === 'local-book-survey' && contract.authority === 'book-organizer' && contract.subjects.includes('book-node')) continue;
        if (entry.authority !== 'book-organizer' || contract?.audience !== 'agent-facing' || contract.authority !== 'book-account'
          || contract.domain === 'subjects') throw new Error('Account permissions require a fixed-domain agent-facing book-account contract');
      }
    }
    for (const name of entry.outputs ?? []) {
      if (captured[name]!.domain !== entry.domain) throw new Error('Output contracts must share the producing Domain');
    }
  }
  return captured;
}

// A current requirement always names a stable binding. It can only point
// to an already registered maintainer, so adding a new question cannot
// create a cycle of mandatory prerequisites.
export function assessmentInputs(ledger: ContributionLedger, raw: unknown, domain: InvestigationDomain): readonly AssessmentInput[] {
  if (!ledger.maintained) throw new InvalidContribution('Assessment inputs require maintenance');
  return list(raw, 'assessment inputs').map(input => {
    const value = record(input, ['kind', 'target', 'assessment'], 'assessment input');
    const ref = record(value.target, ['informand', 'attribute'], 'required attribute');
    const target = { informand: text(ref.informand, 'informand') as EstablishmentAddress['informand'], attribute: text(ref.attribute, 'attribute') };
    const definition = ledger.visibleAttribute(target.informand, target.attribute, domain);
    if (!definition?.maintainer) throw new InvalidContribution('Required attribute unavailable');
    if (value.kind === 'current') {
      record(input, ['kind', 'target'], 'current requirement');
      return { kind: 'current', target };
    }
    if (value.kind !== 'fixed') throw new InvalidContribution('Expected a fixed or current assessment input');
    const assessment = ledger.assessments(definition.maintainer).find(item => item.id === value.assessment);
    if (!assessment?.values.some(field => field.target.informand === target.informand && field.target.attribute === target.attribute)) {
      throw new InvalidContribution('The selected assessment does not contain the required attribute');
    }
    return { kind: 'fixed', target, assessment: assessment.id };
  });
}

export type InquiryBasis = Pick<ContributionLedger, 'bookObject' | 'entity' | 'item' | 'association' | 'investigram' | 'memberAssociations'>;

export function subjectDomain(ledger: InquiryBasis, subject: SubjectRef): InvestigationDomain {
  switch (subject.kind) {
    case 'book-object': ledger.bookObject(subject.object); return 'book';
    case 'content': return ledger.item(subject.item).domain;
    case 'designation': return ledger.association(subject.association).declaration.domain;
    case 'investigram': {
      const owner = ledger.investigram(subject.investigram);
      return owner.domain === 'book' || [...owner.items, ...owner.declarations, ...owner.options, ...owner.illustrations].some(item => item.domain === 'book') ? 'book' : 'architecture';
    }
    default: return 'architecture';
  }
}

/** Context cannot promote an architectural subject inquiry into the book domain. */
export function inquiryDomain(ledger: InquiryBasis, request: InvocationRequest, domain: InvestigationContract['domain']): InvestigationDomain {
  return domain === 'subjects' ? request.subjects.some(entry => subjectDomain(ledger, entry.subject) === 'book') ? 'book' : 'architecture' : domain;
}

/** Validate and normalize before inquiry identity allocation; failed registration leaves no identities behind. */
export function normalizeInquiry(ledger: InquiryBasis, request: InvocationRequest, contract: InvestigationContract): InvocationRequest {
  const fail = (message: string): never => { throw new InvalidContribution(message); };
  if (request.operation !== contract.id || (contract.cardinality === 'none') !== (request.subjects.length === 0) || contract.cardinality === 'one' && request.subjects.length !== 1) fail('Investigation subject cardinality does not match its contract');
  for (const { subject, role } of request.subjects) {
    const module = subject.kind === 'entity' && ledger.entity(subject.entity).entityKind === 'module' && ledger.entity(subject.entity).native !== null;
    const node = contract.subjects.includes('book-node') && subject.kind === 'book-object' && ['page-node', 'account-node'].includes(ledger.bookObject(subject.object).kind);
    if (!contract.subjects.includes(subject.kind) && !node && !(module && contract.subjects.includes('module'))) {
      fail(contract.subjects.includes('book-node') ? 'Expected a map node subject' : 'Unsupported investigation subject');
    }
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
  if (request.inputs !== undefined && (!contract.maintenance || contract.authority || contract.id.startsWith('method/'))) {
    fail('This investigation does not accept additional assessment inputs');
  }
  if (contract.id === 'book-survey' && (request.context.length || request.subjects[0]?.role !== null)) fail('Book survey has only the configured project subject, without additional selected context or roles');
  if (contract.id === 'local-book-survey' && (request.subjects[0]?.role !== null || request.context.length)) {
    fail('Local Book Survey takes only the identified map node');
  }
  if (contract.id === 'node-characterization') {
    if (request.subjects[0]?.role !== null || request.context.length) fail('Node Characterization takes only the identified map node');
  }
  if (contract.id === 'organizing-focus' && request.context.length) fail('An Organizing Focus is identified by its established inquiry');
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

/** Decode the registration wire format before applying the captured operation signature. */
export function parseInquiry(ledger: ContributionLedger, input: unknown, resolveBook?: (value: unknown) => BookObjectId): InvocationRequest {
  const value = record(input, ['operation', 'subjects', 'parameters', 'resultContract'], 'inquiry registration');
  const operation = text(value.operation, 'registered operation'), contract = ledger.investigation(operation);
  if (!contract) throw new InvalidContribution('Unknown investigation declaration');
  const parameters = record(value.parameters ?? {}, Object.keys(contract.parameters), 'inquiry parameters');
  const subjects = list(value.subjects, 'inquiry subjects').map(value => {
    const subject = record(value, ['kind', 'entity', 'object', 'scope', 'investigram', 'item', 'component', 'association', 'interpretation'], 'inquiry subject');
    if (typeof subject.kind !== 'string' || !['entity', 'book-object', 'scope', 'investigram', 'content', 'designation'].includes(subject.kind)) throw new InvalidContribution('Invalid inquiry subject kind');
    const field = subject.kind === 'entity' ? 'entity' : subject.kind === 'book-object' ? 'object' : subject.kind === 'scope' ? 'scope'
      : subject.kind === 'investigram' ? 'investigram' : subject.kind === 'content' ? 'item' : 'association';
    record(subject, ['kind', field, ...(subject.kind === 'content' ? ['component'] : subject.kind === 'designation' ? ['interpretation'] : [])], 'inquiry subject');
    if (field === 'object' && resolveBook) {
      return { role: null, subject: { kind: 'book-object' as const, object: resolveBook(subject.object) } };
    }
    if (field === 'item' || field === 'association') {
      const key = field === 'item' ? 'item' : 'declaration', address = record(subject[field], ['investigram', key], 'subject address');
      text(address.investigram, 'subject owner'); text(address[key], 'subject key');
    } else text(subject[field], 'subject reference');
    if (subject.interpretation !== undefined) text(subject.interpretation, 'interpretation');
    if (subject.component !== undefined && subject.component !== null) text(subject.component, 'component');
    return { role: null, subject: { ...subject, ...(subject.kind === 'content' ? { component: subject.component ?? null } : {}) } as unknown as SubjectRef };
  });
  return { operation, subjects, parameters, context: [],
    resultContract: value.resultContract === undefined ? contract.resultContracts[0]! : value.resultContract === null ? null : text(value.resultContract, 'result contract') };
}
