import { isBookSurvey } from './book-assessment.js';
import type { Referent } from './referents.js';
import { AcquisitionPages, catalogueDefinition, type HistoryScope, type HistoryEntry, type InventoryCoverage, type PageRequest, type PartRequest } from './acquisition.js';
import type { Attribute, Informand } from './attributes.js';
import type { DeliveryPurpose, DeliveryRecord, NoticeRoutes, CauseRoute } from './model.js';
import type { DiscoveryScope } from './discovery.js';
import type { RecordId } from '../records.js';
import { canonical } from '../identity.js';
import type { ContributionLedger } from './ledger.js';
import type { ChangeAddress, AssociationAddress, AssociationDeclaration, ContentItem, Declaration, DeclarationAddress, Delivery, EntityId, FollowUpOption,
  Illustration, InconsistencyReport, InvestigramId, Invocation, InvocationId, ItemAddress, MetadataAddress, Producer, Production, ProductionId, ProductionTermination, Qualification,
  AffectedInput, RestrictedConcernNotice, BookObjectId, BookRole, InvestigationDomain, QueryResultId, SelectionScope } from './model.js';
import { InvalidAcquisition, addressKey, dependenciesFor } from './model.js';
import type { AssociationStatus, Cause, Standing } from './status.js';

/** The recorded question only; never a guessed navigation origin or current-answer lookup. */
export interface OriginatingQuestion {
  readonly invocation: InvocationId;
  readonly audience: Invocation['audience'];
  readonly domain: InvestigationDomain;
  readonly result: QueryResultId;
  readonly request: Invocation['request'];
  readonly fresh: boolean;
}
export function originatingQuestion(ledger: ContributionLedger, id: InvocationId): OriginatingQuestion {
  const { result, request, fresh, audience, domain } = ledger.invocation(id);
  return { invocation: id, result, request, fresh, audience, domain };
}

/** Use the matching submission's report, including an explicit absence. The terminal
 * report covers a single submission or the selected candidate for partial retention. */
export function publicationReport(production: Production, investigram: InvestigramId) {
  const submission = production.submissions?.find(value => value.investigrams.includes(investigram));
  return submission ? submission.report : production.report;
}

export interface DeliveredOwner {
  readonly referents?: readonly Referent[];
  readonly investigram: InvestigramId;
  readonly production: ProductionId;
  readonly producer: Producer;
  /** Recorded producing question, distinct from the route by which this content was selected. */
  readonly origin: OriginatingQuestion | null;
  /** Owner-wide qualification, applicable alongside any narrower item or declaration qualification. */
  readonly qualification: Qualification | null;
  /** Scope limitation reported with the submission that supplied this owner. */
  readonly reportedInability: string | null;
  /** Producing-context causes already known at this delivery. */
  readonly causes: readonly Cause[];
  readonly withheld: readonly string[];
}
const withheldMetadata = 'Book-domain metadata withheld.';

export interface DeliveredItem {
  /** Reports on this exact item. Reading a report's grounds requires a separate acquisition. */
  readonly inconsistencies: readonly MetadataAddress[];
  readonly withheld: readonly string[];
  readonly domain: InvestigationDomain;
  readonly address: ItemAddress;
  readonly owner: DeliveredOwner;
  readonly route: AssociationAddress | null;
  readonly coverage: 'complete' | 'excerpt';
  readonly type: string;
  /**
   * The item's own qualification, applicable alongside the owner's. It, and the item's
   * attribution and support, accompany every delivery; an excerpt bounds only the body.
   */
  readonly qualification: Qualification | null;
  readonly referents: readonly Referent[];
  readonly evidence: readonly RecordId[];
  readonly support: readonly ItemAddress[];
  readonly dependencies: readonly ItemAddress[];
  /** Exact references and their current qualified standing, without acquisition of the referenced uses. */
  readonly associationDependencies: readonly (ContentItem['associationDependencies'][number] & {
    readonly standing: Standing; readonly qualification: Qualification | null; readonly ownerQualification: Qualification | null;
  })[];
  /** Qualified changes to these exact dependencies, delivered once per change across the item. */
  readonly dependencyDisplacements: readonly DeliveredChange[];
  /** Present for complete delivery. */
  readonly item: ContentItem | null;
  /** A bounded excerpt of the serialized body; not complete delivery. */
  readonly excerpt: { readonly text: string; readonly omittedCharacters: number } | null;
}
/**
 * Qualified displacement context: the exact change declaration with its operation, the uses it
 * affects, its grounds and qualification, its owner's provenance, and a reference to any
 * replacement use. It is recorded as delivery of that declaration's grounds. It is not
 * acquisition of the replacement use or of its content, which remain references.
 */
export interface DeliveredChange {
  readonly change: DeclarationAddress;
  readonly declaration: Declaration;
  readonly owner: DeliveredOwner;
  /** The replacement use a supersession established: a reference only. Null for a withdrawal. */
  readonly establishes: AssociationAddress | null;
  /**
   * Current standing of the association the change established, when it established one.
   * A further displacement appears here as standing plus a reference only. It does not state
   * that further change's operation or grounds, so it is not an exact notice of it and does
   * not make it known; that takes a notice or actual delivery of that change.
   */
  readonly standing: Standing | null;
}
interface MemberInconsistencies {
  readonly item: ItemAddress;
  readonly inconsistencies: readonly MetadataAddress[];
}
export interface DeliveredAssociation {
  readonly maintainer?: QueryResultId;
  readonly assessment?: { readonly id: RecordId; readonly citations: readonly import('./assessment.js').Attribution[];
    readonly scope: string; readonly grounds: string; readonly limitations: readonly string[] };
  readonly address: AssociationAddress;
  readonly declaration: AssociationDeclaration;
  /** The exact question designated by this use, which may differ from its producer’s question. */
  readonly question: OriginatingQuestion | null;
  readonly owner: DeliveredOwner;
  readonly status: AssociationStatus;
  /** Displacements already accepted, with their grounds; replacement content is referenced, not delivered. */
  readonly displacements: readonly DeliveredChange[];
  /** Member content actually delivered; other members remain references only. */
  readonly content: readonly DeliveredItem[];
  /** When content is omitted, preserve report references on the exact direct members they concern. */
  readonly memberInconsistencies: readonly MemberInconsistencies[];
  readonly withheld: readonly string[];
  readonly undeliveredMembers: readonly AssociationAddress[];
}
export interface DeliveredInventory {
  readonly coverage?: InventoryCoverage;
  readonly scope: SelectionScope;
  readonly inventory: 'current-only' | 'all-history';
  /** Addresses only. Listing does not deliver the listed content. */
  readonly listed: readonly AssociationAddress[];
  readonly complete: boolean;
  /** Domain exclusions in an unpaged listing. Paged coverage counts visible entries only. */
  readonly withheld?: number;
  readonly domain: InvestigationDomain;
}

/** The exact change declarations named by disclosed causes, each once. */
function changes(causes: readonly Cause[]): ChangeAddress[] {
  return [...new Map(causes.map(cause => [addressKey(cause.change), cause.change])).values()];
}

interface ProductionInit { readonly id: ProductionId; readonly producer: Producer; readonly invocation: InvocationId | null }

/**
 * One open producing execution. Every acquisition returns qualified information and
 * records what actually arrived; nothing is recorded for references, host identity
 * bookkeeping or read-only answer assembly, which do not go through a production.
 */
export class ProductionHandle {
  readonly id: ProductionId;
  readonly producer: Producer;
  readonly invocation: InvocationId | null;
  readonly opened: number;
  readonly domain: InvestigationDomain;
  readonly #catalogues: AcquisitionPages<'catalogue'>;
  readonly #inventories: AcquisitionPages<'inventory'>;
  readonly #history: AcquisitionPages<'history'>;
  readonly #parts: AcquisitionPages<'parts'>;
  readonly #ledger: ContributionLedger;
  readonly #deliveries: Delivery[] = [];
  readonly #evidence = new Set<RecordId>();
  #acceptedInputs: { readonly deliveries: number; readonly evidence: readonly RecordId[] } = { deliveries: 0, evidence: [] };
  #closed = false;
  // Track the exact end of each assessed use, including its selected member
  // and any accompanying disclosures. Withholding can renumber both ends.
  readonly #entryEnds = new WeakMap<Delivery, Delivery>();

  /** Combine only dispatched reads through the most recently received
   * assessment of this entry. Even confirmation starts a new assessment. */
  assessedEntry(address: AssociationAddress) {
    const key = addressKey(address);
    let assessment: RecordId | undefined;
    const ranges: { first: number; last: number }[] = [];
    for (const [first, entry] of this.#deliveries.entries()) {
      if (entry.kind !== 'association' || !entry.assessment || addressKey(entry.association) !== key) continue;
      const end = this.#entryEnds.get(entry);
      if (!end) continue;
      const last = this.#deliveries.indexOf(end, first);
      if (last < 0) continue;
      if (entry.assessment !== assessment) {
        assessment = entry.assessment;
        ranges.length = 0;
      }
      ranges.push({ first, last });
    }
    return assessment && { assessment, ranges };
  }

  #purposes: readonly DeliveryPurpose[] = ['support'];

  /** Only host orchestration assigns purposes. Nested deliveries inherit the same contract. */
  forPurposes<T>(purposes: readonly DeliveryPurpose[], acquire: () => T): T {
    if (!purposes.length) throw new InvalidAcquisition('Missing acquisition purpose');
    const previous = this.#purposes;
    this.#purposes = [...new Set(purposes)];
    try { return acquire(); } finally { this.#purposes = previous; }
  }

  constructor(ledger: ContributionLedger, init: ProductionInit) {
    this.#ledger = ledger; this.id = init.id; this.producer = init.producer; this.invocation = init.invocation; this.opened = ledger.position;
    this.#catalogues = new AcquisitionPages(ledger.session, this.id, 'catalogue');
    this.#inventories = new AcquisitionPages(ledger.session, this.id, 'inventory');
    this.#history = new AcquisitionPages(ledger.session, this.id, 'history');
    this.#parts = new AcquisitionPages(ledger.session, this.id, 'parts');
    this.domain = init.invocation ? ledger.invocation(init.invocation).domain : 'architecture';
  }
  get ledger(): ContributionLedger { return this.#ledger; }
  get closed(): boolean { return this.#closed; }
  get deliveries(): readonly Delivery[] { return [...this.#deliveries]; }
  linkRefresh(replaces: readonly number[], first: number) {
    this.forPurposes(['guidance'], () => this.#record({ kind: 'refresh', replaces, first, position: this.#ledger.position }));
    return this.#deliveries.length - 1;
  }
  reviewPage(page: import('./model.js').ReviewPage) {
    this.forPurposes(['historical-review'], () => this.#record({ kind: 'review-page', page, position: this.#ledger.position }));
  }
  acquisitionsSince(start: number) {
    return this.#deliveries.slice(start).map(({ kind }, offset) => ({ index: start + offset, kind }));
  }
  get evidence(): readonly RecordId[] { return [...this.#evidence]; }
  /** Ends acquisition. Called when the ledger accepts or abandons this production; later deliveries are refused. */
  close(termination: ProductionTermination = 'defect'): void {
    if (this.#closed) return;
    this.#closed = true;
    this.#catalogues.clear();
    this.#inventories.clear();
    this.#parts.clear();
    this.#history.clear();
    this.#ledger.productionClosed(this, termination);
  }
  #open(): void { if (this.#closed) throw new Error('Production has concluded'); }
  /**
   * A well-formed scope over an existing target. An unknown target or malformed rule is
   * refused: it is unavailable information, never a complete empty inventory.
   */
  #scope(scope: SelectionScope): SelectionScope {
    const value = scope as { kind?: unknown; entity?: unknown; role?: unknown; result?: unknown };
    const invalid = (message: string): never => { throw new InvalidAcquisition(message); };
    if (value === null || typeof value !== 'object') return invalid('Expected a selection scope.');
    if (value.kind === 'book-object') {
      this.#access('book');
      const scope = value as { object?: BookObjectId; role?: string };
      if (!scope.object || !['any', 'description', 'tag-assignment', 'relationship', 'label'].includes(scope.role ?? '')) return invalid('Invalid book attribute scope');
      this.#ledger.bookObject(scope.object);
      if (scope.role !== 'any') this.#definition(scope.object, scope.role!);
      return { kind: 'book-object', object: scope.object, role: scope.role as BookRole | 'any' };
    }
    if (value.kind === 'result') {
      if (typeof value.result !== 'string' || !this.#ledger.hasResult(value.result as QueryResultId)) return invalid('A result scope must name an existing Query result.');
      this.#access(this.#ledger.invocation(this.#ledger.result(value.result as QueryResultId).origin).domain);
      return { kind: 'result', result: value.result as QueryResultId };
    }
    if (value.kind !== 'entity' || typeof value.entity !== 'string' || !this.#ledger.hasEntity(value.entity as EntityId)) return invalid('An Entity scope must name an existing Entity.');
    const entity = value.entity as EntityId;
    if (Object.keys(value).some(key => !['kind', 'entity', 'role', 'attribute'].includes(key))) return invalid('Invalid Entity scope');
    if ('attribute' in value) {
      if ('role' in value || typeof value.attribute !== 'string') return invalid('Invalid attribute scope');
      this.#definition(entity, value.attribute);
      return { kind: 'entity', entity, attribute: value.attribute };
    }
    if (value.role !== 'any') return invalid('An Entity scope requires an attribute or all values.');
    return { kind: 'entity', entity, role: 'any' };
  }

  /** The record is an owned immutable capture of what arrived; later changes to a caller's objects cannot rewrite it. */
  #record(delivery: DeliveryRecord): void {
    if (this.#closed) throw new Error('Production has concluded');
    const guidance = this.#ledger.maintained && this.#purposes.includes('support') && (delivery.kind === 'metadata' || delivery.kind === 'declaration');
    const purposes = guidance ? ['guidance' as const] : this.#purposes;
    const assessments = delivery.kind === 'scope' && purposes.includes('support')
      ? this.#ledger.inventoryBasis(this, delivery.scope, delivery.inventory === 'all-history') : undefined;
    this.#deliveries.push(this.#ledger.capture({ ...delivery, ...(assessments ? { assessments } : {}), purposes }));
  }

  /**
   * Mark the recorded history so that acquisitions made after this point can be discarded if
   * what they returned never reaches the producer, for example a response withheld by a size
   * bound or a dialog that ends before dispatch. Exposure is recorded only for actual delivery.
   */
  checkpoint(): { readonly deliveries: number; readonly evidence: readonly RecordId[] } {
    return { deliveries: this.#deliveries.length, evidence: [...this.#evidence] };
  }
  /** Called by atomic acceptance: inputs already used by retained work cannot be rolled back. */
  retainInputs(): void {
    this.#open();
    this.#acceptedInputs = this.checkpoint();
  }
  discard(checkpoint: { readonly deliveries: number; readonly evidence: readonly RecordId[] }): void {
    if (this.#closed) throw new Error('Production has concluded');
    const evidence = new Set(checkpoint.evidence);
    if (checkpoint.deliveries < this.#acceptedInputs.deliveries || this.#acceptedInputs.evidence.some(id => !evidence.has(id))) {
      throw new Error('Cannot discard inputs retained by an accepted submission');
    }
    this.#deliveries.length = Math.min(this.#deliveries.length, checkpoint.deliveries);
    this.#evidence.clear();
    checkpoint.evidence.forEach(id => this.#evidence.add(id));
  }

  /** Remove whole optional responses before dispatch. Keep the original
   * captures of the other responses, including their positions. */
  withhold(checkpoint: ReturnType<ProductionHandle['checkpoint']>, omitted: ReadonlySet<number>) {
    const pending = this.#deliveries.slice(checkpoint.deliveries);
    this.discard(checkpoint);
    const positions = new Map<number, number>();
    for (const [offset, delivery] of pending.entries()) {
      const index = checkpoint.deliveries + offset;
      if (omitted.has(index)) continue;
      positions.set(index, this.#deliveries.length);
      this.#deliveries.push(delivery);
      if (delivery.kind === 'program-evidence') this.supplied(delivery.records);
    }
    return positions;
  }

  programEvidence(query: import('../evidence-access.js').EvidenceQuery, { records, ...response }: import('../evidence-access.js').EvidenceResponse) {
    const ids = records.map(record => record.id);
    this.supplied(ids);
    if (this.#ledger.maintained) this.#record({ kind: 'program-evidence', position: this.#ledger.position, query, records: ids, response });
  }

  /** Register program evidence actually supplied to, or acquired as the source basis of, this production. */
  supplied(records: readonly RecordId[]): void {
    if (this.#closed) throw new Error('Production has concluded');
    records.forEach(id => this.#evidence.add(id));
  }

  #allowed(domain: InvestigationDomain): boolean { return this.domain === 'book' || domain === 'architecture'; }
  #access(domain: InvestigationDomain): void { this.#open(); if (!this.#allowed(domain)) throw new InvalidAcquisition('Book-domain content is unavailable to an architecture-domain investigation.'); }
  #reports(all: readonly MetadataAddress[]) {
    const inconsistencies = all.filter(address => this.#allowed(this.#ledger.metadata(address).domain));
    return { inconsistencies, withheld: inconsistencies.length !== all.length };
  }
  #visibleRoute(route: CauseRoute): boolean {
    const ledger = this.#ledger;
    if (route.kind === 'inherited') return this.#allowed(ledger.investigram(route.from).domain);
    if (route.kind === 'discovery-scope') return route.scope.kind === 'questions';
    if (route.kind === 'attribute-catalogue') return ledger.hasEntity(route.informand as EntityId)
      || ledger.hasResult(route.informand as QueryResultId) && this.#allowed(ledger.invocation(ledger.result(route.informand as QueryResultId).origin).domain);
    if (route.kind === 'declared-dependency' && !this.#allowed(ledger.item(route.item).domain)) return false;
    return this.#allowed(ledger.declaration(route.association).domain)
      && (!('via' in route) || !route.via || this.#allowed(ledger.declaration(route.via).domain));
  }
  #visible(causes: readonly Cause[]): readonly Cause[] {
    if (this.domain === 'book') return causes;
    return causes.flatMap(cause => {
      const domain = cause.operation === 'establish' ? this.#ledger.attribute(cause.change.informand, cause.change.attribute).domain
        : cause.operation === 'register' ? cause.event.domain : this.#ledger.declaration(cause.change).domain;
      if (!this.#allowed(domain)) return [];
      // A visible original change can also have reached a survey through private work.
      const routes = cause.routes.filter(route => this.#visibleRoute(route));
      if (!routes.length) return [];
      const withheldRoutes = cause.routes.length - routes.length;
      return withheldRoutes ? [{ ...cause, routes, withheldRoutes }] : [cause];
    });
  }
  #atomic<T>(run: () => T): T { const checkpoint = this.checkpoint(); try { return run(); } catch (error) { this.discard(checkpoint); throw error; } }
  #owner(investigram: InvestigramId, provenanceOnly = false): DeliveredOwner {
    const owner = this.#ledger.investigram(investigram), production = this.#ledger.production(owner.production);
    const all = provenanceOnly ? [] : this.#ledger.status.investigram(investigram).producing, causes = this.#visible(all);
    const restricted = !this.#allowed(owner.domain);
    return { investigram, production: production.id,
      ...(this.#ledger.maintained && !restricted ? { referents: owner.referents } : {}), producer: production.producer,
      origin: production.invocation && this.#allowed(this.#ledger.invocation(production.invocation).domain) ? originatingQuestion(this.#ledger, production.invocation) : null,
      qualification: restricted ? null : owner.qualification, causes,
      reportedInability: restricted ? null : publicationReport(production, investigram)?.inability ?? null,
      withheld: [...(restricted ? ['Book-domain owner qualification and producing question withheld; the selected item or declaration carries its own qualification.'] : []),
        ...(all.length !== causes.length ? [`${all.length - causes.length} book-domain cause details withheld.`] : [])] };
  }

  /** Discovery within one reported execution. These addresses convey neither content nor current standing. */
  retainedItems(production: ProductionId, offset = 0, limit = 32) {
    this.#open();
    if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(limit) || limit < 1 || limit > 32) {
      throw new InvalidAcquisition('Invalid retained item page');
    }
    const listed: ItemAddress[] = [];
    let visible = 0;
    for (const investigram of this.#ledger.production(production).investigrams) {
      for (const item of this.#ledger.investigram(investigram).items) {
        if (!this.#allowed(item.domain)) continue;
        if (visible++ < offset) continue;
        if (listed.length === limit) return { listed, next: offset + listed.length };
        listed.push({ investigram, item: item.key });
      }
    }
    if (offset && !listed.length) throw new InvalidAcquisition('Partial listing offset outside retained items');
    return { listed, next: null };
  }

  /** A bound that is not a whole number of characters cannot state actual coverage. Checked before anything is recorded. */
  #bound(excerptCharacters: number | undefined): void {
    this.#open();
    if (excerptCharacters !== undefined && (!Number.isInteger(excerptCharacters) || excerptCharacters < 0)) throw new InvalidAcquisition('An excerpt bound must be a non-negative whole number of characters.');
  }
  #item(address: ItemAddress, route: AssociationAddress | null, excerptCharacters: number | undefined, component?: string): DeliveredItem {
    this.#bound(excerptCharacters);
    const item = this.#ledger.item(address);
    this.#access(item.domain);
    address = { investigram: address.investigram, item: address.item };
    const reports = this.#reports(this.#ledger.inconsistencies({ kind: 'item', item: address }));
    const serialized = JSON.stringify(item.body);
    const bounded = excerptCharacters !== undefined && serialized.length > excerptCharacters;
    const coverage = bounded ? 'excerpt' : 'complete';
    if (component !== undefined && !item.components.includes(component)) throw new InvalidAcquisition('Unknown item component');
    const owner = this.#owner(address.investigram, true);
    const associationDependencies = dependenciesFor(item, component).map(dependency => {
      const source = this.#ledger.association(dependency.association);
      this.#access(source.declaration.domain);
      return { ...dependency, standing: this.#ledger.standing(dependency.association), qualification: source.declaration.qualification,
        ownerQualification: this.#allowed(source.owner.domain) ? source.owner.qualification : null };
    });
    const disclosed = new Map(associationDependencies.flatMap(dependency => dependency.standing.displacedBy.map(change => [addressKey(change), change] as const)));
    this.#record({ kind: 'item', position: this.#ledger.position, item: address, route, coverage, ...(component ? { component } : {}), causes: changes(owner.causes),
      excerpt: bounded ? { deliveredCharacters: excerptCharacters, omittedCharacters: serialized.length - excerptCharacters } : null });
    const dependencyDisplacements = [...disclosed.values()].filter(change => this.#allowed(this.#ledger.declaration(change).domain))
      .map(change => this.#change(change));
    return { domain: item.domain, address, owner, route, coverage, type: item.type, qualification: item.qualification,
      inconsistencies: reports.inconsistencies, withheld: reports.withheld ? [withheldMetadata] : [],
      referents: item.referents, evidence: item.evidence, support: item.support, dependencies: item.dependencies, associationDependencies, dependencyDisplacements, item: bounded ? null : item,
      excerpt: bounded ? { text: serialized.slice(0, excerptCharacters), omittedCharacters: serialized.length - excerptCharacters! } : null };
  }

  /**
   * Exact content on its own, complete or as a disclosed bounded excerpt, with its item and
   * owner qualification and provenance. This is not exposure to any use of the item.
   */
  item(address: ItemAddress, options: { readonly excerptCharacters?: number; readonly component?: string } = {}): DeliveredItem {
    return this.#item(address, null, options.excerptCharacters, options.component);
  }

  /**
   * One item as a member of a particular use. The use is delivered with it: its grounds,
   * qualification, standing and every displacement already accepted. Content of an exact
   * use never arrives without that context.
   */
  member(route: AssociationAddress, address: ItemAddress, options: { readonly excerptCharacters?: number; readonly component?: string } = {}):
  { readonly association: DeliveredAssociation; readonly item: DeliveredItem } {
    this.#bound(options.excerptCharacters);
    if (!this.#ledger.association(route).declaration.members.some(member => member.kind === 'item'
      && member.item.investigram === address.investigram && member.item.item === address.item)) throw new InvalidAcquisition('Item is not a member of the stated entry.');
    this.#access(this.#ledger.item(address).domain);
    // A failed item selection must also discard the entry and any displacement grounds.
    return this.#atomic(() => {
      const first = this.#deliveries.length;
      const association = this.association(route);
      const item = this.#item(address, { investigram: route.investigram, declaration: route.declaration }, options.excerptCharacters, options.component);
      if (association.assessment) this.#entryEnds.set(this.#deliveries[first]!, this.#deliveries.at(-1)!);
      return { association, item };
    });
  }

  #change(change: DeclarationAddress): DeliveredChange {
    const declaration = this.#ledger.declaration(change);
    this.#access(declaration.domain);
    const owner = this.#owner(change.investigram);
    this.#record({ kind: 'declaration', position: this.#ledger.position, declaration: change, causes: changes(owner.causes) });
    return { change, declaration, owner, establishes: declaration.operation === 'withdraw' ? null : change,
      standing: declaration.operation === 'withdraw' ? null : this.#ledger.standing(change) };
  }
  /**
   * One exact declaration. A withdrawal is delivered as its qualified grounds. An addition or
   * supersession establishes a use, so it is delivered as that exact use, with its standing and
   * known displacement grounds; a use never arrives as bare declaration text.
   */
  declaration(address: DeclarationAddress): DeliveredAssociation | DeliveredChange {
    return this.#ledger.declaration(address).operation === 'withdraw' ? this.#change(address) : this.association(address);
  }

  /** An exact use with its grounds, standing and known displacement context; optionally its item members' content. */
  association(address: AssociationAddress, options: { readonly content?: boolean } = {}): DeliveredAssociation {
    address = { investigram: address.investigram, declaration: address.declaration };
    const declaration = this.#ledger.association(address).declaration;
    this.#access(declaration.domain);
    if (options.content) for (const member of declaration.members) if (member.kind === 'item') this.#access(this.#ledger.item(member.item).domain);
    const original = this.#ledger.status.association(address), owner = this.#owner(address.investigram);
    const reports = this.#reports(original.inconsistencies);
    const status = { ...original, membership: this.#visible(original.membership), producing: this.#visible(original.producing),
      inconsistencies: reports.inconsistencies };
    const memberInconsistencies: MemberInconsistencies[] = [];
    let metadataWithheld = reports.withheld;
    if (!options.content) for (const member of declaration.members) {
      if (member.kind !== 'item') continue;
      const visible = this.#reports(this.#ledger.inconsistencies(member));
      if (visible.inconsistencies.length) memberInconsistencies.push({ item: member.item, inconsistencies: visible.inconsistencies });
      metadataWithheld ||= visible.withheld;
    }
    const disclosed = status.standing.displacedBy.filter(change => this.#allowed(this.#ledger.declaration(change).domain));
    const withheldCount = original.membership.length - status.membership.length + original.producing.length - status.producing.length
      + status.standing.displacedBy.length - disclosed.length;
    const first = this.#deliveries.length;
    const support = this.#purposes.includes('support');
    const assessment = support || this.#purposes.includes('fixed-examination') || this.#purposes.includes('guidance')
      ? this.#ledger.checkDelivery(this, address, support) : undefined;
    this.#record({ kind: 'association', position: this.#ledger.position, association: address, disclosed,
      ...(assessment ? { assessment: assessment.id } : {}),
      causes: changes([...status.membership, ...status.producing]) });
    const displacements = disclosed.map(change => this.#change(change));
    const content = options.content ? declaration.members.flatMap(member => member.kind === 'item' ? [this.#item(member.item, address, undefined)] : []) : [];
    if (assessment) this.#entryEnds.set(this.#deliveries[first]!, this.#deliveries.at(-1)!);
    return { address, declaration, ...(assessment ? { assessment } : {}), ...(this.#ledger.maintained ? { maintainer: this.#ledger.entryAttribute(address).maintainer! } : {}),
      question: declaration.target.kind === 'result' ? originatingQuestion(this.#ledger, this.#ledger.result(declaration.target.result).origin) : null, owner, status, displacements, content, memberInconsistencies,
      withheld: [...(withheldCount ? [`${withheldCount} book-domain change or cause details withheld.`] : []),
        ...(metadataWithheld ? [withheldMetadata] : [])],
      undeliveredMembers: declaration.members.flatMap(member => member.kind === 'association' ? [member.association] : []) };
  }

  #informand(id: Informand) {
    this.#open();
    if (this.#ledger.hasEntity(id as EntityId)) return;
    if (this.#ledger.hasResult(id as QueryResultId)) {
      this.#access(this.#ledger.invocation(this.#ledger.result(id as QueryResultId).origin).domain);
      return;
    }
    if (this.domain !== 'book') throw new InvalidAcquisition('Informand unavailable');
    this.#ledger.bookObject(id as BookObjectId);
  }
  #definition(id: Informand, key: string) {
    this.#informand(id);
    const definition = this.#ledger.visibleAttribute(id, key, this.domain);
    if (!definition) throw new InvalidAcquisition('Attribute unavailable');
    return definition;
  }
  definition(informand: Informand, attribute: string) {
    const value = this.#definition(informand, attribute);
    this.#record({ kind: 'definition', informand, attribute, position: this.#ledger.position, domain: this.domain });
    return value;
  }
  #pageRole() {
    return this.#ledger.maintained ? this.#purposes.join(',') : undefined;
  }

  catalogue(informand: Informand, options: PageRequest = {}, startupLimit?: number) {
    this.#informand(informand);
    const { entries, ...coverage } = this.#catalogues.page(informand, this.domain, this.#ledger.position,
      options, () => this.#ledger.attributes(informand, this.domain), startupLimit, this.#pageRole());
    const compact: string[] = [];
    const definitions = entries.map(value => {
      const definition = catalogueDefinition(value);
      if ('omitted' in definition) compact.push(value.key);
      return definition;
    });
    this.#record({ kind: 'attribute-catalogue', informand, position: this.#ledger.position, domain: this.domain,
      listed: entries.map(value => value.key), compact, coverage });
    return this.#ledger.capture({ informand, domain: this.domain, ...coverage, entries: definitions });
  }
  entityContext(entity: EntityId, options: PageRequest = {}, startupLimit?: number) {
    if (!this.#ledger.hasEntity(entity)) throw new InvalidAcquisition('Unknown Entity');
    const { entityKind, modality, introducedBy } = this.#ledger.entity(entity);
    return { entity, entityKind, modality, introducedBy, catalogue: this.catalogue(entity, options, startupLimit) };
  }

  /** An explicitly scoped inventory of addresses. It records the acquired scope without delivering listed content. */
  inventory(scope: SelectionScope, inventory: 'current-only' | 'all-history', page?: PageRequest,
    fits?: (delivery: DeliveredInventory) => boolean): DeliveredInventory {
    this.#open();
    scope = this.#scope(scope);
    if (inventory !== 'current-only' && inventory !== 'all-history') throw new InvalidAcquisition('Unknown inventory kind.');
    if (page) {
      const { entries: listed, ...coverage } = this.#inventories.page({ scope, inventory }, this.domain, this.#ledger.position, page,
        () => this.#ledger.associations(scope, inventory === 'current-only' ? 'current' : 'all')
          .filter(entry => this.#allowed(entry.declaration.domain)).map(entry => entry.address), undefined, this.#pageRole());
      let delivery: DeliveredInventory = { scope, domain: this.domain, inventory, listed, complete: coverage.complete, coverage };
      // Paging isolates an oversized locator. Preserve its population and next
      // offset while recording the requested scope and only delivered addresses.
      if (listed.length === 1 && fits && !fits(delivery)) {
        delivery = { ...delivery, listed: [], complete: false,
          coverage: { ...coverage, complete: false, omitted: 'One entry address exceeds the response bound.' } };
      }
      this.#record({ kind: 'scope', position: this.#ledger.position, ...delivery });
      return delivery;
    }
    const entries = this.#ledger.associations(scope, inventory === 'current-only' ? 'current' : 'all');
    const listed = entries.filter(entry => this.#allowed(entry.declaration.domain)).map(entry => entry.address), withheld = entries.length - listed.length;
    this.#record({ kind: 'scope', position: this.#ledger.position, scope, domain: this.domain, inventory, listed, complete: withheld === 0 });
    return { scope, domain: this.domain, inventory, listed, complete: withheld === 0, withheld };
  }

  bookObject(object: BookObjectId) {
    this.#access('book');
    const identity = this.#ledger.bookObject(object);
    return this.#ledger.capture({ identity, inquiry: identity.kind === 'page-node' || identity.kind === 'account-node'
      ? originatingQuestion(this.#ledger, this.#ledger.result(identity.result).origin) : null });
  }

  /** Current designated answers of a Query result: all equally standing alternatives, distinctly. */
  designations(result: Parameters<ContributionLedger['designations']>[0], options: { readonly content?: boolean } = {}): readonly DeliveredAssociation[] {
    return this.#atomic(() => {
    const listing = this.inventory({ kind: 'result', result }, 'current-only');
    return listing.listed.map(address => this.association(address, options));
    });
  }

  #whole(id: InvestigramId) {
    const owner = this.#ledger.investigram(id);
    // Whole-contribution selection cannot silently filter a mixed owner or record a partial failed delivery.
    this.#access(owner.domain);
    const definitions = this.#ledger.definedBy(id);
    for (const value of [...definitions, ...owner.items, ...owner.declarations, ...owner.options, ...owner.illustrations, ...owner.inconsistencies]) this.#access(value.domain);
    return { owner, definitions };
  }

  /** Recovery locators expose no content and create no substantive receipt. */
  parts(investigram: InvestigramId, options: PageRequest = {}) {
    this.#open();
    const page = this.#parts.page(investigram, this.domain, this.#ledger.position, options, () => {
      const { owner, definitions } = this.#whole(investigram);
      const requests: PartRequest[] = [];
      for (const { key } of owner.items) requests.push({ kind: 'examine-item', item: { investigram, item: key } });
      for (const { key, operation } of owner.declarations) {
        const address = { investigram, declaration: key };
        requests.push(operation === 'withdraw' ? { kind: 'examine-declaration', declaration: address } : { kind: 'examine-entry', entry: address });
      }
      for (const { informand, key } of definitions) requests.push({ kind: 'examine-definition', informand, attribute: key });
      for (const [metadata, values] of [['option', owner.options], ['illustration', owner.illustrations], ['inconsistency', owner.inconsistencies]] as const) {
        for (const { key } of values) requests.push({ kind: 'examine-metadata', address: { investigram, metadata, key } });
      }
      return requests;
    });
    return { investigram, ...page };
  }

  /** A whole contribution: its Analysis content and organizing metadata. */
  investigram(id: InvestigramId): { readonly attributes: readonly Attribute[]; readonly owner: DeliveredOwner; readonly items: readonly DeliveredItem[];
    /** Association declarations are delivered as exact uses; withdrawals as their qualified grounds. */
    readonly declarations: readonly (DeliveredAssociation | DeliveredChange)[];
    readonly options: readonly FollowUpOption[]; readonly illustrations: readonly Illustration[]; readonly inconsistencies: readonly InconsistencyReport[] } {
    const { owner, definitions } = this.#whole(id);
    const attributes = definitions.map(({ informand, key }) => this.definition(informand, key));
    const delivered = this.#owner(id);
    const metadata = (kind: MetadataAddress['metadata'], key: string) => this.#record({ kind: 'metadata', position: this.#ledger.position,
      address: { investigram: id, metadata: kind, key }, causes: changes(delivered.causes) });
    const items = owner.items.map(item => this.item({ investigram: id, item: item.key }));
    const declarations = owner.declarations.map(declaration => {
      const address = { investigram: id, declaration: declaration.key };
      return declaration.operation === 'withdraw' ? this.#change(address) : this.association(address);
    });
    owner.options.forEach(item => metadata('option', item.key));
    owner.illustrations.forEach(item => metadata('illustration', item.key));
    owner.inconsistencies.forEach(item => metadata('inconsistency', item.key));
    return { owner: delivered, attributes, items, declarations, options: owner.options, illustrations: owner.illustrations, inconsistencies: owner.inconsistencies };
  }

  /** One follow-up option, illustration or inconsistency report as substantive qualified input. */
  metadata(address: MetadataAddress): { readonly owner: DeliveredOwner; readonly value: FollowUpOption | Illustration | InconsistencyReport } {
    const value = this.#ledger.metadata(address);
    this.#access(value.domain);
    const owner = this.#owner(address.investigram);
    this.#record({ kind: 'metadata', position: this.#ledger.position, address, causes: changes(owner.causes) });
    return { owner, value };
  }

  discoveryGuidance(scope: DiscoveryScope) {
    if (!this.#ledger.maintained) return false;
    if (scope.kind === 'nodes-by-tag' || scope.kind === 'relationships') return true;
    return (scope.kind === 'tag-families' || scope.kind === 'family-tags') && !!this.invocation
      && isBookSurvey(this.#ledger.invocation(this.invocation).request.operation);
  }

  discoverScope(scope: DiscoveryScope, options: { readonly limit?: number; readonly continuation?: string } = {}): import('./discovery.js').DiscoveryPage {
    this.#open();
    if (this.#purposes.includes('support') && this.discoveryGuidance(scope)) {
      return this.forPurposes(['guidance'], () => this.discoverScope(scope, options));
    }
    const page = this.#ledger.discovery.page(scope, this.domain, options, this.#pageRole());
    const { population, scope: captured, domain, entries, withheld, ...coverage } = page;
    this.#record({ kind: 'discovery-scope', position: this.#ledger.position, scope: captured, domain, population, withheld, coverage: { population, ...coverage },
      listed: entries.map(entry => entry.identity), assignments: entries.flatMap(entry => entry.assignments),
      ...(this.#ledger.maintained && captured.kind === 'relationships'
        ? { relationships: entries.map(entry => entry.relationship!.address) } : {}), complete: page.complete });
    return page;
  }

  /** Discover exact assessment and terminal execution identities. Keep
   * operational outcomes separate from evidence, including failed attempts
   * without reports. Diagnostics and authored text stay out of listings. */
  history(request: HistoryScope, options: PageRequest = {}) {
    this.#open();
    const scope: HistoryScope = request.kind === 'executions' ? { kind: request.kind, inquiry: request.inquiry }
      : { kind: request.kind, entry: { investigram: request.entry.investigram, declaration: request.entry.declaration } };
    const ledger = this.#ledger;
    const inquiry = scope.kind === 'executions' ? scope.inquiry : ledger.entryAttribute(scope.entry).maintainer;
    if (!ledger.maintained || !inquiry) throw new InvalidAcquisition('Inquiry history unavailable');
    this.#access(ledger.invocation(ledger.result(inquiry).origin).domain);
    const select = (): HistoryEntry[] => {
      if (scope.kind === 'assessments') {
        const key = addressKey(scope.entry);
        return ledger.assessments(inquiry).filter(value =>
          value.values.some(field => field.entries.some(entry => addressKey(entry) === key)))
          .map(value => ({ kind: 'assessment', inquiry, assessment: value.id, production: value.production, position: value.position }));
      }
      return ledger.productions().flatMap(({ id, invocation, concluded, outcome }) =>
        !invocation || concluded === null || ledger.invocation(invocation).result !== inquiry ? [] : [{
          kind: 'outcome' as const, production: id, invocation, concluded, outcome: outcome.kind,
          ...('failure' in outcome ? { failure: outcome.failure.kind } : outcome.kind === 'terminated' ? { failure: outcome.termination } : {}),
        }]);
    };
    const page = this.#history.page(scope, this.domain, ledger.position, options, select);
    this.forPurposes(['guidance'], () => this.#record({ kind: 'history', position: ledger.position, scope, page }));
    return page;
  }

  /** Handles and matched identities only. No supporting read or subscription. */
  references(target: Referent, scope: 'exact' | 'inclusive' = 'exact', options: { limit?: number; continuation?: string } = {}) {
    this.#open();
    const page = this.#ledger.references(target, this.domain, scope, options);
    this.forPurposes(['guidance'], () => this.#record({ kind: 'references', position: this.#ledger.position, page }));
    return page;
  }

  /** Explicit-referent discovery: exact handles only, creating no content exposure. */
  discover(referent: EntityId): { readonly referent: EntityId; readonly handles: readonly ItemAddress[]; readonly complete: boolean; readonly withheld: number } {
    const all = this.#ledger.referencing(referent), handles = all.filter(address => this.#allowed(this.#ledger.item(address).domain));
    const result = this.#ledger.capture({ referent, handles, complete: handles.length === all.length, withheld: all.length - handles.length });
    this.#record({ kind: 'discovery', position: this.#ledger.position, ...result });
    return result;
  }

  /**
   * Deliver an exact change notice. It makes that particular change known to this
   * production; it is not delivery of replacement content, reliance or agreement.
   */
  notify(change: DeclarationAddress, details: NoticeRoutes = { routes: [], omittedRoutes: 0 }): { readonly change: DeclarationAddress; readonly operation: Declaration['operation'];
    readonly displaces: readonly AssociationAddress[]; readonly establishes: AssociationAddress | null } {
    const declaration = this.#ledger.declaration(change);
    this.#access(declaration.domain);
    this.#record({ ...details, kind: 'notice', position: this.#ledger.position, change });
    return { change, operation: declaration.operation, displaces: declaration.operation === 'add' ? [] : declaration.displaces,
      establishes: declaration.operation === 'withdraw' ? null : change };
  }

  notifyEstablishment(change: import('./model.js').EstablishmentAddress, details: NoticeRoutes = { routes: [], omittedRoutes: 0 }) {
    const value = this.#definition(change.informand, change.attribute);
    this.#record({ ...details, kind: 'establishment-notice', position: this.#ledger.position, change });
    return { change, operation: 'establish' as const, position: value.position };
  }

  notifyRegistration(change: import('./discovery.js').RegistrationAddress, details: NoticeRoutes = { routes: [], omittedRoutes: 0 }) {
    const event = this.#ledger.registration(change);
    this.#access(event.domain);
    this.#record({ ...details, kind: 'registration-notice', position: this.#ledger.position, change });
    return event;
  }

  /** Disclose restricted inherited causes without identifying their changes or making them known.
   * Domain-compatible displacement/membership cannot introduce a direct restricted cause;
   * it reaches permitted content through the actual producer's shared input history.
   */
  notifyRestricted(): RestrictedConcernNotice | null {
    this.#open();
    if (this.domain === 'book') return null;
    const pending = this.#ledger.status.pending(this), permitted = new Set(this.#visible(pending).map(cause => addressKey(cause.change)));
    if (permitted.size === pending.length) return null;
    // An exact notice can account for the last visible direct route while
    // leaving a private route in status. Its withheld count already warned
    // about that route. Preserve the cause without a second warning.
    const warned = new Map<string, number>();
    for (const delivery of this.#deliveries) {
      if ('withheldRoutes' in delivery && delivery.withheldRoutes) warned.set(addressKey(delivery.change), delivery.withheldRoutes);
    }
    const restricted = pending.filter(cause => !permitted.has(addressKey(cause.change))
      && (warned.get(addressKey(cause.change)) ?? 0) < cause.routes.length);
    if (!restricted.length) return null;
    // Attribute a hidden cause to the actual receipt. An unseen alternative
    // or an unread inventory member must never appear in the warning.
    const affected = new Map<string, AffectedInput>();
    const hidden = new Set(restricted.map(cause => addressKey(cause.change)));
    for (const delivery of this.#deliveries) {
      if (!delivery.purposes.includes('support')) continue;
      const reference: AffectedInput | null = delivery.kind === 'item' ? { kind: 'item', item: delivery.item }
        : delivery.kind === 'association' ? { kind: 'association', association: delivery.association }
          : delivery.kind === 'scope' ? { kind: 'scope', scope: delivery.scope }
          : delivery.kind === 'declaration' ? { kind: 'declaration', declaration: delivery.declaration }
            : delivery.kind === 'metadata' ? { kind: 'metadata', address: delivery.address } : null;
      if (!reference) continue;
      const causes = this.#ledger.status.pending({ id: this.id, deliveries: [delivery] });
      if (causes.some(cause => hidden.has(addressKey(cause.change)))) affected.set(canonical(reference), reference);
    }
    const notice = this.#ledger.capture({ operation: 'restricted-warning' as const, change: null,
      count: restricted.length, affected: [...affected.values()].slice(0, 24), omittedAffected: Math.max(0, affected.size - 24),
      limitation: 'Book-domain changes affect acquired input. Change identities, operations, grounds and content are withheld; this indication does not make those changes known.' });
    const previous = this.#deliveries.findLast(delivery => delivery.kind === 'restricted-concern-notice');
    if (previous && canonical(previous.notice) === canonical(notice)) return null;
    this.#record({ kind: 'restricted-concern-notice', position: this.#ledger.position, notice });
    return notice;
  }

  /** Permitted candidates for exact notices; notifyRestricted separately discloses bounded restricted causes. */
  pending(): readonly Cause[] {
    return this.#visible(this.#ledger.status.pending(this));
  }
  noticed(): ReadonlySet<string> {
    return new Set(this.#deliveries.flatMap(delivery => delivery.kind === 'notice' || delivery.kind === 'establishment-notice' || delivery.kind === 'registration-notice' ? [addressKey(delivery.change)] : []));
  }
}
