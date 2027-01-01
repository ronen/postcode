import { answersSchema, attributeTarget, AttributePool, bookSchema, compatibleAttributes, dynamic, predefined } from './attributes.js';
import type { Attribute, Informand, MethodSchema } from './attributes.js';
import { ReferenceIndex, retainedReferent } from './referents.js';
import type { Referent } from './referents.js';
import { ExecutionJournal } from './execution-journal.js';
import type { Advisory, Advice, ReportContent, ReportSelection } from './execution-journal.js';
import { permitsSupport } from './settlement.js';
import { validateAssessmentEvidence } from './assessment-evidence.js';
import { AssessmentHistory, targetBinding } from './assessment.js';
import type { Assessment } from './assessment.js';
import { methodContract, methodOperation, StandingChanges } from './maintenance.js';
import { permitsRevision } from './method-authority.js';
import type { MaintenanceDelegation, MethodPass, MethodUse, RevisionPolicy } from './method-authority.js';
import { placementRecipients, assessedObject, canPlaceAccount, isFocusedInvestigation, isSubjectNode, organizerCoverage } from './book-assessment.js';
import { closedContent, SubmissionShortfall } from './partial-retention.js';
import { SubmissionIdentities } from './submission-identities.js';
import { checkDescribedReading, type DescribedReading } from './book-content.js';
import { designationRequirements } from './outcomes.js';
import type { ResultContract } from './outcomes.js';
import { DiscoveryIndex } from './discovery.js';
import type { RegistrationAddress, RegistrationEvent } from './discovery.js';
import { assessmentInputs, captureInvestigations, inquiryDomain, normalizeInquiry, parseInquiry, subjectDomain } from './investigations.js';
import type { InquiryBasis, InvestigationCatalog, InvestigationContract } from './investigations.js';
import { randomUUID } from 'node:crypto';
import { canonical, digest, identityReference, methods, recordId } from '../identity.js';
import { freezeOwned, ImmutableCapture } from '../immutable.js';
import type { RecordId, SessionId } from '../records.js';
import { ContentCatalog, list, record, text } from './catalog.js';
import type { IdentifyingName } from './catalog.js';
import { InvalidAcquisition, InvalidContribution, UnauthorizedContribution, UnknownReference, addressKey, inScope, itemKey, targetKey } from './model.js';
import type { AssociationAddress, AssociationDeclaration, AssociationDependency, AssociationTarget, ContentItem, Declaration, DeclarationAddress, Entity, EntityId,
  EpistemicStatus, FollowUpOption, Grounds, Illustration, Investigram, InvestigramId, Invocation, InvocationId,
  InvocationRequest, ItemAddress, Member, MetadataAddress, NativeIdentity, Producer, ProducerReport, Production, ProductionFailure, ProductionId, Qualification,
  PartialRetention, SubmissionProblem, BookObject, BookObjectId, BookNodeId, BookTagId, BookRelationshipId, BookRole, InvestigationDomain, QueryResult, QueryResultId, SelectionScope, SubjectRef } from './model.js';
import { ProductionHandle } from './production.js';
import { ContributionStatus } from './status.js';
import type { Standing } from './status.js';

export interface DeclarationEntry {
  readonly address: DeclarationAddress;
  readonly declaration: Declaration;
  readonly owner: Investigram;
  /** Acceptance enumeration order. It conveys neither priority nor architectural chronology. */
  readonly sequence: number;
}
export interface AssociationEntry extends DeclarationEntry { readonly declaration: AssociationDeclaration }
export interface Acceptance {
  readonly position: number;
  readonly productions: readonly {
    readonly production: ProductionId;
    readonly investigrams: Readonly<Record<string, InvestigramId>>;
    readonly attributes?: Readonly<Record<string, string>>;
    readonly entities: Readonly<Record<string, EntityId>>;
    readonly bookObjects: Readonly<Record<string, BookObjectId>>;
    readonly inquiries?: Readonly<Record<string, QueryResultId>>;
  }[];
}
export interface NamePopulation {
  readonly population: 'structured-name-entries';
  readonly domain: InvestigationDomain;
  readonly position: number;
  readonly history: boolean;
}
interface IndexedName {
  readonly attribute: string;
  readonly entity: EntityId;
  readonly association: AssociationAddress;
  readonly item: ItemAddress;
  readonly name: IdentifyingName;
}
export interface NameMatch extends IndexedName {
  /** The declaration and item each fall back to their own visible owner's qualification. */
  readonly qualification: Qualification | null;
  readonly itemQualification: Qualification | null;
  /** Owner limitations also apply when a narrower qualification is present. */
  readonly ownerQualification: Qualification | null;
  readonly itemOwnerQualification: Qualification | null;
  /** These flags report access restrictions regardless of whether an owner supplied a qualification. */
  readonly ownerQualificationWithheld: boolean;
  readonly itemOwnerQualificationWithheld: boolean;
  readonly standing: Standing;
}
export interface LedgerOptions {
  readonly methods?: {
    readonly revisions?: RevisionPolicy;
    readonly delegate?: MaintenanceDelegation;
    passes?(handle: ProductionHandle): readonly MethodPass[];
    mayDisplace?(handle: ProductionHandle, entry: AssociationDeclaration): boolean;
    owns(handle: ProductionHandle, raw: object): boolean;
    schema(entity: Entity): readonly MethodSchema[];
    validate(use: MethodUse): void;
    compatible?(next: Attribute, old: Attribute): boolean;
  };
  readonly session: SessionId;
  readonly investigations?: InvestigationCatalog;
  /** Deterministic host-required assessments over a fully validated pool. Each gap names the covered inquiry. */
  readonly coverage?: (owners: readonly Investigram[], inquiries: readonly Invocation[]) => readonly { result: QueryResultId; reason: string }[];
  /** Stable resolver and deterministic fulfillment rules for the lifetime of this ledger. */
  readonly resultContract?: (id: string) => ResultContract | null | undefined;
  /** Share the host store's immutable capture boundary. Standalone ledgers own their own. */
  readonly capture?: <T>(value: T) => T;
  readonly catalog?: ContentCatalog;
  /** Host policy for an opaque credential supplied when opening a production. Denies all by default. */
  readonly authorizesNativeIdentity?: (authority: unknown, native: NativeIdentity) => boolean;
  /** Whether a program record reference resolves in this Session. Defaults to accepting none. */
  readonly resolvesRecord?: (id: RecordId) => boolean;
  /**
   * Whether a record is a Claim context of the given producing method, and so can be named as
   * the own context of that method's qualification. Defaults to resolution alone.
   */
  readonly qualifiesContext?: (id: RecordId, producer: Producer) => boolean;
}

const fail = (message: string): never => { throw new InvalidContribution(message); };
const deny = (message: string): never => { throw new UnauthorizedContribution(message); };
const optional = (value: unknown, what: string): unknown[] => value === undefined || value === null ? [] : list(value, what);
const statuses: readonly EpistemicStatus[] = ['mechanically-derived', 'recorded-assertion', 'observation', 'interpretation', 'organizing-policy'];
const memberKey = (member: Member): string => member.kind === 'item' ? `item ${itemKey(member.item)}` : `association ${addressKey(member.association)}`;
function distinct<T>(values: readonly T[], key: (value: T) => string, what: string): T[] {
  if (new Set(values.map(key)).size !== values.length) fail(`Duplicate ${what}.`);
  return [...values];
}
function answerInterpretations(value: unknown, target: AssociationTarget, members: readonly Member[], resolve: (input: unknown) => Member) {
  if (target.kind !== 'result') fail('Interpretations belong only to answer designations.');
  const available = new Set(members.map(memberKey)), selected = new Set<string>();
  const readings = [...keyed(value, 'interpretation')].map(([key, input]) => {
    const raw = record(input, ['key', 'members', 'grounds', 'limitations', 'options', 'illustrations'], 'interpretation');
    const choices = distinct(list(raw.members, 'interpretation members').map(resolve), memberKey, 'interpretation member');
    if (!choices.length) fail('Each interpretation needs selected members.');
    for (const choice of choices) {
      const id = memberKey(choice);
      if (!available.has(id)) fail('An interpretation must select members of its own designation.');
      selected.add(id);
    }
    const keys = (value: unknown) => distinct(optional(value, 'metadata keys').map(entry => text(entry, 'metadata key')), key => key, 'metadata key');
    return { key, members: choices, grounds: text(raw.grounds, 'interpretation grounds'),
      limitations: list(raw.limitations, 'interpretation limitations').map(value => text(value, 'limitation')),
      options: keys(raw.options), illustrations: keys(raw.illustrations) };
  });
  if (selected.size !== available.size) fail('Every designated member must belong to at least one interpretation.');
  return readings;
}

function keyed(value: unknown, what: string): Map<string, Record<string, unknown>> {
  const result = new Map<string, Record<string, unknown>>();
  for (const entry of optional(value, what)) {
    if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) return fail(`Expected ${what} object.`);
    const key = text((entry as Record<string, unknown>).key, `${what} key`);
    if (result.has(key)) return fail(`Duplicate ${what} key: ${key}.`);
    result.set(key, entry as Record<string, unknown>);
  }
  return result;
}
/**
 * Session-owned retention of Entities, Query results and immutable investigrams.
 * Submitted pools are validated completely and accepted atomically; standing and
 * reconsideration are derived, never written back into retained contributions.
 */
export class ContributionLedger {
  readonly #capture: <T>(value: T) => T;
  /** Snapshot data without deriving standing or recording a delivery. */
  capture<T>(value: T): T { return this.#capture(value); }
  readonly session: SessionId;
  readonly catalog: ContentCatalog;
  readonly investigations: InvestigationCatalog;
  readonly #maintained: boolean;
  get maintained() { return this.#maintained; }
  readonly #journal = new ExecutionJournal(this);
  readonly #assessments = new AssessmentHistory(this, this.#journal);

  #independent(handle: ProductionHandle) {
    this.#position++;
    handle.retainInputs();
    if (!this.#continuing.has(handle.id)) this.#continuing.set(handle.id, { handle, submissions: [] });
  }

  report(handle: ProductionHandle, input: ReportContent) {
    this.#owns(handle);
    const report = this.#journal.append(handle, input);
    this.#independent(handle);
    return report;
  }

  reports(domain: InvestigationDomain, selection?: ReportSelection) { return this.#journal.reports(domain, selection); }
  executionReport(domain: InvestigationDomain, id: RecordId) { return this.#journal.report(domain, id); }
  reportSource(domain: InvestigationDomain, id: RecordId) { return this.#journal.source(domain, id); }
  advisoryHistory(inquiry: QueryResultId, domain: InvestigationDomain, after?: number | RecordId, limit?: number) {
    return this.#journal.history(inquiry, domain, after, limit);
  }

  assessmentRole(handle: ProductionHandle, target: Advice['target']) {
    this.#owns(handle);
    return this.#journal.role(handle, target);
  }

  acquireAssessment(handle: ProductionHandle, target: Advice['target'], role: 'guidance' | 'support', fixed?: RecordId) {
    this.#owns(handle);
    return this.#journal.acquire(handle, target, role === 'support', fixed);
  }

  advise(handle: ProductionHandle, input: Advice) {
    this.#owns(handle);
    const notice = this.#journal.prepare(handle, input, 'independent');
    this.#independent(handle);
    return this.#journal.register(notice);
  }

  settlement(inquiry: QueryResultId) {
    if (!this.maintained) return deny('Settlement requires maintained inquiries');
    return this.capture(this.#journal.settlement(inquiry));
  }

  inventoryBasis(handle: ProductionHandle, scope: SelectionScope, history: boolean) {
    if (!this.maintained || !handle.invocation) return;
    const definitions = scope.kind === 'result' ? [this.attribute(scope.result, 'answers')]
      : scope.kind === 'entity' ? scope.role === 'any' ? this.attributes(scope.entity, handle.domain) : [this.attribute(scope.entity, scope.attribute)]
      : scope.role === 'any' ? this.attributes(scope.object, handle.domain) : [this.attribute(scope.object, scope.role)];
    return definitions.flatMap(definition => {
      const inquiry = definition.maintainer!;
      const target = { informand: definition.informand, attribute: definition.key };
      if (!permitsSupport(this, this.invocation(handle.invocation!).result, inquiry)) throw new InvalidAcquisition('Inventory is guidance only');
      if (history) return [];
      if (this.assessmentRole(handle, target) !== 'support') throw new InvalidAcquisition('Inventory requires settled values');
      return [{ inquiry, target, assessment: this.assessment(inquiry)!.id }];
    });
  }

  pendingReview(handle: ProductionHandle) {
    this.#owns(handle);
    return this.#journal.unreviewed(handle, this.invocation(handle.invocation!).result);
  }

  needsRefresh(handle: ProductionHandle, dispatched: number) {
    this.#owns(handle);
    return this.#journal.needsRefresh(handle, dispatched)
      || this.#assessments.changesSinceReview(handle, this.invocation(handle.invocation!).result);
  }

  unavailableSupport(handle: ProductionHandle, since: number) {
    this.#owns(handle);
    return this.#journal.unavailable(handle, since);
  }

  withhold(handle: ProductionHandle, checkpoint: ReturnType<ProductionHandle['checkpoint']>, omitted: ReadonlySet<number>) {
    this.#owns(handle);
    return this.#journal.withhold(handle, checkpoint, omitted);
  }

  refreshSupport(handle: ProductionHandle) {
    this.#owns(handle);
    return this.#journal.refresh(handle);
  }

  checkSupport(handle: ProductionHandle) { this.#journal.checkSupport(handle); }
  checkDelivery(handle: ProductionHandle, entry: AssociationAddress, support: boolean, members: readonly Member[], fixed?: RecordId) {
    if (this.maintained && handle.invocation) return this.#journal.checkEntry(handle, entry, support, members, fixed);
  }

  attribution(entry: AssociationAddress) {
    if (!this.maintained) return;
    const inquiry = this.entryAttribute(entry).maintainer!;
    const assessment = this.assessments(inquiry).findLast(value =>
      value.values.some(field => field.entries.some(address => addressKey(entry) === addressKey(address))));
    if (assessment) return { inquiry, assessment: assessment.id, citations: this.#journal.citations(assessment, entry) };
  }

  assessments(inquiry: QueryResultId) { return this.#assessments.history(inquiry); }
  assessment(inquiry: QueryResultId) { return this.#assessments.current(inquiry); }

  #delegation(handle: ProductionHandle) {
    if (!this.maintained || handle.invocation || handle.producer.mechanism !== 'mechanical') return;
    const grant = this.#methods?.delegate?.(handle);
    if (!grant) return;
    const operation = this.invocation(this.result(grant.inquiry).origin).request.operation;
    const definitions = this.responsibilities(grant.inquiry).filter(value => value.data.kind !== 'answer');
    if (!this.#methodContracts.has(operation) || !this.assessment(grant.inquiry) || !definitions.length
      || definitions.some(value => value.origin.kind !== 'predefined' || value.origin.policy !== handle.producer.method)) {
      return deny('Revision requires the designated policy of an assessed mechanical inquiry');
    }
    return grant;
  }

  review(handle: ProductionHandle) {
    this.#owns(handle);
    const inquiry = handle.invocation ? this.invocation(handle.invocation).result : this.#delegation(handle)?.inquiry;
    if (!this.maintained || !inquiry) return deny('Review requires a maintaining inquiry');
    return this.#assessments.review(handle, inquiry);
  }

  reviewUpdate(handle: ProductionHandle, continuation?: number, preparePages?: (material: unknown) => void) {
    this.#owns(handle);
    if (!this.maintained || !handle.invocation) return deny('Review requires a maintaining inquiry');
    return this.#assessments.update(handle, this.invocation(handle.invocation).result, continuation, preparePages);
  }

  readonly #methodContracts = new Map<string, InvestigationContract>();
  readonly discovery: DiscoveryIndex;
  readonly #registrations: RegistrationEvent[] = [];
  readonly #registrationById = new Map<RecordId, RegistrationEvent>();
  readonly #bookObjects = new Map<BookObjectId, BookObject>();
  readonly #nodes = new Map<QueryResultId, BookNodeId>();
  readonly #byBookObject = new Map<BookObjectId, AssociationEntry[]>();
  readonly status: ContributionStatus;
  readonly #coverage: LedgerOptions['coverage'];
  readonly #resultContract: LedgerOptions['resultContract'];
  readonly #resolvesRecord: (id: RecordId) => boolean;
  readonly #qualifiesContext: (id: RecordId, producer: Producer) => boolean;
  readonly #authorizesNativeIdentity: (authority: unknown, native: NativeIdentity) => boolean;
  readonly #opened = new WeakSet<ProductionHandle>();
  readonly #nativeAuthorities = new WeakMap<ProductionHandle, unknown>();
  #position = 0;
  #sequence = 0;
  readonly #methods: LedgerOptions['methods'];
  readonly #attributes = new Map<Informand, Map<string, Attribute>>();
  readonly #responsibilities = new Map<QueryResultId, Attribute[]>();
  readonly #byDefiner = new Map<InvestigramId, Attribute[]>();
  readonly #establishments: Attribute[] = [];
  readonly #entities = new Map<EntityId, Entity>();
  readonly #natives = new Map<string, EntityId>();
  readonly #invocations = new Map<InvocationId, Invocation>();
  readonly #requests = new Map<string, InvocationId>();
  readonly #results = new Map<QueryResultId, QueryResult>();
  readonly #subjects = new Map<string, InvocationId[]>();
  readonly #investigrams = new Map<InvestigramId, Investigram>();
  readonly #providerKeys = new Map<string, InvestigramId>();
  readonly #productions = new Map<ProductionId, Production>();
  readonly #continuing = new Map<ProductionId, { handle: ProductionHandle; submissions: NonNullable<Production['submissions']> }>();
  readonly #receipts = new WeakMap<ProductionHandle, Map<string, { fingerprint: string; acceptance: Acceptance }>>();
  readonly #performed = new Set<InvocationId>();
  readonly #items = new Map<string, ContentItem>();
  readonly #declarations = new Map<string, DeclarationEntry>();
  readonly #byTarget = new Map<string, AssociationEntry[]>();
  readonly #byEntity = new Map<EntityId, AssociationEntry[]>();
  readonly #displacements = new Map<string, { change: DeclarationAddress; position: number }[]>();
  readonly #references = new ReferenceIndex();
  readonly #referencing = new Map<EntityId, ItemAddress[]>();

  readonly #names = new Map<string, IndexedName[]>();

  constructor(options: LedgerOptions) {
    const ownership = options.capture ? undefined : new ImmutableCapture();
    this.#capture = options.capture ?? (value => ownership!.capture(value));
    this.session = options.session;
    this.#methods = options.methods;
    this.#resultContract = options.resultContract;
    this.#coverage = options.coverage;
    this.investigations = captureInvestigations(options.investigations ?? {});
    this.#maintained = Object.values(this.investigations).some(contract => contract.maintenance !== undefined);
    this.catalog = options.catalog ?? new ContentCatalog();
    this.#resolvesRecord = options.resolvesRecord ?? (() => false);
    this.#qualifiesContext = options.qualifiesContext ?? (id => this.#resolvesRecord(id));
    this.#authorizesNativeIdentity = options.authorizesNativeIdentity ?? (() => false);
    this.status = new ContributionStatus(this);
    this.discovery = new DiscoveryIndex(this);
  }

  /** Accepted state events, including identity registrations. A position identifies retained state, not claim precedence. */
  get position(): number { return this.#position; }

  /** One immutable establishment event per definition. No selection of entry data. */
  establishments(): readonly Attribute[] { return [...this.#establishments]; }
  attributes(id: Informand, domain: InvestigationDomain): readonly Attribute[] {
    return [...(this.#attributes.get(id)?.values() ?? [])].filter(value => domain === 'book' || value.domain === domain);
  }
  definedBy(owner: InvestigramId): readonly Attribute[] { return [...(this.#byDefiner.get(owner) ?? [])]; }
  visibleAttribute(id: Informand, key: string, domain: InvestigationDomain): Attribute | undefined {
    const value = this.#attributes.get(id)?.get(key);
    return domain === 'book' || value?.domain === domain ? value : undefined;
  }
  attribute(id: Informand, key: string): Attribute {
    return this.#attributes.get(id)?.get(key) ?? this.#missing('attribute', key);
  }
  responsibilities(result: QueryResultId): readonly Attribute[] {
    this.result(result);
    return [...(this.#responsibilities.get(result) ?? [])];
  }
  entryAttribute(address: AssociationAddress): Attribute {
    const { target } = this.association(address).declaration;
    if (target.kind === 'entity') return this.attribute(target.entity, target.attribute);
    if (target.kind === 'book-object') return this.attribute(target.object, target.role);
    return this.attribute(target.result, 'answers');
  }
  #install(definitions: Iterable<Attribute>) {
    for (const definition of definitions) {
      const value = this.capture(definition);
      const entries = this.#attributes.get(value.informand) ?? new Map<string, Attribute>();
      entries.set(value.key, value);
      this.#attributes.set(value.informand, entries);
      if (value.origin.kind === 'dynamic') {
        const owned = this.#byDefiner.get(value.origin.owner) ?? [];
        owned.push(value);
        this.#byDefiner.set(value.origin.owner, owned);
      }
      if (value.maintainer) {
        const responsibilities = this.#responsibilities.get(value.maintainer) ?? [];
        responsibilities.push(value);
        this.#responsibilities.set(value.maintainer, responsibilities);
      }
      this.#establishments.push(value);
    }
  }
  entries(entity: EntityId, key: string, standing: 'all' | 'current' = 'current'): readonly AssociationEntry[] {
    const target = attributeTarget(entity, this.attribute(entity, key));
    const entries = this.#byTarget.get(targetKey(target)) ?? [];
    return standing === 'all' ? [...entries] : entries.filter(entry => !this.displacements(entry.address).length);
  }

  registrations(): readonly RegistrationEvent[] { return [...this.#registrations]; }
  registration(address: RegistrationAddress): RegistrationEvent { return this.#registrationById.get(address.registration) ?? this.#missing('registration', address.registration); }
  get #contributionMethod() { return this.maintained ? methods.maintainedContributions : methods.contributions; }
  #answers(invocation: Invocation, position: number, production: ProductionId | null): Attribute {
    const { result, domain, request } = invocation;
    const requirement = this.investigation(request.operation)?.maintenance?.answers;
    const [definition] = predefined(result, position, production, domain, answersSchema(request.resultContract, requirement), this.#contributionMethod);
    return this.maintained ? { ...definition!, maintainer: result } : definition!;
  }
  #registered(subject: RegistrationEvent['subject'], domain: InvestigationDomain, production: ProductionId | null = null): void {
    const event = this.capture({ address: { registration: recordId(this.session, 'registration', [subject]) }, position: this.#position, production, domain, subject });
    if (subject.kind !== 'book-object' || !this.maintained) this.#install(subject.kind === 'book-object'
      ? predefined(subject.object, event.position, production, domain, bookSchema(this.bookObject(subject.object)))
      : [this.#answers(this.invocation(this.result(subject.result).origin), event.position, production)]);
    this.#registrations.push(event); this.#registrationById.set(event.address.registration, event);
  }
  questions(operation: string): readonly Invocation[] { return [...this.#results.values()].map(result => this.invocation(result.origin)).filter(invocation => invocation.request.operation === operation); }
  bookObject(id: BookObjectId): BookObject { return this.#bookObjects.get(id) ?? this.#missing('book object', id); }
  bookObjects(): readonly BookObject[] { return [...this.#bookObjects.values()]; }
  investigation(id: string): InvestigationContract | undefined { return Object.hasOwn(this.investigations, id) ? this.investigations[id] : this.#methodContracts.get(id); }
  /** A brief is an independently established concern on the Session's book.
   * Its fixed scope identifies the work before the focus supplies a value. */
  establishBrief(producer: ProductionHandle, description: string) {
    this.#owns(producer);
    const focus = this.investigation('organizing-focus');
    if (!this.maintained || producer.domain !== 'book' || !producer.invocation || !focus || focus.domain !== 'book'
      || focus.identity !== 'explicit' || focus.cardinality !== 'none'
      || !this.investigation(this.invocation(producer.invocation).request.operation)?.registrations?.includes(focus.id)) {
      return deny('Establishing a brief requires authority to register its focus');
    }
    const meaning = text(description, 'fixed organizing concern and scope');
    const { owned } = this.#validatedRequest({ operation: focus.id, subjects: [], parameters: {}, context: [], resultContract: focus.resultContracts[0]! });
    const { result, invocation } = this.#makeInvocation(owned, 'book', this.#invocations.size, false);
    const book = recordId(this.session, 'book', []) as BookObjectId;
    const key = 'brief-' + digest(identityReference(this.session, result.id));
    const [attribute] = predefined(book, this.#position + 1, producer.id, 'book', [
      { key, type: 'concern', label: 'Organizing brief', meaning, data: { kind: 'item', type: 'prose' } },
    ], this.#contributionMethod);
    this.#independent(producer);
    if (!this.#bookObjects.has(book)) {
      this.#bookObjects.set(book, this.capture({ kind: 'book', id: book, position: this.#position }));
      this.#registered({ kind: 'book-object', object: book }, 'book', producer.id);
    }
    this.#publish(invocation, result, null, producer.id);
    this.#install([{ ...attribute!, maintainer: result.id }]);
    return this.attribute(book, key);
  }

  /** Mechanical registration creates no qualified organizing assertion. */
  registerPage(request: InvocationRequest, producer?: ProductionHandle, selected?: QueryResultId): BookObject & { readonly kind: 'page-node' | 'account-node' } {
    return this.#registerPage(request, producer, selected).node;
  }

  establishAccountNode(producer: ProductionHandle, result: QueryResultId) {
    this.#owns(producer);
    const origin = producer.invocation && this.investigation(this.invocation(producer.invocation).request.operation);
    const inquiry = this.invocation(this.result(result).origin);
    if (!this.maintained || !origin || origin.authority !== 'book-organizer' || producer.domain !== 'book'
      || this.investigation(inquiry.request.operation)?.authority !== 'book-account'
      || inquiry.audience !== 'agent-facing' || !canPlaceAccount(inquiry.request.operation)
      || !origin.registrations?.includes(inquiry.request.operation)) return deny('Expected a permitted account to place');
    const node = this.#registerNode(inquiry.request, 'account-node', producer, result);
    if (!this.#continuing.has(producer.id)) this.#continuing.set(producer.id, { handle: producer, submissions: [] });
    return node.node;
  }

  #registerPage(request: InvocationRequest, producer?: ProductionHandle, selected?: QueryResultId) {
    return this.#registerNode(request, 'page-node', producer, selected);
  }

  #registerNode(request: InvocationRequest, kind: 'page-node' | 'account-node', producer?: ProductionHandle, selected?: QueryResultId) {
    const characterization = this.maintained ? this.investigation('node-characterization') : undefined;
    if (this.maintained) {
      if (!characterization || characterization.domain !== 'book' || characterization.cardinality !== 'one'
        || characterization.identity || !characterization.subjects.includes('book-node') || Object.keys(characterization.parameters).length) {
        deny('Page registration requires a characterization binding');
      }
      if (producer) this.#authorizeOrganizer(request, producer.invocation ? this.investigation(this.invocation(producer.invocation).request.operation) : undefined);
    }
    if (producer) this.#owns(producer);
    const contract = this.investigation(request.operation);
    if (kind === 'page-node' && (!contract || contract.audience !== 'human-facing')) throw new InvalidContribution('A PageNode requires a supported human-facing inquiry');
    const registered = this.invoke(request, { ...(producer ? { producer } : {}), ...(selected === undefined ? {} : { result: selected }) });
    const { result } = registered, earlier = this.#nodes.get(result.id);
    if (earlier) return { ...registered, node: this.bookObject(earlier) as BookObject & { readonly kind: 'page-node' | 'account-node' } };
    const node = this.capture({ kind, id: recordId(this.session, 'book-node', [identityReference(this.session, result.id)]) as BookNodeId, result: result.id, position: this.#position + 1 });
    this.#position++; this.#nodes.set(result.id, node.id); this.#bookObjects.set(node.id, node);
    if (characterization) {
      const request: InvocationRequest = this.capture({ operation: characterization.id,
        subjects: [{ role: null, subject: { kind: 'book-object', object: node.id } }], context: [], parameters: {},
        resultContract: characterization.resultContracts[0]! });
      const pending = this.#makeInvocation(request, 'book', this.#invocations.size, false);
      this.#publish(pending.invocation, pending.result, canonical(request), producer?.id ?? null);
      this.#install(predefined(node.id, this.#position, producer?.id ?? null, 'book', bookSchema(node, this.maintained), this.#contributionMethod)
        .map(definition => ({ ...definition, maintainer: pending.result.id })));
    }
    this.#registered({ kind: 'book-object', object: node.id }, 'book', producer?.id ?? null);
    return { ...registered, node };
  }
  /** Endpoints do not deduplicate relationships. Reuse requires selecting an existing identity. */
  establishRelationship(endpoints: readonly [BookNodeId, BookNodeId]): Extract<BookObject, { kind: 'book-relationship' }> {
    if (this.maintained) deny('Shared relationship objects are unavailable under maintenance');
    if (endpoints.length !== 2 || endpoints[0] === endpoints[1] || endpoints.some(id => !['page-node', 'account-node'].includes(this.bookObject(id).kind))) throw new InvalidContribution('A relationship requires two distinct existing nodes');
    const relationship = this.capture({ kind: 'book-relationship' as const, id: recordId(this.session, 'book-relationship', [randomUUID()]) as BookRelationshipId, endpoints, position: this.#position + 1 });
    this.#position++; this.#bookObjects.set(relationship.id, relationship);
    this.#registered({ kind: 'book-object', object: relationship.id }, 'book');
    return relationship;
  }

  // Identities and exact retained access. None of these reads records producer exposure.
  entity(id: EntityId): Entity { return this.#entities.get(id) ?? this.#missing('Entity', id); }
  entities(): readonly Entity[] { return [...this.#entities.values()]; }
  hasEntity(id: EntityId): boolean { return this.#entities.has(id); }
  hasResult(id: QueryResultId): boolean { return this.#results.has(id); }
  /** Host identity bookkeeping: resolve a provider-native identity within its rule and scope. */
  native(native: NativeIdentity): EntityId | undefined { return this.#natives.get(canonical(native)); }
  /** The contribution already established for a provider contribution key; equivalent recomputation reuses it. */
  established(providerKey: string): InvestigramId | undefined { return this.#providerKeys.get(providerKey); }
  earlierItem(inquiry: QueryResultId, address: ItemAddress) {
    const owner = this.#investigrams.get(address.investigram);
    const invocation = owner && this.production(owner.production).invocation;
    if (invocation && this.invocation(invocation).result === inquiry) return this.item(address);
  }
  investigram(id: InvestigramId): Investigram { return this.#investigrams.get(id) ?? this.#missing('investigram', id); }
  investigrams(): readonly Investigram[] { return [...this.#investigrams.values()]; }
  item(address: ItemAddress): ContentItem { return this.#items.get(itemKey(address)) ?? this.#missing('content item', itemKey(address)); }
  declarationEntry(address: DeclarationAddress): DeclarationEntry {
    return this.#declarations.get(addressKey(address)) ?? this.#missing('declaration', addressKey(address));
  }
  declaration(address: DeclarationAddress): Declaration { return this.declarationEntry(address).declaration; }
  association(address: AssociationAddress): AssociationEntry {
    const entry = this.declarationEntry(address);
    if (entry.declaration.operation === 'withdraw') throw new UnknownReference('A withdrawal establishes no entry');
    return entry as AssociationEntry;
  }
  metadata(address: MetadataAddress): FollowUpOption | Illustration {
    const owner = this.investigram(address.investigram);
    const values: readonly (FollowUpOption | Illustration)[] = address.metadata === 'option' ? owner.options
      : address.metadata === 'illustration' ? owner.illustrations : [];
    return values.find(value => value.key === address.key) ?? this.#missing(address.metadata, `${address.investigram}#${address.key}`);
  }
  production(id: ProductionId): Production {
    const active = this.#continuing.get(id);
    return active ? this.#snapshot(active.handle, { kind: 'running' }, null, [], active.submissions, null)
      : this.#productions.get(id) ?? this.#missing('production', id);
  }
  /** Actual receipts through this publication, including the chosen partial candidate. */
  publicationInputs(id: InvestigramId) {
    const owner = this.investigram(id), production = this.production(owner.production);
    const boundary = production.submissions?.find(value => value.investigrams.includes(id))
      ?? (production.partial?.retained.some(item => item.investigram === id) ? production.partial : undefined);
    return { position: owner.position, production: production.id, evidence: boundary?.evidence ?? production.evidence,
      deliveries: boundary ? production.deliveries.slice(0, boundary.deliveries) : production.deliveries };
  }
  productions(): readonly Production[] { return [...this.#productions.values(), ...[...this.#continuing.keys()].map(id => this.production(id))]; }
  invocation(id: InvocationId): Invocation { return this.#invocations.get(id) ?? this.#missing('invocation', id); }
  result(id: QueryResultId): QueryResult { return this.#results.get(id) ?? this.#missing('Query result', id); }
  #missing(what: string, id: string): never { throw new UnknownReference(`Missing ${what}: ${id}`); }

  /** Accepted displacements of one exact association, in acceptance enumeration order. */
  displacements(address: AssociationAddress): readonly { readonly change: DeclarationAddress; readonly position: number }[] {
    return [...(this.#displacements.get(addressKey(address)) ?? [])];
  }
  /** Standing of an exact use, now or as of an earlier position. Displacing a replacement never reinstates its predecessor. */
  standing(address: AssociationAddress, at: number = this.#position): Standing {
    this.association(address);
    const displacedBy = this.displacements(address).filter(item => item.position <= at).map(item => item.change);
    return freezeOwned({ state: displacedBy.length ? 'displaced' : 'standing', displacedBy });
  }
  /**
   * Associations within a scope, in stable acceptance enumeration. `current` returns all
   * equally standing uses distinctly; position conveys neither preference nor chronology of claims.
   * This enumeration depends on the order in which contributions were accepted. It is repeatable
   * for the same retained information, but it is not a semantic order: a mechanical answer must
   * order its content by its method's own semantic keys, never by this enumeration.
   */
  associations(scope: SelectionScope, standing: 'current' | 'all'): readonly AssociationEntry[] {
    const entries = scope.kind === 'result' ? this.#byTarget.get(targetKey({ kind: 'result', result: scope.result })) ?? []
      : scope.kind === 'book-object' ? (this.#byBookObject.get(scope.object) ?? []).filter(entry => inScope(scope, entry.declaration.target))
      : (this.#byEntity.get(scope.entity) ?? []).filter(entry => inScope(scope, entry.declaration.target));
    return standing === 'all' ? [...entries] : entries.filter(entry => this.displacements(entry.address).length === 0);
  }
  /** General identification defaults to standing uses. Method selection includes
   * historical entries on the predefined name key and follows the producer of
   * the selected finding, independently of the organizing policy. */
  identifications(entity: EntityId, options: { readonly standing?: 'current' | 'all'; readonly method?: string } = {}): readonly AssociationEntry[] {
    this.entity(entity);
    if (options.method === undefined) {
      return this.associations({ kind: 'entity', entity, role: 'any' }, options.standing ?? 'current').filter(({ declaration }) =>
        declaration.domain === 'architecture' && declaration.target.kind === 'entity' && this.attribute(entity, declaration.target.attribute).label === 'name'
        && declaration.members.some(member => member.kind === 'item' && this.catalog.get(this.item(member.item).type)?.identifying !== undefined));
    }
    if (this.#attributes.get(entity)?.get('name')?.origin.kind !== 'predefined') return [];
    return this.entries(entity, 'name', options.standing ?? 'all').filter(entry =>
      entry.declaration.members.some(member => member.kind === 'item'
        && this.catalog.get(this.item(member.item).type)?.identifying !== undefined
        && this.production(this.investigram(member.item.investigram).production).producer.method === options.method));
  }
  designations(result: QueryResultId, standing: 'current' | 'all' = 'current'): readonly AssociationEntry[] {
    this.result(result);
    return this.associations({ kind: 'result', result }, standing);
  }
  /** Member associations reached directly or through declaration membership. Membership is finite by acceptance. */
  memberAssociations(address: AssociationAddress): readonly AssociationAddress[] {
    const seen = new Map<string, AssociationAddress>(), queue = [address];
    for (let index = 0; index < queue.length; index++) {
      for (const member of this.association(queue[index]!).declaration.members) {
        if (member.kind !== 'association' || seen.has(addressKey(member.association))) continue;
        seen.set(addressKey(member.association), member.association); queue.push(member.association);
      }
    }
    return [...seen.values()];
  }
  references(target: Referent, domain: InvestigationDomain, scope: 'exact' | 'inclusive', options: { limit?: number; continuation?: string }) {
    return this.#references.page(this, target, domain, scope, options);
  }
  /** Explicit-referent discovery: exact handles of content naming the Entity as a referent. */
  referencing(entity: EntityId): readonly ItemAddress[] { this.entity(entity); return [...(this.#referencing.get(entity) ?? [])]; }

  /** Only invocations with concluded productions constitute performed work. */
  executionsOf(result: QueryResultId): readonly Invocation[] {
    this.result(result);
    return [...this.#performed].map(id => this.invocation(id)).filter(invocation => invocation.result === result);
  }

  investigationsOf(subject: SubjectRef): readonly Invocation[] {
    return (this.#subjects.get(canonical(subject)) ?? []).filter(id => this.#performed.has(id)).map(id => this.invocation(id));
  }
  /**
   * Structured names selected under the exact label name. Handles have separate navigation.
   * A historical match is disclosed with its standing; it is not recast as a current name.
   */
  lookupName(name: string, options: { readonly history?: boolean; readonly domain?: InvestigationDomain } = {}): NamePopulation & {
    readonly name: string; readonly matches: readonly NameMatch[] } {
    const domain = options.domain ?? 'architecture';
    const visible = (source: InvestigationDomain) => domain === 'book' || source === 'architecture';
    const matches: NameMatch[] = [];
    for (const match of this.#names.get(name) ?? []) {
      const { declaration, owner } = this.association(match.association);
      if (!visible(declaration.domain)) continue;
      const standing = this.standing(match.association);
      if (!options.history && standing.state !== 'standing') continue;
      // Check each owner independently, including historical mixed-Domain outputs.
      const itemOwner = this.investigram(match.item.investigram);
      const ownerQualificationWithheld = !visible(owner.domain);
      const itemOwnerQualificationWithheld = !visible(itemOwner.domain);
      const ownerQualification = ownerQualificationWithheld ? null : owner.qualification;
      const itemOwnerQualification = itemOwnerQualificationWithheld ? null : itemOwner.qualification;
      matches.push({ ...match, standing, ownerQualification, itemOwnerQualification, ownerQualificationWithheld, itemOwnerQualificationWithheld,
        qualification: declaration.qualification ?? ownerQualification,
        itemQualification: this.item(match.item).qualification ?? itemOwnerQualification });
    }
    return freezeOwned({ name, history: options.history ?? false, population: 'structured-name-entries', domain, position: this.position, matches });
  }

  #subject(value: SubjectRef, basis: InquiryBasis): void {
    switch (value.kind) {
      case 'book-object': basis.bookObject(value.object); break;
      case 'entity': basis.entity(value.entity); break;
      case 'investigram': basis.investigram(value.investigram); break;
      case 'content': {
        const item = basis.item(value.item);
        if (value.component !== null && !item.components.includes(value.component)) throw new InvalidContribution('Unknown content component');
        break;
      }
      case 'designation': {
        const entry = basis.association(value.association).declaration;
        if (entry.target.kind !== 'result') fail('Expected a result designation');
        if (value.interpretation !== undefined && !entry.interpretations?.some(reading => reading.key === value.interpretation)) fail('Unknown interpretation');
        break;
      }
      case 'scope': break;
    }
  }

  #validatedRequest(request: InvocationRequest, basis: InquiryBasis = this) {
    const contract = this.investigation(request.operation);
    if (this.maintained && (!contract?.maintenance || this.#methodContracts.has(request.operation))) {
      deny('Expected a captured investigation with maintenance authority');
    }
    const owned = this.capture(contract ? normalizeInquiry(basis, request, contract) : request);
    const domain = inquiryDomain(basis, owned, contract?.domain ?? 'architecture');
    if (domain === 'architecture' && [...owned.subjects.map(entry => entry.subject), ...owned.context].some(subject => subjectDomain(basis, subject) === 'book')) throw new InvalidContribution('Architecture investigations cannot select book-domain input');
    owned.subjects.forEach(item => this.#subject(item.subject, basis)); owned.context.forEach(item => this.#subject(item, basis));
    if (owned.inputs !== undefined) assessmentInputs(this, owned.inputs, domain);
    if (owned.option) {
      const { option, ...question } = owned;
      const retained = this.metadata({ ...option, metadata: 'option' });
      if (this.maintained && (!('request' in retained) || canonical(retained.request) !== canonical(question))) {
        throw new InvalidContribution('Follow-up question differs from the retained option');
      }
    }
    return { owned, domain, contract };
  }

  #makeInvocation(request: InvocationRequest, domain: InvestigationDomain, index: number, fresh: boolean, existing?: QueryResult) {
    const id = recordId(this.session, 'invocation', [index]) as InvocationId;
    const result: QueryResult = existing ?? freezeOwned({ kind: 'query-result', id: recordId(this.session, 'query-result', [identityReference(this.session, id)]) as QueryResultId, session: this.session, origin: id });
    const invocation: Invocation = freezeOwned({ kind: 'invocation', id, session: this.session, request,
      audience: this.maintained && request.operation.startsWith('method/') ? 'agent-facing' : this.investigation(request.operation)?.audience ?? 'human-facing', domain, result: result.id, fresh, position: this.#position });
    return { invocation, result, reused: false };
  }

  #publish(invocation: Invocation, result: QueryResult, registrationKey: string | null, producer: ProductionId | null) {
    this.#invocations.set(invocation.id, invocation);
    if (invocation.id === result.origin) {
      this.#results.set(result.id, result);
      if (registrationKey !== null) this.#requests.set(registrationKey, invocation.id);
      this.#registered({ kind: 'question', result: result.id, investigation: invocation.request.operation }, invocation.domain, producer);
    }
    for (const subject of new Set(invocation.request.subjects.map(item => canonical(item.subject)))) {
      const invocations = this.#subjects.get(subject) ?? []; invocations.push(invocation.id); this.#subjects.set(subject, invocations);
    }
  }

  /** Check the fixed identity and Domain without publishing a registration or a fresh invocation. */
  resolveInquiry(request: InvocationRequest) {
    const { owned, domain } = this.#validatedRequest(request);
    const prior = this.#requests.get(canonical(owned));
    return { request: owned, domain, existing: prior ? this.invocation(prior) : undefined };
  }

  /**
   * Resolve an investigation request to its invocation and Query result. An ordinary
   * equivalent request reuses both. An explicit fresh request records a new invocation
   * that keeps the repeated question's Query result as its organizing target.
   */
  invoke(request: InvocationRequest, options: { readonly fresh?: boolean; readonly result?: QueryResultId; readonly producer?: ProductionHandle } = {}) {
    if (options.producer) this.#owns(options.producer);
    const { owned, domain, contract } = this.#validatedRequest(request);
    const key = canonical(owned);
    const earlier = options.result === undefined ? this.#requests.get(key) : this.result(options.result).origin;
    if (earlier) {
      const invocation = this.invocation(earlier), result = this.result(invocation.result);
      if (canonical(invocation.request) !== key) fail('Selected inquiry has a different fixed request');
      if (!options.fresh) return { invocation, result, reused: true };
      const next = this.#makeInvocation(owned, domain, this.#invocations.size, true, result);
      this.#publish(next.invocation, result, null, null);
      return next;
    }
    if (contract?.firstAnswer === 'required') fail('Establishment requires a supplied first answer');
    if (contract?.identity === 'explicit') fail('Select an existing inquiry or explicitly establish a new inquiry');
    const next = this.#makeInvocation(owned, domain, this.#invocations.size, options.fresh ?? false);
    this.#position++;
    this.#publish(next.invocation, next.result, key, options.producer?.id ?? null);
    if (options.producer && !this.#continuing.has(options.producer.id)) {
      this.#continuing.set(options.producer.id, { handle: options.producer, submissions: [] });
    }
    return next;
  }

  #authorizeOrganizer(request: InvocationRequest, origin: InvestigationContract | undefined) {
    const target = this.investigation(request.operation);
    if (origin?.authority !== 'book-organizer' || !target || target.audience !== 'human-facing' && !origin.registrations?.includes(target.id)) deny('Registration requires organizer authority and a supported destination or permitted account');
    if (target?.audience === 'human-facing' && origin?.destinations && !origin.destinations.includes(target.id)) {
      const earlier = this.#requests.get(canonical(normalizeInquiry(this, request, target)));
      if (!earlier || !this.#nodes.has(this.invocation(earlier).result)) deny('New destination is outside the supplied repertoire');
    }
    return target!;
  }

  #proposedInquiry(handle: ProductionHandle, input: unknown, basis: InquiryBasis, resolveBook: (value: unknown) => BookObjectId) {
    let validated;
    try {
      validated = this.#validatedRequest(parseInquiry(this, input, resolveBook), basis);
    } catch (error) {
      if (error instanceof UnknownReference) throw new InvalidContribution(error.message);
      throw error;
    }
    const { owned, domain, contract } = validated;
    const origin = handle.invocation ? this.invocation(handle.invocation) : null;
    const source = origin && this.investigation(origin.request.operation);
    if (source?.authority === 'book-organizer') {
      this.#authorizeOrganizer(owned, source);
    } else if (domain === 'book' || source?.authority || handle.producer.mechanism === 'agentic' && origin?.request.operation !== owned.operation) {
      deny('Production lacks authority to establish this inquiry');
    }
    if (this.maintained && contract?.identity === 'explicit') deny('Register a focus by establishing its brief');
    const key = contract?.identity === 'explicit' ? null : canonical(owned);
    return { owned, domain, key };
  }

  /** Register an inquiry without execution, attributing new identities to the organizer. */
  registerInquiry(producer: ProductionHandle, request: InvocationRequest) {
    this.#owns(producer);
    const origin = producer.invocation ? this.investigation(this.invocation(producer.invocation).request.operation) : undefined;
    const local = this.maintained && origin?.id === 'node-characterization'
      && request.operation === 'local-book-survey' && origin.registrations?.includes(request.operation);
    const target = local ? this.investigation(request.operation)! : this.#authorizeOrganizer(request, origin);
    // Page prerequisites must be checked before the underlying question becomes visible.
    const registered = target.audience === 'human-facing' ? this.#registerPage(request, producer)
      : { ...this.invoke(request, { producer }), node: null };
    if (!this.#continuing.has(producer.id)) this.#continuing.set(producer.id, { handle: producer, submissions: [] });
    return registered;
  }

  /** Open one producing execution. Its acquisitions are the only source of recorded exposure. */
  begin(init: { readonly producer: Producer; readonly invocation?: InvocationId | null; readonly id?: RecordId; readonly nativeIdentityAuthority?: unknown }): ProductionHandle {
    if (init.invocation) {
      const origin = this.invocation(init.invocation);
      if (this.maintained && (this.#methodContracts.has(origin.request.operation) || init.producer.mechanism !== 'agentic')) {
        deny('Method inquiries are serviced only by their designated provider policies');
      }
    }
    const id = (init.id ?? recordId(this.session, 'production', [randomUUID()])) as ProductionId;
    if (this.#productions.has(id)) throw new Error('Production identity already concluded');
    if (this.#continuing.has(id)) throw new Error('Production identity already continuing');
    const handle = new ProductionHandle(this, { id, producer: this.capture(init.producer), invocation: init.invocation ?? null });
    this.#opened.add(handle);
    if (this.maintained && handle.invocation) this.#journal.start(handle, this.invocation(handle.invocation).result);
    if (init.nativeIdentityAuthority !== undefined) this.#nativeAuthorities.set(handle, init.nativeIdentityAuthority);
    return handle;
  }

  /** Conclude without a final submission, preserving accepted interim work and actual deliveries. */
  abandon(handle: ProductionHandle, reason: string, failure: ProductionFailure = { kind: 'investigation-failure', reason }): Production {
    this.#owns(handle);
    return this.#conclude(handle, { kind: 'no-contribution', reason, failure }, null, []);
  }
  #owns(handle: ProductionHandle): void {
    if (!this.#opened.has(handle) || handle.ledger !== this || handle.closed || this.#productions.has(handle.id)
      || this.#continuing.has(handle.id) && this.#continuing.get(handle.id)!.handle !== handle) throw new Error('Production is not open in this ledger');
  }
  #conclude(handle: ProductionHandle, outcome: Production['outcome'], report: ProducerReport | null, investigrams: readonly InvestigramId[], partial?: PartialRetention): Production {
    const submissions = this.#continuing.get(handle.id)?.submissions;
    const terminal = outcome.kind === 'no-contribution' && submissions?.length ? { ...outcome, kind: 'incomplete' as const } : outcome;
    const production = this.#snapshot(handle, terminal, report, investigrams, submissions, this.#position, partial);
    this.#continuing.delete(handle.id);
    handle.close();
    this.#nativeAuthorities.delete(handle);
    this.#productions.set(production.id, production);
    if (production.invocation) this.#performed.add(production.invocation);
    return production;
  }
  /** Closing a continuing producer retains accepted work and its final actual exposure. */
  productionClosed(handle: ProductionHandle, termination: import('./model.js').ProductionTermination): void {
    if (this.maintained) this.#journal.finish(handle);
    const continuing = this.#continuing.get(handle.id);
    if (continuing?.handle === handle) this.#conclude(handle,
      { kind: 'terminated', termination, reason: continuing.submissions.length
        ? `Execution ended (${termination}) without a final submission; accepted submissions remain retained.`
        : `Execution ended (${termination}) after inquiry registration without an accepted submission; registered identities remain retained.` }, null, []);
  }
  #snapshot(handle: ProductionHandle, outcome: Production['outcome'], report: ProducerReport | null, investigrams: readonly InvestigramId[],
    submissions: Production['submissions'], concluded: number | null, partial?: PartialRetention): Production {
    const production: Production = this.capture({ kind: 'production', id: handle.id, session: this.session, producer: handle.producer,
      invocation: handle.invocation, opened: handle.opened, concluded, outcome, deliveries: handle.deliveries,
      evidence: handle.evidence, report, investigrams: [...new Set([...(submissions ?? []).flatMap(submission => submission.investigrams), ...investigrams])],
      ...(partial ? { partial } : {}), ...(submissions ? { submissions } : {}) });
    return production;
  }

  /**
   * Validate and retain a pool of independently attributed contributions atomically.
   * Any structural defect rejects the whole pool with no partial acceptance. Structural
   * acceptance checks ownership, authority, qualification and reference integrity.
   * A designation must satisfy its fixed result contract over exact assembled members.
   */
  accept(submissions: readonly { readonly production: ProductionHandle; readonly contribution: unknown }[], options: { readonly intermediate?: boolean; readonly submissionKey?: string } = {}): Acceptance {
    if (this.maintained && options.intermediate) deny('Maintained judgments require a final publication');
    if (options.submissionKey === undefined) return this.#accept(submissions, options);
    if (submissions.length !== 1) fail('A replayable submission belongs to one producing execution');
    const key = text(options.submissionKey, 'submission key');
    const { production, contribution } = submissions[0]!;
    const fingerprint = digest([options.intermediate === true, contribution], { allowUndefined: true });
    const receipts = this.#receipts.get(production);
    const prior = receipts?.get(key);
    if (prior) {
      if (prior.fingerprint !== fingerprint) fail('Accepted submission key cannot identify different work');
      return prior.acceptance;
    }
    const acceptance = this.#accept(submissions, options);
    const entries = receipts ?? new Map();
    entries.set(key, { fingerprint, acceptance });
    if (!receipts) this.#receipts.set(production, entries);
    return acceptance;
  }

  #accept(submissions: readonly { readonly production: ProductionHandle; readonly contribution: unknown }[], options: { readonly intermediate?: boolean } = {}, partialProviderOwners = false): Acceptance {
    if (!submissions.length) throw new Error('Nothing submitted');
    const session = this.session, position = this.#position + 1;
    interface Staged {
      readonly handle: ProductionHandle; readonly key: string; readonly id: InvestigramId; readonly ordinal: number;
      readonly raw: Record<string, unknown>; readonly items: Map<string, Record<string, unknown>>; readonly declarations: Map<string, Record<string, unknown>>;
    }
    const identities = new SubmissionIdentities();
    const stagedQuestions: { invocation: Invocation; result: QueryResult; producer: ProductionId; key: string | null }[] = [];
    const stagedInputs = new Map<string, Invocation>();
    const inquiryKeys = new Map<ProductionHandle, string[]>();
    const localResults = new Map<string, QueryResultId>();
    const pendingById = new Map<QueryResultId, Invocation>();
    const question = (result: QueryResultId) => pendingById.get(result) ?? this.invocation(this.result(result).origin);
    const resultRef = (value: unknown): QueryResultId => {
      if (typeof value === 'string') return this.#results.has(value as QueryResultId) ? value as QueryResultId : fail('Unknown Query result reference.');
      const key = text(record(value, ['local'], 'local inquiry reference').local, 'local inquiry key');
      return localResults.get(key) ?? fail('Unknown local inquiry reference.');
    };
    const assessments = new Map<ProductionHandle, unknown>();
    const bundled: Advisory[] = [];
    const proposedAdvice = new Map<ProductionHandle, readonly unknown[]>();
    const delegations = new Map<ProductionHandle, NonNullable<ReturnType<MaintenanceDelegation>>>();
    const handles = new Set<ProductionHandle>(), pool = new Map<string, Staged>(), reports = new Map<ProductionHandle, unknown>();
    for (const { production: handle, contribution } of submissions) {
      this.#owns(handle);
      if (options.intermediate && (handle.producer.mechanism !== 'agentic' || !handle.invocation
        || this.investigation(this.invocation(handle.invocation).request.operation)?.authority !== 'book-organizer')) deny('Only an organizing investigation may submit intermediate contributions');
      // Distinct handles can carry the same caller-supplied identity; one would overwrite the other's history.
      if (handles.has(handle) || [...handles].some(other => other.id === handle.id)) throw new Error('Production submitted twice');
      handles.add(handle);
      const value = record(contribution, this.maintained ? ['investigrams', 'report', 'inquiries', 'assessment', 'advice'] : ['investigrams', 'report', 'inquiries'], 'contribution');
      if (this.maintained) {
        this.#journal.checkSupport(handle);
        proposedAdvice.set(handle, optional(value.advice, 'bundled advice'));
        const delegation = this.#delegation(handle);
        if (delegation) delegations.set(handle, delegation);
        if (handle.invocation || delegation) assessments.set(handle, value.assessment);
        else if (value.assessment !== undefined) deny('Independent production cannot supply an assessment');
        if (handle.invocation) {
          const operation = this.invocation(handle.invocation).request.operation;
          if (handle.producer.mechanism !== 'agentic' || !this.investigations[operation]?.maintenance) deny('Missing investigation authority');
        } else if (handle.producer.mechanism !== 'mechanical') deny('Missing maintaining inquiry');
      }
      const proposals = keyed(value.inquiries, 'inquiry');
      if (this.maintained && proposals.size && !handle.invocation) deny('Method registration is host controlled');
      if (proposals.size) inquiryKeys.set(handle, [...proposals.keys()]);
      for (const [local, proposal] of proposals) {
        record(proposal, ['key', 'request'], 'inquiry');
        identities.inquiry(local, proposal.request, () => {
          const { owned, domain, key } = this.#proposedInquiry(handle, proposal.request, basis, value => bookRef(value).id);
          if (key !== null) {
            const earlier = this.#requests.get(key);
            const existing = earlier ? this.invocation(earlier) : stagedInputs.get(key);
            if (existing) { localResults.set(local, existing.result); return; }
          }
          const pending = this.#makeInvocation(owned, domain, this.#invocations.size + stagedQuestions.length, false);
          stagedQuestions.push({ ...pending, producer: handle.id, key });
          if (key !== null) stagedInputs.set(key, pending.invocation);
          localResults.set(local, pending.result.id);
          pendingById.set(pending.result.id, pending.invocation);
        });
      }
      const investigrams = list(value.investigrams, 'investigram');
      if (!investigrams.length && !proposals.size && value.assessment === undefined && !this.#methods?.passes?.(handle).length && (value.report === undefined || value.report === null)) fail('A contribution without investigrams requires a producer report.');
      reports.set(handle, value.report ?? null);
      for (const entry of investigrams) {
        const raw = record(entry, ['key', 'providerKey', 'qualification', 'entities', 'attributes', 'bookObjects', 'referents', 'items', 'declarations', 'options', 'illustrations'], 'investigram');
        if (delegations.has(handle) && Object.keys(raw).some(key => !['key', 'qualification', 'declarations'].includes(key))) {
          deny('A delegated revision may only organize its selected findings');
        }

        const key = text(raw.key, 'investigram key');
        if (pool.has(key)) fail(`Duplicate investigram key: ${key}.`);
        if (this.#investigrams.has(recordId(session, 'investigram', [identityReference(session, handle.id), key]) as InvestigramId)) fail('An accepted investigram key cannot be reused within this execution');
        // A provider contribution's identity follows its provider key, so it does not depend on which
        // producing execution happened to establish it first. Other contributions are identified within their production.
        const provided = raw.providerKey === undefined || raw.providerKey === null ? null : text(raw.providerKey, 'provider key');
        if (provided !== null && this.#methods && !this.#methods.owns(handle, raw)) deny('Provider keys require host-established method authority');
        pool.set(key, { handle, key, raw, ordinal: pool.size, items: keyed(raw.items, 'content item'), declarations: keyed(raw.declarations, 'declaration'),
          id: recordId(session, 'investigram', provided === null || partialProviderOwners ? [identityReference(session, handle.id), key] : ['provider', provided]) as InvestigramId });
      }
    }

    // Index the immutable submission pool once; native-family batches can contain
    // many findings from the same production and must not rescan its evidence per item.
    const stagedById = new Map([...pool.values()].map(staged => [staged.id, staged]));
    const suppliedByHandle = new Map([...handles].map(handle => [handle, new Set(handle.evidence)]));
    const providerKeys = new Set<string>();

    // Resolve known identities before allocating new Session identities.
    const localEntities = new Map<string, EntityId>(), created = new Map<EntityId, Entity>(), natives = new Map<string, EntityId>();
    for (const staged of pool.values()) for (const entry of optional(staged.raw.entities, 'entity')) {
      if (staged.handle.domain !== 'architecture') deny('Only Architecture-domain producers may introduce Entities. Use an established Entity reference.');
      const raw = record(entry, ['key', 'entityKind', 'modality', 'native'], 'entity');
      const key = text(raw.key, 'entity key'), entityKind = text(raw.entityKind, 'entity kind'), modality = raw.modality ?? 'implemented';
      if (localEntities.has(key)) fail(`Duplicate entity key: ${key}.`);
      if (modality !== 'implemented' && modality !== 'hypothetical' && modality !== 'intended') fail('Invalid architectural modality.');
      let native: NativeIdentity | null = null, id: EntityId;
      if (raw.native !== undefined && raw.native !== null) {
        const value = record(raw.native, ['provider', 'rule', 'scope', 'key'], 'native identity');
        native = { provider: text(value.provider, 'provider'), rule: text(value.rule, 'identity rule'), scope: text(value.scope, 'identity scope'), key: text(value.key, 'native key') };
        if (!this.#nativeAuthorities.has(staged.handle) || !this.#authorizesNativeIdentity(this.#nativeAuthorities.get(staged.handle), native)) {
          deny('Provider-native identity requires host-established authority for its namespace; reuse a common Entity ID instead.');
        }
        const nativeKey = canonical(native), known = this.#natives.get(nativeKey) ?? natives.get(nativeKey);
        if (known) {
          const existing = this.#entities.get(known) ?? created.get(known)!;
          if (existing.entityKind !== entityKind || existing.modality !== modality) fail('A native identity cannot be reidentified with a different kind or modality.');
          localEntities.set(key, known);
          continue;
        }
        // The common identity is mapped from provider, rule, scope and key together; the same native key in another scope is another Entity.
        id = recordId(session, 'entity', ['native', native.provider, native.rule, native.scope, native.key]) as EntityId;
        natives.set(nativeKey, id);
      } else id = recordId(session, 'entity', ['introduced', identityReference(session, staged.id), key]) as EntityId;
      created.set(id, { kind: 'entity', id, session, entityKind, modality: modality as Entity['modality'], native, introducedBy: staged.id, position });
      localEntities.set(key, id);
    }

    const localBooks = new Map<string, BookObjectId>(), createdBooks = new Map<BookObjectId, BookObject>(), createdBookProducers = new Map<BookObjectId, ProductionId>();
    const basis: InquiryBasis = {
      bookObject: id => createdBooks.get(id) ?? this.bookObject(id), entity: id => this.entity(id), item: address => this.item(address),
      association: address => this.association(address), investigram: id => this.investigram(id), memberAssociations: address => this.memberAssociations(address),
    };
    const bookRef = (value: unknown): BookObject => {
      if (typeof value === 'string') return this.#bookObjects.get(value as BookObjectId) ?? fail('Unknown book-object reference');
      const key = text(record(value, ['local'], 'book reference').local, 'local book key');
      return basis.bookObject(localBooks.get(key) ?? fail('Unknown local book-object reference'));
    };
    const newDestination = (handle: ProductionHandle, object: BookObject) => {
      const invocation = handle.invocation ? this.invocation(handle.invocation) : null;
      const names = invocation && this.investigation(invocation.request.operation)?.destinations;
      if (object.kind === 'page-node' && !this.#bookObjects.has(object.id) && names
        && !names.includes(question(object.result).request.operation)) deny('New destination is outside the supplied repertoire');
    };
    const bookEntries = [...pool.values()].flatMap(staged => optional(staged.raw.bookObjects, 'book object').map(entry => ({ staged, raw: record(entry, ['key', 'kind', 'result', 'endpoints'], 'book object') })));

    for (const { staged, raw } of bookEntries) {
      const key = text(raw.key, 'book object key');
      identities.book(key, raw, () => {
        const invocation = staged.handle.invocation ? this.invocation(staged.handle.invocation) : null;
        if (invocation?.domain !== 'book') deny('Submission-borne book objects require a book-domain production');
        const authority = invocation ? this.investigation(invocation.request.operation)?.authority : undefined;
        const operation = invocation?.request.operation;
        if (this.maintained && (operation !== 'organizing-focus' || raw.kind !== 'book-tag')) {
          deny('Only a focus can establish its own tags during assessment');
        }
        const focusedCreation = operation === 'organizing-focus' && (raw.kind === 'book-tag' || raw.kind === 'book-relationship')
          || operation === 'node-characterization' && raw.kind === 'book-relationship';
        if (authority !== 'book-organizer' && !focusedCreation) deny('Only a book organizing investigation may create submitted book objects');
        let object: BookObject;
        if (raw.kind === 'book-tag') object = { kind: 'book-tag', id: recordId(session, 'book-tag', [identityReference(session, staged.id), key]) as BookTagId, position };
        else if (raw.kind === 'page-node' || raw.kind === 'account-node') {
          const result = resultRef(raw.result);
          const inquiry = question(result), contract = this.investigation(inquiry.request.operation);
          if (!contract || (raw.kind === 'page-node' ? inquiry.audience !== 'human-facing' : contract.authority !== 'book-account' || !canPlaceAccount(contract.id) || inquiry.audience !== 'agent-facing')) fail('Node kind is incompatible with its supported inquiry');
          const id = this.#nodes.get(result) ?? recordId(session, 'book-node', [identityReference(session, result)]) as BookNodeId;
          object = this.#bookObjects.get(id) ?? createdBooks.get(id) ?? { kind: raw.kind, id, result, position };
          newDestination(staged.handle, object);
        } else if (raw.kind === 'book-relationship') {
          const endpoints = list(raw.endpoints, 'relationship endpoint').map(bookRef);
          if (endpoints.length !== 2 || endpoints.some(node => !['page-node', 'account-node'].includes(node.kind)) || endpoints[0]!.id === endpoints[1]!.id) fail('A relationship requires two distinct nodes');
          if (operation === 'node-characterization' && !endpoints.some(node => isSubjectNode(invocation!.request, node))) deny('Characterization relationships must involve the subject node');
          object = { kind: 'book-relationship', id: recordId(session, 'book-relationship', [identityReference(session, staged.id), key]) as BookRelationshipId,
            endpoints: endpoints.map(node => node.id) as [BookNodeId, BookNodeId], position };
        } else return fail('Invalid book object kind');
        localBooks.set(key, object.id); if (!this.#bookObjects.has(object.id) && !createdBooks.has(object.id)) { createdBooks.set(object.id, object); createdBookProducers.set(object.id, staged.handle.id); }
      });
    }
    identities.resolve();
    for (const [production, proposals] of proposedAdvice) {
      for (const advice of proposals) {
        bundled.push(this.#journal.prepare(production, advice as Advice, 'publication', bundled.length, reference => {
          const tag = bookRef(reference);
          if (production.domain !== 'book' || tag.kind !== 'book-tag'
            || createdBooks.has(tag.id) && createdBookProducers.get(tag.id) !== production.id) {
            return deny('Expected a retained Book tag or a tag published by this investigator');
          }
          return tag.id;
        }));
      }
    }

    const entityRef = (value: unknown): EntityId => {
      if (typeof value === 'string') return this.#entities.has(value as EntityId) ? value as EntityId : fail('Unknown Entity reference.');
      return localEntities.get(text(record(value, ['local'], 'entity reference').local, 'local entity key')) ?? fail('Unknown local Entity key.');
    };
    const referents = (value: unknown, domain: InvestigationDomain, implicit: readonly EntityId[] = []) => {
      const refs = optional(value, 'referent').map(raw => {
        if (!raw || typeof raw !== 'object' || !('kind' in raw)) return entityRef(raw);
        if (raw.kind === 'book-object' && 'object' in raw && typeof raw.object !== 'string') {
          if (domain !== 'book') return deny('Restricted referent');
          return { kind: 'book-object' as const, object: bookRef(record(raw, ['kind', 'object'], 'referent').object).id };
        }
        return retainedReferent(this, raw, domain);
      });
      return [...new Map([...refs, ...implicit].map(ref => [canonical(ref), ref])).values()];
    };
    const investigramRef = (value: unknown): { readonly id: InvestigramId; readonly staged: Staged | null } => {
      if (typeof value === 'string') return this.#investigrams.has(value as InvestigramId) ? { id: value as InvestigramId, staged: null } : fail('Unknown investigram reference.');
      const staged = pool.get(text(record(value, ['local'], 'investigram reference').local, 'local investigram key')) ?? fail('Unknown local investigram key.');
      return { id: staged.id, staged };
    };
    const itemRef = (value: unknown): ItemAddress => {
      const raw = record(value, ['investigram', 'item'], 'content reference'), owner = investigramRef(raw.investigram), item = text(raw.item, 'item key');
      if (owner.staged ? !owner.staged.items.has(item) : !this.#items.has(itemKey({ investigram: owner.id, item }))) fail('Unknown content item reference.');
      return { investigram: owner.id, item };
    };
    /** Resolves a declaration reference to an entry; `earlier` additionally requires a use that predates this acceptance. */
    const associationRef = (value: unknown, earlier: boolean): AssociationAddress => {
      const raw = record(value, ['investigram', 'declaration'], 'declaration reference'), owner = investigramRef(raw.investigram), declaration = text(raw.declaration, 'declaration key');
      if (owner.staged && earlier) fail('A displaced entry must predate this acceptance.');
      const operation = owner.staged ? owner.staged.declarations.get(declaration)?.operation : this.#declarations.get(addressKey({ investigram: owner.id, declaration }))?.declaration.operation;
      if (operation !== 'add' && operation !== 'supersede') fail('Expected a reference to an entry.');
      return { investigram: owner.id, declaration };
    };
    const member = (value: unknown): Member => {
      const raw = record(value, ['kind', 'item', 'association'], 'member');
      return raw.kind === 'item' ? { kind: 'item', item: itemRef(raw.item) }
        : raw.kind === 'association' ? { kind: 'association', association: associationRef(raw.association, false) } : fail('Invalid member kind.');
    };
    const subject = (value: unknown): SubjectRef => {
      const raw = record(value, ['kind', 'object', 'entity', 'investigram', 'item', 'component', 'association', 'scope', 'interpretation'], 'subject');
      if (raw.interpretation !== undefined && raw.kind !== 'designation') fail('Only a designation can select an interpretation');
      switch (raw.kind) {
        case 'book-object': return { kind: 'book-object', object: bookRef(raw.object).id };
        case 'entity': return { kind: 'entity', entity: entityRef(raw.entity) };
        case 'investigram': return { kind: 'investigram', investigram: investigramRef(raw.investigram).id };
        case 'content': return { kind: 'content', item: itemRef(raw.item), component: raw.component === undefined || raw.component === null ? null : text(raw.component, 'component key') };
        case 'designation': return { kind: 'designation', association: associationRef(raw.association, false),
          ...(raw.interpretation === undefined ? {} : { interpretation: text(raw.interpretation, 'interpretation') }) };
        case 'scope': return { kind: 'scope', scope: text(raw.scope, 'scope') };
        default: return fail('Invalid subject kind.');
      }
    };

    const classify = (handle: ProductionHandle, value: unknown): { domain: InvestigationDomain; acceptanceContract: string | null } => {
      const invocation = handle.invocation ? this.invocation(handle.invocation) : null;
      const domain = invocation?.domain ?? 'architecture';
      if (value === undefined) return { domain, acceptanceContract: null };
      const name = text(value, 'acceptance contract'), contract = this.investigation(name);
      const producerContract = invocation ? this.investigation(invocation.request.operation) : undefined;
      if (!contract || contract.domain !== domain || !(invocation?.request.operation === name || producerContract?.outputs?.includes(name))) deny(`Output contract is not permitted for this producing investigation. acceptanceContract names an investigation, not a result-contract ID or a handle. Omit it for the producer's own domain, or use one of: ${[invocation?.request.operation, ...(producerContract?.outputs ?? [])].filter(Boolean).join(', ')}.`);
      return { domain, acceptanceContract: name };
    };
    const attributes = new AttributePool((entity, key) => this.#attributes.get(entity)?.get(key));
    if (this.maintained) for (const [id, object] of createdBooks) {
      const production = createdBookProducers.get(id)!;
      const handle = [...handles].find(value => value.id === production)!;
      const maintainer = this.invocation(handle.invocation!).result;
      const local = [...localBooks].find(([, value]) => value === id)![0];
      for (const definition of predefined(id, position, production, 'book', bookSchema(object), this.#contributionMethod)) {
        attributes.establish({ ...definition, maintainer }, local + '/' + definition.key);
      }
    }
    const methodContracts = new Map<string, InvestigationContract>();
    for (const entity of created.values()) {
      const production = stagedById.get(entity.introducedBy)!.handle.id;
      for (const definition of predefined(entity.id, position, production, 'architecture', this.#methods?.schema(entity) ?? [], this.#contributionMethod)) {
        if (!this.maintained) { attributes.establish(definition); continue; }
        const operation = methodOperation(entity.entityKind, definition.key);
        const request: InvocationRequest = { operation, subjects: [{ role: null, subject: { kind: 'entity', entity: entity.id } }],
          parameters: {}, context: [], resultContract: null };
        const key = canonical(request);
        let origin = stagedInputs.get(key);
        if (!origin) {
          const pending = this.#makeInvocation(this.capture(request), 'architecture', this.#invocations.size + stagedQuestions.length, false);
          origin = pending.invocation;
          methodContracts.set(operation, methodContract(operation));
          stagedQuestions.push({ ...pending, producer: production, key });
          stagedInputs.set(key, origin);
          pendingById.set(origin.result, origin);
        }
        attributes.establish({ ...definition, maintainer: origin.result });
      }
    }
    for (const staged of pool.values()) for (const [local, raw] of keyed(staged.raw.attributes, 'attribute')) {
      record(raw, ['key', 'entity', 'type', 'label', 'meaning', 'itemType', 'acceptanceContract'], 'attribute');
      const definition = dynamic(session, staged.id, staged.handle.id, position, entityRef(raw.entity), local, raw, classify(staged.handle, raw.acceptanceContract));
      if (definition.data.kind === 'item') {
        const contract = this.catalog.get(definition.data.type) ?? fail('Unknown attribute item type');
        if (definition.domain === 'architecture' && contract.domain === 'book') deny('Architecture definitions cannot require Book data');
      }
      if (this.maintained) {
        const inquiry = staged.handle.invocation ? this.invocation(staged.handle.invocation) : null;
        if (!inquiry || !this.investigation(inquiry.request.operation)?.maintenance?.dynamic) {
          throw new UnauthorizedContribution('Dynamic attributes require an authorized maintaining inquiry');
        }
        attributes.establish({ ...definition, maintainer: inquiry.result }, local);
      } else attributes.establish(definition, local);
    }
    const withheld = new Map<string, string>();
    const contentReferences = new Map<string, ItemAddress[]>();
    const dependencyTargets: { address: AssociationAddress; target: AssociationTarget }[] = [];
    const associationDomains: { domain: InvestigationDomain; address: AssociationAddress }[] = [];
    const built: Investigram[] = [], stagedDeclarations = new Map<string, Declaration>(), stagedComponents = new Map<string, readonly string[]>();
    const componentChecks: { item: ItemAddress; component: string }[] = [], designationChecks: Extract<SubjectRef, { kind: 'designation' }>[] = [];
    for (const staged of pool.values()) {
      const { handle, raw } = staged, producer = handle.producer, supplied = suppliedByHandle.get(handle)!;
      const invocation = handle.invocation ? this.invocation(handle.invocation) : null;
      const domain = invocation?.domain ?? 'architecture';
      const acceptance = (value: unknown) => classify(handle, value);
      const evidence = (value: unknown): RecordId[] => optional(value, 'evidence').map(entry => {
        if (this.maintained && typeof entry === 'number') {
          throw new InvalidContribution('A delivery index cannot be cited. Use acquired program record handles in evidence or exact acquired item addresses in support.');
        }
        const id = text(entry, 'evidence reference') as RecordId;
        // Evidence must identify program material actually supplied to this production; a bare reference is not delivery.
        if (!supplied.has(id) || !this.#resolvesRecord(id)) fail('Evidence must identify program material supplied to this production in this Session.');
        return id;
      });
      const qualification = (value: unknown): Qualification | null => {
        if (value === undefined || value === null) return null;
        const item = record(value, ['status', 'scope', 'guarantee', 'limitations', 'contexts'], 'qualification');
        const limitations = optional(item.limitations, 'limitation').map(entry => text(entry, 'limitation'));
        const guarantee = item.guarantee === undefined || item.guarantee === null ? null : text(item.guarantee, 'guarantee');
        const scope = item.scope === undefined || item.scope === null ? null : text(item.scope, 'scope');
        const contexts = optional(item.contexts, 'context').map(entry => {
          const id = text(entry, 'context reference') as RecordId;
          if (!this.#resolvesRecord(id)) fail('Unknown qualification context reference.');
          // A qualification's own context belongs to its producing method; another method's context is cited as evidence instead.
          return producer.mechanism === 'agentic' || this.#qualifiesContext(id, producer) ? id : deny('A qualification context must be a Claim context of the producing method.');
        });
        let status: EpistemicStatus;
        if (producer.mechanism === 'agentic') {
          // An agent can caveat its claims; it cannot raise their epistemic status or assert a guarantee.
          if (item.status !== undefined && item.status !== 'interpretation' || guarantee !== null) deny('Agentic qualification cannot claim a stronger epistemic status or guarantee.');
          // `contexts` holds the claim's own provider Claim context. Provider Claim contexts qualify mechanically derived
          // findings, so one cannot be an interpretation's own context. Source context is cited as supplied evidence, or
          // stays with the referenced content, without transferring its guarantee.
          if (contexts.length) deny('An agentic qualification cannot adopt a provider Claim context as its own; cite it as supplied evidence or reference the qualified content.');
          if (!limitations.length) fail('Agentic qualification requires stated limitations.');
          status = 'interpretation';
        } else {
          if (!statuses.includes(item.status as EpistemicStatus)) fail('Mechanical qualification requires an explicit epistemic status.');
          if (!limitations.length && guarantee === null && !contexts.length) fail('Qualification requires a guarantee, limitation or method context.');
          status = item.status as EpistemicStatus;
        }
        return { status, method: producer.method, scope, guarantee, limitations, contexts };
      };
      const own = qualification(raw.qualification);
      if (!own && optional(raw.entities, 'entity').some(entry => !(entry as { native?: unknown }).native)) {
        fail('An interpreted Entity requires attributable qualification on its introducing investigram.');
      }
      const qualified = (value: unknown, what: string): Qualification | null => {
        const result = qualification(value);
        if (!result && !own) fail(`${what} requires attributable qualification.`);
        return result;
      };
      const grounds = (value: unknown, required: boolean): Grounds | null => {
        if (value === undefined || value === null) return required ? fail('Supersession and withdrawal require attributable qualified grounds.') : null;
        const item = record(value, ['text', 'evidence', 'support'], 'grounds');
        return { text: text(item.text, 'grounds'), evidence: evidence(item.evidence), support: optional(item.support, 'support').map(itemRef) };
      };
      const displaced = (value: unknown): AssociationAddress[] => {
        const result = distinct(list(value, 'displaced entry').map(entry => associationRef(entry, true)), addressKey, 'displaced entry');
        return result.length ? result : fail('A displacement must identify at least one exact earlier entry.');
      };
      const target = (value: unknown): AssociationTarget => {
        const item = record(value, ['kind', 'object', 'entity', 'role', 'result', 'attribute'], 'entry target');
        if (item.kind === 'book-object') {
          const object = bookRef(item.object);
          record(value, ['kind', 'object', 'role'], 'book target');
          if (typeof item.role !== 'string' || !(object.kind === 'book' && this.maintained && item.role.startsWith('brief-'))
            && !['description', 'tag-assignment', 'relationship', 'label'].includes(String(item.role))) fail('Invalid book information role');
          return { kind: 'book-object', object: object.id, role: item.role as BookRole };
        }
        if (item.kind === 'result') {
          if (item.role !== undefined || item.entity !== undefined) fail('A result designation targets a Query result, never an Entity role.');
          record(value, ['kind', 'result'], 'result target');
          return { kind: 'result', result: resultRef(item.result) };
        }
        if (item.kind !== 'entity') return fail('Invalid entry target kind.');
        record(value, ['kind', 'entity', 'attribute'], 'attribute target');
        const entity = entityRef(item.entity);
        return attributeTarget(entity, attributes.resolve(entity, item.attribute));
      };

      const items: ContentItem[] = [...staged.items].map(([key, value]) => {
        const item = record(value, ['key', 'type', 'body', 'referents', 'evidence', 'support', 'qualification', 'acceptanceContract'], 'content item');
        const type = text(item.type, 'content type'), contract = this.catalog.get(type) ?? fail(`Unsupported content type: ${type}.`);
        const classification = acceptance(item.acceptanceContract);
        if (contract.domain && contract.domain !== classification.domain) deny('Content type is incompatible with its acceptance domain');
        const address = itemKey({ investigram: staged.id, item: key }), references: ItemAddress[] = [];
        const associationDependencies: AssociationDependency[] = [];
        const association = (value: unknown) => {
          const ref = associationRef(value, false);
          if (stagedById.has(ref.investigram)) withheld.set(address, 'Requires an unapplied declaration');
          associationDomains.push({ domain: classification.domain, address: ref });
          return ref;
        };
        const accepted = contract.accept(item.body, {
          entity: value => {
            const id = entityRef(value);
            if (created.has(id)) withheld.set(address, 'Requires a withheld Entity');
            return id;
          },
          item: value => { const ref = itemRef(value); references.push(ref); return ref; },
          bookObject: value => {
            const object = bookRef(value);
            if (classification.domain === 'architecture') deny('Architecture content cannot reference book objects');
            if (createdBooks.has(object.id)) withheld.set(address, 'Requires a withheld book object');
            return object;
          },
          association,
          dependency: (value, target, meaning, component) => {
            const ref = association(value);
            associationDependencies.push({ association: ref, ...(component === undefined ? {} : { component: text(component, 'dependency component') }), meaning: text(meaning, 'dependency meaning') });
            dependencyTargets.push({ address: ref, target });
            return ref;
          },
          result: value => {
            const id = resultRef(value);
            if (classification.domain === 'architecture' && question(id).domain === 'book') deny('Architecture content cannot reference book inquiries');
            if (pendingById.has(id)) withheld.set(address, 'Requires a withheld inquiry');
            return id;
          },
        });
        for (const dependency of associationDependencies) if (dependency.component && !accepted.components.includes(dependency.component)) {
          fail('A dependency component must be declared by the content type');
        }
        if (references.length) contentReferences.set(address, references);
        stagedComponents.set(itemKey({ investigram: staged.id, item: key }), accepted.components);
        return { key, ...classification, type, body: accepted.body,
          referents: referents(item.referents, classification.domain, accepted.entities),
          evidence: evidence(item.evidence), support: optional(item.support, 'support').map(itemRef), dependencies: [...accepted.content], associationDependencies,
          components: [...accepted.components], qualification: qualified(item.qualification, 'A content item') };
      });
      const declarations: Declaration[] = [...staged.declarations].map(([key, value]) => {
        if (value.operation === 'withdraw') {
          const item = record(value, ['key', 'operation', 'displaces', 'grounds', 'qualification', 'acceptanceContract'], 'withdrawal');
          return { key, ...acceptance(item.acceptanceContract), operation: 'withdraw', displaces: displaced(item.displaces), grounds: grounds(item.grounds, true)!, qualification: qualified(item.qualification, 'A declaration') };
        }
        if (value.operation !== 'add' && value.operation !== 'supersede') return fail('Invalid declaration operation.');
        const item = record(value, ['key', 'operation', 'target', 'members', 'interpretations', 'displaces', 'grounds', 'qualification', 'acceptanceContract'], 'declaration');
        const use = target(item.target), members = distinct(list(item.members, 'member').map(member), memberKey, 'member');
        if (!members.length) fail('An entry must select at least one exact member.');
        if (use.kind !== 'result' && members.some(entry => entry.kind === 'association')) fail('Only a result designation can select declaration members.');
        const readings = item.interpretations === undefined ? {} : {
          interpretations: answerInterpretations(item.interpretations, use, members, member),
        };
        if (value.operation === 'add') {
          if (item.displaces !== undefined) fail('An addition displaces nothing; use supersession or withdrawal.');
          return { key, ...acceptance(item.acceptanceContract), operation: 'add', target: use, members, ...readings, grounds: grounds(item.grounds, false), qualification: qualified(item.qualification, 'A declaration') };
        }
        const displaces = displaced(item.displaces);
        return { key, ...acceptance(item.acceptanceContract), operation: 'supersede', target: use, members, ...readings, displaces, grounds: grounds(item.grounds, true)!, qualification: qualified(item.qualification, 'A declaration') };
      });
      const options: FollowUpOption[] = [...keyed(raw.options, 'follow-up option')].map(([key, value]) => {
        const item = record(value, ['key', 'meaning', 'request', 'references', 'qualification'], 'follow-up option');
        const request = record(item.request, ['operation', 'subjects', 'parameters', 'context', 'inputs', 'resultContract'], 'option request');
        const parameters = request.parameters === undefined ? {} : record(request.parameters, Object.keys(request.parameters as object ?? {}), 'option parameters');
        return { key, domain, meaning: text(item.meaning, 'option meaning'), references: optional(item.references, 'reference').map(member),
          request: { operation: text(request.operation, 'option operation'),
            ...(request.inputs === undefined ? {} : { inputs: assessmentInputs(this, request.inputs, domain) }),
            subjects: list(request.subjects, 'option subject').map(entry => {
              const role = record(entry, ['role', 'subject'], 'option subject');
              return { role: role.role === undefined || role.role === null ? null : text(role.role, 'subject role'), subject: subject(role.subject) };
            }),
            parameters: structuredClone(parameters), context: optional(request.context, 'option context').map(subject),
            resultContract: request.resultContract === undefined || request.resultContract === null ? null : text(request.resultContract, 'result contract') },
          qualification: qualified(item.qualification, 'A follow-up option') };
      });
      const illustrations: Illustration[] = [...keyed(raw.illustrations, 'illustration')].map(([key, value]) => {
        const item = record(value, ['key', 'diagramType', 'inputs', 'evidence', 'qualification'], 'illustration');
        const inputs = distinct(list(item.inputs, 'illustration input').map(itemRef), itemKey, 'illustration input');
        if (!inputs.length) fail('An illustration names its exact primary content inputs.');
        return { key, domain, diagramType: text(item.diagramType, 'diagram type'), inputs, evidence: evidence(item.evidence), qualification: qualified(item.qualification, 'An illustration') };
      });
      if (!optional(raw.entities, 'entity').length && !optional(raw.attributes, 'attribute').length && !items.length && !declarations.length && !options.length && !illustrations.length) fail('An investigram must contribute content, declarations or qualified metadata.');
      const providerKey = raw.providerKey === undefined || raw.providerKey === null ? null : text(raw.providerKey, 'provider key');
      if (providerKey !== null) {
        if (this.#providerKeys.has(providerKey) || providerKeys.has(providerKey)) fail('This provider contribution is already established; equivalent recomputation reuses it.');
        providerKeys.add(providerKey);
      }
      for (const declaration of declarations) stagedDeclarations.set(addressKey({ investigram: staged.id, declaration: declaration.key }), declaration);
      for (const option of options) for (const entry of [...option.request.subjects.map(item => item.subject), ...option.request.context]) {
        if (entry.kind === 'content' && entry.component !== null) componentChecks.push({ item: entry.item, component: entry.component });
        if (entry.kind === 'designation') designationChecks.push(entry);
      }
      built.push({ kind: 'investigram', domain, id: staged.id, session, method: this.#contributionMethod, production: handle.id, key: staged.key, providerKey,
        position, ordinal: staged.ordinal, qualification: own, referents: referents(raw.referents, domain),
        items, declarations, options, illustrations });
    }

    if (this.maintained) for (const handle of handles) {
      if (!handle.invocation) continue;
      const origin = this.invocation(handle.invocation);
      if (origin.request.operation !== 'organizing-focus') continue;
      const brief = this.responsibilities(origin.result).find(value => value.key.startsWith('brief-'));
      if (!brief) return deny('A focus must be registered by an organizing brief');
      const selected = this.assessment(origin.result)?.values.find(value => value.target.attribute === brief.key)?.entries[0];
      let current = selected;
      for (const owner of built) if (owner.production === handle.id) for (const declaration of owner.declarations) {
        if (declaration.operation !== 'add' && selected && declaration.displaces.some(address => addressKey(address) === addressKey(selected))
          && current === selected) current = undefined;
        if (declaration.operation !== 'withdraw' && declaration.target.kind === 'book-object' && declaration.target.role === brief.key) {
          current = { investigram: owner.id, declaration: declaration.key };
        }
      }
      // The host supplies the current brief link. It is a local dependency,
      // never independent evidence for the focus's rationale.
      if (!current) fail('A focus requires a standing brief');
      let linked = false;
      for (const [index, owner] of built.entries()) if (owner.production === handle.id) {
        const declarations = owner.declarations.map(change => {
          if (change.operation === 'withdraw' || change.target.kind !== 'result' || change.target.result !== origin.result) return change;
          linked = true;
          const link = { kind: 'association' as const, association: current! };
          const withBrief = (members: readonly Member[]) => members.some(value => memberKey(value) === memberKey(link))
            ? members : [...members, link];
          const next = { ...change, members: withBrief(change.members),
            ...(change.interpretations ? { interpretations: change.interpretations.map(reading =>
              ({ ...reading, members: withBrief(reading.members) })) } : {}) };
          stagedDeclarations.set(addressKey({ investigram: owner.id, declaration: change.key }), next);
          return next;
        });
        built[index] = { ...owner, declarations };
      }
      if (current !== selected && !linked) fail('Revise the focus answer with its changed brief');
    }

    // Checks over the whole assembled pool.
    const declared = (address: DeclarationAddress): Declaration => stagedDeclarations.get(addressKey(address)) ?? this.declaration(address);
    const isDesignation = (address: AssociationAddress): boolean => {
      const declaration = declared(address);
      return declaration.operation !== 'withdraw' && declaration.target.kind === 'result';
    };
    for (const check of componentChecks) {
      const components = stagedComponents.get(itemKey(check.item)) ?? this.item(check.item).components;
      if (!components.includes(check.component)) fail('Unknown content component reference.');
    }
    for (const { association, interpretation } of designationChecks) {
      if (!isDesignation(association)) fail('Expected a result designation reference.');
      const entry = declared(association);
      if (interpretation !== undefined && (entry.operation === 'withdraw' || !entry.interpretations?.some(reading => reading.key === interpretation))) fail('Unknown interpretation.');
    }
    const visiting = new Set<string>(), finished = new Set<string>();
    const visit = (key: string): void => {
      if (finished.has(key)) return;
      if (visiting.has(key)) fail('Designated membership must be finite; circular membership is rejected.');
      visiting.add(key);
      const declaration = stagedDeclarations.get(key);
      if (declaration && declaration.operation !== 'withdraw') for (const entry of declaration.members) {
        if (entry.kind === 'association' && stagedDeclarations.has(addressKey(entry.association))) visit(addressKey(entry.association));
      }
      visiting.delete(key); finished.add(key);
    };
    [...stagedDeclarations.keys()].forEach(visit);
    const concluded = new Map<ProductionHandle, ProducerReport | null>();
    for (const [handle, value] of reports) {
      if (value === null) { concluded.set(handle, null); continue; }
      const raw = record(value, ['inability', 'answer'], 'producer report');
      const answer = distinct(optional(raw.answer, 'answer reference').map(entry => associationRef(entry, false)), addressKey, 'answer reference');
      if (answer.some(address => !isDesignation(address))) fail('A reported answer identifies exact result designations.');
      // An attempt answers its own invocation's question; a designation of another Query result is not its answer.
      const result = handle.invocation ? this.invocation(handle.invocation).result : null;
      if (result !== null && answer.some(address => { const declaration = declared(address); return declaration.operation !== 'withdraw' && declaration.target.kind === 'result' && declaration.target.result !== result; })) {
        fail('A reported answer must designate the Query result of this production\'s invocation.');
      }
      concluded.set(handle, { inability: raw.inability === undefined || raw.inability === null ? null : text(raw.inability, 'reported inability'),
        answer });
    }

    // Prepare everything that could still fail before changing retained state: owned immutable
    // copies, and identifying names resolved against the whole staged pool in any pool order.
    const retained = built.map(value => this.capture(value));
    const stagedItems = new Map(retained.flatMap(investigram => investigram.items.map(item => [itemKey({ investigram: investigram.id, item: item.key }), item] as const)));
    const compatible = (domain: InvestigationDomain, members: readonly Member[]): boolean => members.every(member => {
      if (member.kind === 'item') return domain === 'book' || (stagedItems.get(itemKey(member.item)) ?? this.item(member.item)).domain === 'architecture';
      const declaration = declared(member.association);
      return declaration.operation !== 'withdraw' && (domain === 'book' || declaration.domain === 'architecture') && compatible(domain, declaration.members);
    });
    const architecturalSupport = (references: readonly ItemAddress[]) => references.every(address => (stagedItems.get(itemKey(address)) ?? this.item(address)).domain === 'architecture');
    const selectedItems = (members: readonly Member[]): readonly ContentItem[] => {
      const items = new Map<string, ContentItem>(), seen = new Set<string>(), queue = [...members];
      for (let index = 0; index < queue.length; index++) {
        const member = queue[index]!;
        if (member.kind === 'item') items.set(itemKey(member.item), stagedItems.get(itemKey(member.item)) ?? this.item(member.item));
        else if (!seen.has(addressKey(member.association))) {
          seen.add(addressKey(member.association));
          const use = declared(member.association);
          if (use.operation !== 'withdraw') queue.push(...use.members);
        }
      }
      return [...items.values()];
    };
    const retainedById = new Map(retained.map(owner => [owner.id, owner]));
    const selectedDomain = (subject: SubjectRef): InvestigationDomain => {
      if (subject.kind === 'content') return (stagedItems.get(itemKey(subject.item)) ?? this.item(subject.item)).domain;
      if (subject.kind === 'designation') return declared(subject.association).domain;
      if (subject.kind === 'investigram') {
        const owner = retainedById.get(subject.investigram) ?? this.investigram(subject.investigram);
        return owner.domain === 'book' || [...owner.items, ...owner.declarations, ...owner.options, ...owner.illustrations].some(value => value.domain === 'book') ? 'book' : 'architecture';
      }
      return subject.kind === 'book-object' ? 'book' : 'architecture';
    };
    const problems: SubmissionProblem[] = [];
    for (const ref of associationDomains) if (ref.domain === 'architecture' && declared(ref.address).domain === 'book') deny('Architecture content cannot reference book-domain associations');
    for (const { address, target } of dependencyTargets) {
      const use = declared(address);
      if (use.operation === 'withdraw' || targetKey(use.target) !== targetKey(target)) fail('Association dependency must identify the required target and role');
    }
    const checkEntityEntry = (handle: ProductionHandle, owner: Investigram, entry: AssociationDeclaration, displacement: boolean) => {
      if (entry.target.kind !== 'entity') return;
      const { entity, attribute: key } = entry.target;
      const attribute = attributes.resolve(entity, key);
      if (attribute.domain !== entry.domain) deny('Entry must use the attribute Domain');
      const data = attribute.data;
      if (data.kind === 'item' && entry.members.length !== 1) fail('Entry must supply one item of the attribute data type');
      const policy = attribute.origin.kind === 'predefined' ? attribute.origin.policy : null;
      const grant = delegations.get(handle);
      // Legacy grants authorize a selection alone. Under maintenance only
      // the bound policy's assessment may reuse that selection.
      const revision = this.maintained ? grant && (() => grant.entries) : this.#methods?.revisions;
      const verifyFinding = policy !== null && !(displacement && this.maintained && this.#methods?.mayDisplace?.(handle, entry))
        && !permitsRevision(revision, handle, entry, displacement);
      // A maintained provider may publish a new finding as a successor. Every
      // displaced use still needs its own exact grant, checked independently.
      if (verifyFinding && (displacement || (!this.maintained && entry.operation !== 'add')
        || handle.producer.method !== policy || !this.#methods?.owns(handle, stagedById.get(owner.id)!.raw))) {
        deny('Method attribute requires designated production authority');
      }
      for (const member of entry.members) {
        const selected = member.kind === 'item' ? member.item : fail('Expected an item');
        const item = stagedItems.get(itemKey(selected)) ?? this.item(selected);
        if (data.kind !== 'answer' && data.type && item.type !== data.type) fail('Entry must supply the attribute data type');
        if (!verifyFinding) continue;
        const source = stagedById.get(selected.investigram);
        const finding = source ? retained[source.ordinal]! : this.investigram(selected.investigram);
        if (source && !this.#methods?.owns(source.handle, source.raw)) deny('Expected a designated method finding');
        const finder = source ? source.handle.producer : this.production(finding.production).producer;
        this.#methods!.validate({ attribute, entry, owner, entity: created.get(entity) ?? this.entity(entity), item, finding, finder });
      }
    };
    const standing = this.maintained ? new StandingChanges(target => {
      if (target.kind === 'entity') return attributes.resolve(target.entity, target.attribute);
      if (target.kind === 'book-object') return attributes.events.get(target.object)?.get(target.role) ?? this.attribute(target.object, target.role);
      return pendingById.has(target.result) ? this.#answers(question(target.result), position, null) : this.attribute(target.result, 'answers');
    }, address => this.association(address).declaration.target,
    address => this.displacements(address).map(({ change }) => this.declaration(change).operation === 'supersede' ? change : null),
    target => (this.#byTarget.get(targetKey(target)) ?? []).filter(entry => !this.#displacements.has(addressKey(entry.address))).map(entry => entry.address)) : null;
    const answered = new Set<QueryResultId>();
    for (const owner of retained) {
      for (const item of owner.items) if (item.domain === 'architecture' && !architecturalSupport([...item.support, ...item.dependencies, ...(contentReferences.get(itemKey({ investigram: owner.id, item: item.key })) ?? [])])) deny('Architecture content cannot depend on book-domain content');
      const production = stagedById.get(owner.id)!.handle;
      const inquiry = production.invocation ? this.invocation(production.invocation) : null;
      for (const item of owner.items) if (item.type === 'book-description') {
        const { reading } = item.body as { reading?: DescribedReading };
        if (reading && stagedById.has(reading.entry.investigram)) fail('Examine a retained interpretation before describing it.');
        if (reading) checkDescribedReading(reading, production.deliveries, address => this.association(address).declaration);
      }
      const ownAnswersOnly = inquiry && this.investigation(inquiry.request.operation)?.answerDesignationScope === 'own-inquiry';
      for (const item of owner.items) if (item.type === 'page-situation' && inquiry?.request.operation === 'page-situation') {
        const value = item.body as import('./book-organizing.js').PageSituation;
        for (const choice of value.destinations) {
          const origin = inquiry.request.subjects[0]?.subject;
          if (origin?.kind === 'book-object' && origin.object === choice.page) deny('Page situation cannot recommend the requesting page as a destination');
        }
      }
      for (const declaration of owner.declarations) {
        standing?.check(declaration, inquiry?.result ?? delegations.get(production)?.inquiry ?? null);
        if (this.maintained && inquiry?.request.operation === 'node-characterization') {
          const recipients = placementRecipients(this, declaration, address => stagedItems.get(itemKey(address)) ?? this.item(address));
          for (const recipient of recipients) bundled.push(this.#journal.placement(production, recipient,
            { investigram: owner.id, declaration: declaration.key }, bundled.length));
        }
        if (declaration.operation !== 'add' && declaration.displaces.some(address => this.association(address).declaration.domain !== declaration.domain)) deny('Displacement must be accepted under the domain of every displaced use');
        if (declaration.operation !== 'withdraw') checkEntityEntry(production, owner, declaration, false);
        if (declaration.operation !== 'add') for (const address of declaration.displaces) {
          const old = this.association(address);
          checkEntityEntry(production, old.owner, old.declaration, true);
          if (declaration.operation === 'withdraw') continue;
          const next = declaration.target, prior = old.declaration.target;
          if (targetKey(next) === targetKey(prior)) continue;
          if (next.kind === 'entity' && prior.kind === 'entity' && next.entity === prior.entity) {
            const a = attributes.resolve(next.entity, next.attribute), b = attributes.resolve(prior.entity, prior.attribute);
            if (compatibleAttributes(a, b) || this.#methods?.compatible?.(a, b)) continue;
          }
          fail('A supersession requires the same target and role or structurally compatible attributes.');
        }
        const targets = declaration.operation === 'withdraw' ? declaration.displaces.map(address => this.association(address).declaration.target) : [declaration.target];
        if (inquiry?.request.operation !== 'book-survey' && targets.some(target => target.kind === 'result'
          && question(target.result).request.operation === 'book-survey')) deny('Only book-survey productions may change survey-result designations');
        if (ownAnswersOnly && targets.some(target => target.kind === 'result' && target.result !== inquiry.result)) {
          deny('This producing investigation may only change answer designations of its own inquiry');
        }
        if (inquiry?.request.operation === 'page-situation') {
          const origin = inquiry.request.subjects[0]!.subject;
          if (origin.kind === 'book-object' && targets.some(target => target.kind === 'book-object' && target.object === origin.object && target.role === 'tag-assignment')) deny('Page situation cannot assign or revise tags on the requesting page');
        }
        if (inquiry && isFocusedInvestigation(inquiry.request.operation)) {
          for (const target of targets) if (target.kind === 'book-object' && !assessedObject(inquiry.request, basis.bookObject(target.object))) {
            deny('Book attribute is outside the focused investigation’s permitted objects');
          }
        }
        if (declaration.domain === 'architecture' && declaration.grounds && !architecturalSupport(declaration.grounds.support)) deny('Architectural declaration grounds cannot contain book-domain support');
        // An explicit account output is authority for that inquiry contract, not for
        // every result in the same domain. Withdrawals have their targets on the old uses.
        if (declaration.acceptanceContract !== null) {
          for (const target of targets) if (target.kind === 'result'
            && question(target.result).request.operation !== declaration.acceptanceContract) deny('Output contract does not match the designated inquiry');
        }
        if (declaration.operation === 'withdraw') {
          continue;
        }
        if (!compatible(declaration.domain, declaration.members)) deny('Architecture declarations cannot select book-domain content');
        const target = declaration.target;
        if (target.kind === 'result') {
          const targetInquiry = question(target.result), domain = targetInquiry.domain;
          if (declaration.domain !== domain || !compatible(domain, declaration.members)) deny('Answer designation is incompatible with the inquiry domain');
          for (const reading of declaration.interpretations ?? []) {
            if (reading.options.some(key => !owner.options.some(option => option.key === key))) fail('Unknown interpretation option.');
            const included = new Set(selectedItems(reading.members));
            for (const key of reading.illustrations) {
              const illustration = owner.illustrations.find(value => value.key === key) ?? fail('Unknown interpretation illustration.');
              if (illustration.inputs.some(address => !included.has(stagedItems.get(itemKey(address)) ?? this.item(address)))) {
                fail('Illustration input is outside the selected interpretation.');
              }
            }
          }
          const id = targetInquiry.request.resultContract;
          if (id !== null) {
            const contract = this.#resultContract?.(id) ?? fail('Unknown result contract for answer designation: ' + id);
            if (contract.focusedAssessment) {
              const accounts = declaration.members.filter(member => member.kind === 'item');
              const eligibleUse = (member: Member) => {
                if (member.kind === 'item') return (stagedItems.get(itemKey(member.item)) ?? this.item(member.item)).type === targetInquiry.request.operation;
                const use = declared(member.association);
                return use.operation !== 'withdraw' && use.target.kind === 'book-object' && assessedObject(targetInquiry.request, basis.bookObject(use.target.object));
              };
              if (accounts.length !== 1 || !declaration.members.every(eligibleUse)) problems.push({ kind: 'fulfillment', result: target.result,
                designation: { investigram: owner.id, declaration: declaration.key }, reason: 'Select one focused account item and only exact eligible map entries.' });
            }
            for (const unmet of designationRequirements(contract, declaration, declared,
              address => stagedItems.get(itemKey(address)) ?? this.item(address))) {
              problems.push({ kind: 'fulfillment', result: target.result, designation: { investigram: owner.id, declaration: declaration.key }, reason: unmet.reason });
            }
          }
          answered.add(target.result);
          if (targetInquiry.request.operation === 'page-situation') {
            const origin = targetInquiry.request.subjects[0]!.subject;
            for (const item of selectedItems(declaration.members)) if (item.type === 'page-situation'
              && origin.kind === 'book-object' && (item.body as import('./book-organizing.js').PageSituation).destinations.some(choice => choice.page === origin.object)) {
              deny('Page situation cannot recommend the requesting page as a destination');
            }
          }
        }
        if (target.kind !== 'book-object') continue;
        if (declaration.domain !== 'book') deny('Book attributes require a book-domain acceptance contract');
        const object = createdBooks.get(target.object) ?? this.bookObject(target.object);
        const items = declaration.members.map(member => member.kind === 'item' ? stagedItems.get(itemKey(member.item)) ?? this.item(member.item) : fail('Book attributes select content items'));
        if (object.kind === 'book') {
          if (items.length !== 1 || items[0]!.type !== 'prose') fail('A brief must select one framing of its concern');
        } else if (!bookSchema(object, this.maintained).some(attribute => attribute.key === target.role)) fail('Attribute is not defined for this book object');
        if (target.role === 'tag-assignment' && (!['page-node', 'account-node'].includes(object.kind) || items.length !== 1 || items[0]!.type !== 'book-tag-assignment')) fail('A node tag assignment is one independent tagged use');
        if (target.role === 'description' && (items.length !== 1 || items[0]!.type !== 'book-description')) fail('A book description requires a name and description');
        if (target.role === 'relationship') {
          if ((!this.maintained && object.kind !== 'book-relationship') || items.length !== 1 || items[0]!.type !== 'book-relationship-assertion') fail('An operative relationship requires one complete assertion');
          const body = items[0]!.body as { broader: BookNodeId; narrower: BookNodeId };
          if (this.maintained && body.broader !== object.id && body.narrower !== object.id) fail('A relationship must include its maintaining node');
          if (object.kind === 'book-relationship' && (!object.endpoints.includes(body.broader) || !object.endpoints.includes(body.narrower))) fail('An assertion must use the relationship object’s fixed endpoints');
        }
      }
      for (const option of owner.options) if (option.domain === 'architecture' && (!compatible(option.domain, option.references) || [...option.request.subjects.map(entry => entry.subject), ...option.request.context].some(subject => selectedDomain(subject) === 'book'))) deny('Architectural metadata cannot disclose book material');
      for (const illustration of owner.illustrations) if (illustration.domain === 'architecture' && !architecturalSupport(illustration.inputs)) deny('Architectural illustration cannot select book content');

    }
    for (const object of createdBooks.values()) if (object.kind === 'book-tag' && !retained.some(owner => owner.declarations.some(declaration => declaration.operation !== 'withdraw' && declaration.target.kind === 'book-object' && declaration.target.object === object.id && declaration.target.role === 'description'))) fail('A new tag requires a qualified name and description in the same submission');
    const names: IndexedName[] = [];
    for (const investigram of retained) for (const declaration of investigram.declarations) {
      if (declaration.operation === 'withdraw' || declaration.target.kind !== 'entity' || attributes.resolve(declaration.target.entity, declaration.target.attribute).label !== 'name') continue;
      for (const entry of declaration.members) {
        if (entry.kind !== 'item') continue;
        const item = stagedItems.get(itemKey(entry.item)) ?? this.item(entry.item);
        for (const name of this.catalog.get(item.type)?.identifying?.(item.body) ?? []) {
          if (name.origin === 'generated-handle') continue;
          names.push(this.capture({ entity: declaration.target.entity, attribute: declaration.target.attribute,
            association: { investigram: investigram.id, declaration: declaration.key }, item: entry.item, name }));
        }
      }
    }

    for (const inquiry of pendingById.values()) {
      if (this.investigation(inquiry.request.operation)?.firstAnswer === 'required' && !answered.has(inquiry.result)) {
        problems.push({ kind: 'coverage', result: inquiry.result, reason: 'Establishment requires a supplied first answer' });
      }
    }

    const invocations = [...handles].flatMap(handle => handle.invocation ? [this.invocation(handle.invocation)] : []);
    for (const handle of handles) {
      const inquiry = handle.invocation && this.invocation(handle.invocation);
      if (!inquiry) continue;
      if (!options.intermediate && this.investigation(inquiry.request.operation)?.maintenance?.answers === 'required'
        && !answered.has(inquiry.result) && !this.designations(inquiry.result).some(entry => standing?.preserves(entry.address))) {
        problems.push({ kind: 'coverage', result: inquiry.result, reason: 'This operation requires a standing answer designation' });
      }
      if (this.maintained) continue;
      if (inquiry.request.operation === 'book-survey' || inquiry.request.operation === 'page-situation') {
        const owners = retained.filter(owner => owner.production === handle.id);
        problems.push(...organizerCoverage(owners, inquiry, result => {
          const { operation, resultContract } = question(result).request;
          return isFocusedInvestigation(operation) && resultContract !== null && this.#resultContract?.(resultContract)?.focusedAssessment === true;
        }));
      }
      if (!isFocusedInvestigation(inquiry.request.operation)) continue;
      const owners = retained.filter(owner => owner.production === handle.id);
      const changedMap = [...createdBookProducers.values()].includes(handle.id) || owners.some(owner => owner.declarations.some(change =>
        change.operation === 'withdraw' ? change.displaces.some(address => this.association(address).declaration.target.kind === 'book-object') : change.target.kind === 'book-object'));
      if (changedMap && !owners.some(owner => owner.declarations.some(change => change.operation !== 'withdraw' && change.target.kind === 'result' && change.target.result === inquiry.result))) {
        problems.push({ kind: 'coverage', result: inquiry.result, reason: 'Publish focused map changes with the producing inquiry’s assessment in the same final submission.' });
      }
    }
    for (const gap of this.#coverage?.(retained, invocations) ?? []) problems.push({ ...gap, kind: 'coverage' });
    const prepared: Assessment[] = [];
    if (this.maintained) {
      const added = new Map<QueryResultId, Attribute[]>();
      for (const definitions of attributes.events.values()) for (const definition of definitions.values()) {
        const inquiry = definition.maintainer!;
        const values = added.get(inquiry) ?? [];
        values.push(definition);
        added.set(inquiry, values);
      }
      const checked = new Set<QueryResultId>();
      const prepare = (handle: ProductionHandle, result: QueryResultId, owners: readonly Investigram[], pass?: MethodPass) => {
        if (checked.has(result)) fail('One assessment per inquiry in a publication');
        checked.add(result);
        const pending = pendingById.get(result);
        const definitions = pending ? [this.#answers(pending, position, handle.id)] : this.responsibilities(result);
        const assessment = this.#assessments.prepare(handle, result, [...definitions, ...added.get(result) ?? []],
          attributes.locals, owners, assessments.get(handle), problems, (entries, replacements) => {
            if (!handle.invocation) {
              if (replacements !== undefined) deny('Method citations belong to the validated finding');
              return [];
            }
            const citation = (input: unknown) => {
              const address = itemRef(input);
              if (handle.domain === 'architecture' && !architecturalSupport([address])) deny('Architecture cannot cite Book content');
              return address;
            };
            return validateAssessmentEvidence(handle, result, entries, owners, replacements, citation, this.#resolvesRecord, declared,
              address => standing!.preserves(address) && !this.displacements(address).length, problems, withheld);
          }, pass);
        if (assessment) prepared.push(assessment);
      };
      const byProducer = new Map<ProductionId, Investigram[]>();
      for (const owner of retained) {
        const values = byProducer.get(owner.production) ?? [];
        values.push(owner);
        byProducer.set(owner.production, values);
      }
      for (const handle of handles) {
        const owners = byProducer.get(handle.id) ?? [];
        const result = handle.invocation ? this.invocation(handle.invocation).result : delegations.get(handle)?.inquiry;
        if (result) { prepare(handle, result, owners); continue; }
        const subjects = new Map<QueryResultId, Investigram[]>();
        const local = new Map<string, QueryResultId>();
        for (const owner of owners) for (const change of owner.declarations) {
          if (change.operation === 'withdraw' || change.target.kind !== 'entity' || owner.declarations.length !== 1) {
            return deny('Method batch requires one validated organizing use per owner');
          }
          const target = targetBinding(change.target);
          const subject = attributes.resolve(change.target.entity, target.attribute).maintainer!;
          const uses = subjects.get(subject) ?? [];
          uses.push(owner);
          subjects.set(subject, uses);
          local.set(owner.providerKey!, subject);
        }
        for (const pass of this.#methods?.passes?.(handle) ?? []) {
          const subject = 'owner' in pass.subject ? local.get(pass.subject.owner) : pass.subject.inquiry;
          if (!subject || !this.#resolvesRecord(pass.evaluation)) return deny('Unknown method assessment basis');
          prepare(handle, subject, subjects.get(subject) ?? [], pass);
          subjects.delete(subject);
        }
        if (subjects.size) return deny('Method use requires its subject assessment');
      }
    }
    // A partial provider contribution belongs to its execution. Resolve local references on
    // that basis before repair, so an eventual complete provider result can still be established.
    if (problems.length && providerKeys.size && !partialProviderOwners) return this.#accept(submissions, options, true);
    if (partialProviderOwners && !problems.length) throw new Error('Result contract changed while preparing partial retention');
    if (problems.length) {
      const boundaries = [...handles].map(handle => ({ handle, checkpoint: handle.checkpoint(),
        prior: this.#continuing.get(handle.id)?.submissions.length ?? 0, reported: concluded.get(handle) }));
      throw new SubmissionShortfall(this.capture(problems), (submission, failure) => {
        for (const { handle, prior } of boundaries) {
          this.#owns(handle);
          if ((this.#continuing.get(handle.id)?.submissions.length ?? 0) !== prior) fail('A later accepted submission supersedes this repair candidate');
        }
        const next = this.#position + 1;
        const closed = closedContent(retained, (owner, item) => {
          if (this.#investigrams.has(owner.id)) return 'Owner identity was already retained during repair';
          if ([...owner.referents, ...item.referents].some(id => typeof id === 'string' ? created.has(id)
            : id.kind === 'book-object' && createdBooks.has(id.object))) return 'Requires a withheld Entity or book object';
          if ([...item.evidence, ...(item.qualification?.contexts ?? []), ...(owner.qualification?.contexts ?? [])].some(id => !this.#resolvesRecord(id))) return 'Qualification or evidence is unavailable';
          return withheld.get(itemKey({ investigram: owner.id, item: item.key }));
        }, contentReferences);
        const owners = closed.owners.map(owner => this.capture({ ...owner, providerKey: null, position: next }));
        this.#position = next;
        this.#retainItems(owners);
        return boundaries.map(({ handle, checkpoint, reported }) => {
          const mine = owners.filter(owner => owner.production === handle.id);
          const submitted = retained.filter(owner => owner.production === handle.id);
          const ids = new Set(submitted.map(owner => owner.id));
          const partial = { submission, submittedAt: position - 1, ...checkpoint, problems, reportedInability: reported?.inability ?? null,
            retained: mine.flatMap(owner => owner.items.map(item => ({ investigram: owner.id, item: item.key }))),
            excluded: closed.excluded.filter(entry => ids.has(entry.address.investigram)),
            unapplied: submitted.flatMap(owner => owner.declarations.map(d => ({ investigram: owner.id, declaration: d.key }))) };
          const report = reported ? { ...reported, answer: [] } : null;
          return this.#conclude(handle, { kind: 'incomplete', failure, reason: failure.kind }, report, mine.map(owner => owner.id), partial);
        });
      });
    }

    // Commit. Nothing above has changed retained state, and nothing below can fail.
    this.#position = position;
    this.#assessments.publish(prepared);
    for (const advisory of bundled) this.#journal.register(advisory);
    for (const [id, contract] of methodContracts) this.#methodContracts.set(id, contract);
    for (const entry of stagedQuestions) this.#publish(entry.invocation, entry.result, entry.key, entry.producer);
    for (const [id, object] of createdBooks) { this.#bookObjects.set(id, this.capture(object)); this.#registered({ kind: 'book-object', object: id }, 'book', createdBookProducers.get(id)!); if (object.kind === 'page-node' || object.kind === 'account-node') this.#nodes.set(object.result, object.id); }
    for (const [id, entity] of created) {
      this.#entities.set(id, freezeOwned(entity));
      if (entity.native) this.#natives.set(canonical(entity.native), id);
    }
    const index = <K, V>(map: Map<K, V[]>, key: K, value: V) => { const values = map.get(key) ?? []; values.push(value); map.set(key, values); };
    for (const definitions of attributes.events.values()) this.#install(definitions.values());
    this.#retainItems(retained);
    for (const match of names) index(this.#names, match.name.text, match);
    // A flat pool has no semantic order: a use can select content owned by a later investigram of the same pool.
    for (const investigram of retained) {
      const id = investigram.id;
      for (const declaration of investigram.declarations) {
        const address = freezeOwned({ investigram: id, declaration: declaration.key });
        const entry = Object.freeze({ address, declaration, owner: investigram, sequence: this.#sequence++ });
        this.#declarations.set(addressKey(address), entry);
        if (declaration.operation !== 'add') for (const displaced of declaration.displaces) index(this.#displacements, addressKey(displaced), Object.freeze({ change: address, position }));
        if (declaration.operation === 'withdraw') continue;
        const association = entry as AssociationEntry;
        index(this.#byTarget, targetKey(declaration.target), association);
        if (declaration.target.kind === 'book-object') index(this.#byBookObject, declaration.target.object, association);
        if (declaration.target.kind !== 'entity') continue;
        index(this.#byEntity, declaration.target.entity, association);
      }
    }
    const productions = [...handles].map(handle => {
      const mine = [...pool.values()].filter(staged => staged.handle === handle);
      const report = concluded.get(handle) ?? null, investigrams = mine.map(staged => staged.id);
      if (options.intermediate || this.#continuing.has(handle.id)) {
        handle.retainInputs();
        const earlier = this.#continuing.get(handle.id)?.submissions ?? [];
        this.#continuing.set(handle.id, { handle, submissions: [...earlier, this.capture({ position, deliveries: handle.deliveries.length, evidence: handle.evidence, investigrams, report })] });
      }
      if (!options.intermediate) this.#conclude(handle, { kind: 'accepted' }, report, investigrams);
      const established = mine.flatMap(staged => [...keyed(staged.raw.attributes, 'attribute').keys()].map(local => [local, attributes.locals.get(local)!.key]));
      return { production: handle.id, ...(established.length ? { attributes: Object.fromEntries(established) } : {}), ...(inquiryKeys.has(handle) ? { inquiries: Object.fromEntries(inquiryKeys.get(handle)!.map(key => [key, localResults.get(key)!])) } : {}), bookObjects: Object.fromEntries(mine.flatMap(staged => optional(staged.raw.bookObjects, 'book object').map(entry => { const key = (entry as { key: string }).key; return [key, localBooks.get(key)!]; }))), investigrams: Object.fromEntries(mine.map(staged => [staged.key, staged.id])),
        entities: Object.fromEntries(mine.flatMap(staged => optional(staged.raw.entities, 'entity').map(entry => {
          const key = (entry as { key: string }).key;
          return [key, localEntities.get(key)!] as const;
        }))) };
    });
    return freezeOwned({ position, productions });
  }

  #retainItems(owners: readonly Investigram[]) {
    for (const investigram of owners) {
      const id = investigram.id;
      this.#investigrams.set(id, investigram);
      this.#references.retain(investigram);
      if (investigram.providerKey !== null) this.#providerKeys.set(investigram.providerKey, id);
      for (const item of investigram.items) {
        const address = freezeOwned({ investigram: id, item: item.key });
        this.#items.set(itemKey(address), item);
        for (const entity of new Set([...item.referents, ...investigram.referents])) {
          if (typeof entity !== 'string') continue;
          const entries = this.#referencing.get(entity);
          if (entries) entries.push(address); else this.#referencing.set(entity, [address]);
        }
      }
    }
  }
}
