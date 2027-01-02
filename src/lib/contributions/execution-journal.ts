import { entryReceipts, omittedInterpretations } from './entry-receipts.js';
import { isBookSurvey } from './book-assessment.js';
import { identityReference, recordId } from '../identity.js';
import type { RecordId } from '../records.js';
import { list, record, text } from './catalog.js';
import type { ContributionLedger } from './ledger.js';
import type { ProductionHandle } from './production.js';
import { addressKey, itemKey, InvalidAcquisition, InvalidContribution, UnauthorizedContribution } from './model.js';
import type { AssociationAddress, BookTagId, Member, ProductionFailure, Delivery, EstablishmentAddress, InvestigationDomain, ProductionId, QueryResultId } from './model.js';
import { equivalent, permitsSupport, replaced, settlement, SettlementGraph, type Obligation, type SupportInput } from './settlement.js';
import { binding } from './assessment.js';
import { attributionKey } from './assessment-evidence.js';
import type { Assessment, Attribution } from './assessment.js';

export class SupportLost extends InvalidAcquisition {
  constructor(readonly failure: Extract<ProductionFailure, { kind: 'requires-reassessment-of-support' }>) {
    super('Previously delivered support needs reassessment');
  }
}

interface Authorship {
  readonly id: RecordId;
  readonly position: number;
  readonly inquiry: QueryResultId;
  readonly production: ProductionId;
  readonly domain: InvestigationDomain;
}

export type ReportContent =
  | { readonly kind: 'work-note'; readonly text: string }
  | { readonly kind: 'source-relevance'; readonly acquisition: number; readonly explanation: string }
  | { readonly kind: 'book-survey'; readonly territory: string; readonly perspectives: readonly string[]; readonly limitations: readonly string[]; readonly acquisitions: readonly number[] };
export type ExecutionReport = Authorship & ReportContent;
export interface ReportSelection {
  readonly inquiry?: QueryResultId;
  readonly production?: ProductionId;
  readonly kind?: ReportContent['kind'];
  readonly after?: number;
  readonly through?: number;
  readonly limit?: number;
}
export interface Advice {
  readonly target: AssociationAddress | EstablishmentAddress;
  readonly grounds: string;
  readonly proposal?: string;
}
export interface PublicationAdvice extends Advice {
  readonly tag?: BookTagId | { readonly local: string };
}
type ItemDelivery = Extract<Delivery, { kind: 'item' }>;
export interface Advisory extends Authorship, Advice {
  readonly tag?: BookTagId;
  readonly recipient: QueryResultId;
  readonly assessment: RecordId | null;
  readonly acquisition: number | null;
  /** Each inclusive range identifies one delivery in the sender's execution. */
  readonly receipt?: {
    readonly ranges: readonly { readonly first: number; readonly last: number }[];
    readonly excerpts: readonly (ItemDelivery & { readonly text: string })[];
    readonly omittedInterpretations: readonly { readonly entry: AssociationAddress; readonly interpretation: string }[];
    readonly omittedMembers: readonly { readonly entry: AssociationAddress; readonly member: Member }[];
  };
  readonly origin: 'independent' | 'publication' | 'host';
  readonly event?: { readonly rule: 'placement'; readonly change: import('./model.js').DeclarationAddress };
}
export interface Response {
  readonly advisory: RecordId;
  readonly outcome: 'accept' | 'partial' | 'reject' | 'inapplicable';
  readonly reason: string;
}
interface Disposition extends Response {
  readonly production: ProductionId | null;
  readonly position: number;
  readonly assessment: RecordId | null;
}
interface Receipt {
  readonly first: number;
  readonly assessment: RecordId | null;
  readonly inquiry: QueryResultId;
  readonly last: Delivery;
  readonly acquisition: number;
  readonly target: AssociationAddress | EstablishmentAddress;
  readonly support: boolean;
}

function bounded<T>(values: readonly T[], limit = 20) {
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new InvalidAcquisition('Expected a limit from 1 through 100');
  return { entries: values.slice(0, limit), remaining: Math.max(values.length - limit, 0) };
}

function acquisition(handle: ProductionHandle, index: unknown) {
  if (typeof index !== 'number' || !Number.isSafeInteger(index) || index < 0 || !handle.deliveries[index]) {
    throw new InvalidContribution('Expected an acquisition in this execution');
  }
  return index;
}

function visible(reader: InvestigationDomain, source: InvestigationDomain) { return reader === 'book' || source === 'architecture'; }

/** Reports and independent advice commit at their own positions. A final
 * publication stages its notices and dispositions before any become visible. */
export class ExecutionJournal {
  readonly #active = new Map<QueryResultId, Set<ProductionHandle>>();

  #graph: SettlementGraph | undefined;

  start(handle: ProductionHandle, inquiry: QueryResultId) {
    const active = this.#active.get(inquiry) ?? new Set<ProductionHandle>();
    this.#graph = undefined;
    active.add(handle);
    this.#active.set(inquiry, active);
  }

  finish(handle: ProductionHandle) {
    if (!handle.invocation) return;
    const inquiry = this.ledger.invocation(handle.invocation).result;
    this.#graph = undefined;
    const active = this.#active.get(inquiry);
    if (active?.delete(handle) && !active.size) this.#active.delete(inquiry);
  }

  /** Follow actual receipts, including whole empty values and uncited
   * acquisitions. Historical review and discovery have no supporting edge. */
  basis(handle: ProductionHandle, deliveries = handle.deliveries): Assessment['support'] {
    if (!handle.invocation) return [];
    const earlier = replaced(deliveries), grouped = new Set<number>();
    const support: SupportInput[] = [];
    for (const receipt of this.#received.get(handle) ?? []) {
      if (receipt.support && receipt.assessment && !earlier.has(receipt.acquisition) && deliveries[receipt.acquisition] === receipt.last) {
        for (let i = receipt.first; i <= receipt.acquisition; i++) grouped.add(i);
        support.push({ inquiry: receipt.inquiry, assessment: receipt.assessment, target: receipt.target, acquisition: receipt.acquisition });
      }
    }
    for (const [acquisition, delivery] of deliveries.entries()) {
      if (earlier.has(acquisition) || grouped.has(acquisition)) continue;
      if (delivery.kind === 'scope') for (const input of delivery.assessments ?? []) support.push({ ...input, acquisition });
      if (delivery.kind !== 'association' || !delivery.assessment || !delivery.purposes.includes('support')) continue;
      const inquiry = this.ledger.entryAttribute(delivery.association).maintainer!;
      support.push({ inquiry, assessment: delivery.assessment, target: delivery.association, acquisition });
    }
    return support;
  }

  get #view() {
    if (this.#graph?.position === this.ledger.position) return this.#graph;
    this.#graph = new SettlementGraph(this.ledger, id => {
      const work: Obligation[] = this.outstanding(id).map(value => ({ kind: 'advisory', advisory: value.id }));
      if (this.#active.has(id)) work.push({ kind: 'active' });
      return work;
    });
    return this.#graph;
  }

  settlement(inquiry: QueryResultId) {
    return settlement(this.#view, inquiry);
  }

  changes(inquiry: QueryResultId) {
    const node = this.#view.node(inquiry);
    return node.local.filter(value => value.kind === 'inventory-changed' || 'input' in value)
      .map(value => {
        if (value.kind !== 'inventory-changed') {
          const target = value.input.target;
          return 'investigram' in target ? { ...value, binding: binding(this.ledger.entryAttribute(target)) } : value;
        }
        const delivery = this.ledger.production(node.assessment!.production).deliveries[value.acquisition]!;
        if (delivery.kind === 'attribute-catalogue') return { ...value, informand: delivery.informand };
        if (delivery.kind === 'discovery-scope') return { ...value, scope: delivery.scope };
        if (delivery.kind === 'scope') return { ...value, scope: delivery.scope, inventory: delivery.inventory };
        throw new Error('Expected an inventory acquisition');
      });
  }

  #blocked(inquiry: QueryResultId) {
    return this.#view.blocked(inquiry);
  }

  #eligible(handle: ProductionHandle, inquiry: QueryResultId) {
    return !!handle.invocation && permitsSupport(this.ledger, this.ledger.invocation(handle.invocation).result, inquiry)
      && !this.#blocked(inquiry).length;
  }

  readonly #reports: ExecutionReport[] = [];
  readonly #advice = new Map<QueryResultId, Advisory[]>();
  readonly #responses = new Map<RecordId, Disposition>();
  readonly #received = new WeakMap<ProductionHandle, Receipt[]>();
  readonly #reviewed = new WeakMap<ProductionHandle, readonly Advisory[]>();

  constructor(private readonly ledger: ContributionLedger) {}

  #author(handle: ProductionHandle, kind: string, index = 0): Authorship {
    if (!handle.invocation) throw new UnauthorizedContribution('Expected an executing investigator');
    const position = this.ledger.position + 1, session = this.ledger.session;
    return { id: recordId(session, kind, [identityReference(session, handle.id), position, index]), position,
      inquiry: this.ledger.invocation(handle.invocation).result, production: handle.id, domain: handle.domain };
  }

  append(handle: ProductionHandle, input: ReportContent): ExecutionReport {
    const author = this.#author(handle, 'execution-report');
    let content: ReportContent;
    if (input.kind === 'work-note') {
      record(input, ['kind', 'text'], 'work note');
      content = { kind: input.kind, text: text(input.text, 'work note') };
    } else if (input.kind === 'source-relevance') {
      record(input, ['kind', 'acquisition', 'explanation'], 'source relevance');
      content = { kind: input.kind, acquisition: acquisition(handle, input.acquisition), explanation: text(input.explanation, 'source relevance') };
    } else if (input.kind === 'book-survey' && isBookSurvey(this.ledger.invocation(handle.invocation!).request.operation)
      && handle.domain === 'book') {
      record(input, ['kind', 'territory', 'perspectives', 'limitations', 'acquisitions'], 'survey progress');
      const perspectives = list(input.perspectives, 'perspectives').map(value => text(value, 'perspective'));
      if (!perspectives.length) throw new InvalidContribution('Survey progress requires an examined perspective');
      content = { kind: input.kind, territory: text(input.territory, 'territory'), perspectives,
        limitations: list(input.limitations, 'limitations').map(value => text(value, 'limitation')),
        acquisitions: list(input.acquisitions, 'acquisitions').map(value => acquisition(handle, value)) };
    } else throw new UnauthorizedContribution('Report keyword unavailable for this investigation');
    const report = this.ledger.capture({ ...author, ...content });
    this.#reports.push(report);
    return report;
  }

  reports(domain: InvestigationDomain, selection: ReportSelection = {}) {
    const { inquiry, production, kind, after = 0, through = this.ledger.position, limit } = selection;
    return bounded(this.#reports.filter(report => visible(domain, report.domain) && report.position > after && report.position <= through
      && (!inquiry || report.inquiry === inquiry) && (!production || report.production === production) && (!kind || report.kind === kind)), limit);
  }

  report(domain: InvestigationDomain, id: RecordId) {
    return this.#reports.find(value => value.id === id && visible(domain, value.domain));
  }

  source(domain: InvestigationDomain, id: RecordId) {
    const report = this.report(domain, id);
    if (report?.kind !== 'source-relevance') throw new InvalidAcquisition('Source report unavailable');
    return this.ledger.production(report.production).deliveries[report.acquisition]!;
  }

  outstanding(inquiry: QueryResultId) {
    return (this.#advice.get(inquiry) ?? []).filter(value => !this.#responses.has(value.id));
  }

  history(inquiry: QueryResultId, domain: InvestigationDomain, after: number | RecordId = 0, limit?: number) {
    const result = this.ledger.result(inquiry);
    if (!visible(domain, this.ledger.invocation(result.origin).domain)) throw new InvalidAcquisition('Advisory history unavailable');
    const visibleHistory = (this.#advice.get(inquiry) ?? []).filter(value => visible(domain, value.domain));
    // Several affected entries can be published together. A position alone
    // cannot resume inside such a publication.
    const index = typeof after === 'number' ? -1 : visibleHistory.findIndex(value => value.id === after);
    if (typeof after === 'number' ? !Number.isSafeInteger(after) || after < 0 : index < 0) {
      throw new InvalidAcquisition('Invalid advisory history continuation');
    }
    const page = bounded(typeof after === 'number' ? visibleHistory.filter(value => value.position > after)
      : visibleHistory.slice(index + 1), limit);
    const entries = page.entries.map(advisory => {
      const disposition = this.#responses.get(advisory.id) ?? null;
      const assessment = disposition?.assessment && this.ledger.assessments(inquiry).find(value => value.id === disposition.assessment);
      // An assessment can dispose of unrelated objections and make other
      // revisions. Its change list establishes no causal link to one response.
      return { advisory, disposition, changesInDisposingAssessment: assessment?.values.flatMap(field => field.changes) ?? [] };
    });
    return this.ledger.capture({ entries, remaining: page.remaining, next: page.remaining ? entries.at(-1)!.advisory.id : null });
  }

  unreviewed(handle: ProductionHandle, inquiry: QueryResultId) {
    const seen = new Set(this.#reviewed.get(handle)?.map(value => value.id));
    return this.outstanding(inquiry).some(value => !seen.has(value.id));
  }

  review(handle: ProductionHandle, inquiry: QueryResultId, changesOnly = false) {
    const previous = this.#reviewed.get(handle) ?? [];
    const pending = this.ledger.capture(this.outstanding(inquiry));
    this.#reviewed.set(handle, pending);
    if (!changesOnly) return pending;
    const seen = new Set(previous.map(value => value.id));
    return pending.filter(value => !seen.has(value.id));
  }

  // Optional exploration may reveal downstream or historical work as guidance.
  // This choice never reclassifies a supporting receipt already delivered.
  role(handle: ProductionHandle, target: Advice['target']) {
    const exact = 'investigram' in target;
    const definition = exact ? this.ledger.entryAttribute(target) : this.ledger.attribute(target.informand, target.attribute);
    const inquiry = definition.maintainer;
    if (!inquiry || !visible(handle.domain, definition.domain) || !this.#eligible(handle, inquiry)) return 'guidance';
    if (exact && !this.#field(this.ledger.assessment(inquiry), target)) return 'guidance';
    return 'support';
  }

  readonly #attributions = new WeakMap<Assessment, Map<string, Attribution>>();

  citations(assessment: Assessment, entry: AssociationAddress, members = this.ledger.association(entry).declaration.members) {
    let index = this.#attributions.get(assessment);
    if (!index) {
      index = new Map(assessment.citations.map(value => [attributionKey(value.target), value]));
      this.#attributions.set(assessment, index);
    }
    const targets = [entry, ...members.flatMap(member => member.kind === 'item' ? [member.item] : [])];
    return targets.flatMap(target => index.get(attributionKey(target)) ?? []);
  }

  #field(assessment: Assessment | undefined, entry: AssociationAddress) {
    return assessment?.values.find(value => value.entries.some(address => addressKey(entry) === addressKey(address)));
  }

  #lastAssessment(inquiry: QueryResultId, entry: AssociationAddress) {
    return this.ledger.assessments(inquiry).findLast(value => this.#field(value, entry));
  }

  receivedInputs(handle: ProductionHandle) {
    const deliveries = handle.deliveries;
    const receipts = this.#received.get(handle)?.filter(value => deliveries[value.acquisition] === value.last) ?? [];
    return this.ledger.invocation(handle.invocation!).request.inputs?.every(input =>
      receipts.some(value => addressKey(value.target) === addressKey(input.target)
        && (input.kind === 'current' ? value.support : value.assessment === input.assessment
          && value.last.purposes.includes('fixed-examination')))) ?? true;
  }

  acquire(handle: ProductionHandle, target: Advice['target'], support: boolean, fixed?: RecordId) {
    const exact = 'investigram' in target;
    const definition = exact ? this.ledger.entryAttribute(target) : this.ledger.attribute(target.informand, target.attribute);
    if (!definition.maintainer || !visible(handle.domain, definition.domain)) throw new InvalidAcquisition('Assessment unavailable');
    const inquiry = definition.maintainer;
    if (fixed !== undefined && (exact || support)) throw new InvalidAcquisition('Fixed assessments require a binding and supply guidance only');
    const assessment = fixed !== undefined ? this.ledger.assessments(inquiry).find(value => value.id === fixed)
      : exact ? this.#lastAssessment(inquiry, target) : this.ledger.assessment(inquiry);
    if (exact && !assessment) throw new InvalidAcquisition('Entry unavailable through an assessment');
    if (support && (!assessment || this.ledger.assessment(inquiry) !== assessment || !this.#eligible(handle, inquiry))) {
      throw new InvalidAcquisition('Assessment unavailable for current support');
    }
    const field = assessment?.values.find(value => addressKey(value.target) === addressKey(binding(definition)));
    if (fixed !== undefined && !field) throw new InvalidAcquisition('Fixed assessment unavailable');
    const first = handle.deliveries.length;
    const material = handle.forPurposes([support ? 'support' : fixed !== undefined ? 'fixed-examination' : 'guidance'], () => {
      const attribute = handle.definition(definition.informand, definition.key, assessment?.id);
      const entries = (exact ? [target] : field?.entries ?? []).map(address =>
        handle.association(address, { content: true, ...(fixed !== undefined ? { fixed } : {}) }));
      const blocked = this.#blocked(inquiry);
      const path = blocked.filter(id => visible(handle.domain, this.ledger.invocation(this.ledger.result(id).origin).domain));
      return { attribute, assessment: assessment?.id ?? null, value: field ?? null, entries,
        ...(!support && assessment ? { citations: entries.flatMap(entry => this.citations(assessment, entry.address)) } : {}),
        path, restricted: path.length !== blocked.length };
    });
    const deliveries = handle.deliveries;
    const receipts = this.#received.get(handle) ?? [];
    receipts.push({ first, inquiry, target: this.ledger.capture(target), assessment: material.assessment, support,
      acquisition: deliveries.length - 1, last: deliveries.at(-1)! });
    this.#received.set(handle, receipts);
    return this.ledger.capture(material);
  }

  checkEntry(handle: ProductionHandle, entry: AssociationAddress, support: boolean, members: readonly Member[], fixed?: RecordId) {
    const inquiry = this.ledger.entryAttribute(entry).maintainer;
    if (support && fixed !== undefined) throw new InvalidAcquisition('Historical assessments cannot supply current support');
    const assessment = inquiry && (fixed !== undefined ? this.ledger.assessments(inquiry).find(value => value.id === fixed)
      : support ? this.ledger.assessment(inquiry) : this.#lastAssessment(inquiry, entry));
    const field = this.#field(assessment, entry);
    if (!inquiry || !assessment || !field || support && !this.#eligible(handle, inquiry)) {
      throw new InvalidAcquisition('An eligible current assessment is required for supporting access');
    }
    const { scope, grounds, limitations } = field;
    return { id: assessment.id, scope, grounds, limitations, citations: this.citations(assessment, entry, members) };
  }

  /** An open-ended inventory can gain a maintainer absent from every
   * receipt. Check the current population without treating an unseen value
   * as acquired. Historical inventories do not depend on current judgments. */
  *#inventoryBlockers(handle: ProductionHandle, deliveries: readonly Delivery[], since = 0) {
    const earlier = replaced(deliveries);
    for (let acquisition = since; acquisition < deliveries.length; acquisition++) {
      const delivery = deliveries[acquisition]!;
      if (delivery.kind !== 'scope' || !delivery.assessments || delivery.inventory !== 'current-only' || earlier.has(acquisition)) continue;
      const { scope } = delivery;
      if (scope.kind === 'result' || scope.role !== 'any') continue;
      const informand = scope.kind === 'entity' ? scope.entity : scope.object;
      const checked = new Set(delivery.assessments.map(input => input.inquiry));
      for (const definition of this.ledger.attributes(informand, delivery.domain)) {
        const inquiry = definition.maintainer!;
        if (checked.has(inquiry)) continue;
        checked.add(inquiry);
        if (this.#eligible(handle, inquiry)) continue;
        yield { kind: 'requires-reassessment-of-support', inquiry, acquisition,
          assessment: this.ledger.assessment(inquiry)?.id ?? null,
          reason: this.#blocked(inquiry).length ? 'automatic-settlement-not-implemented' : 'ineligible' } as const;
        break;
      }
    }
  }

  /** Only dispatched support is required. A pending response can still
   * be withheld, without losing sibling responses or their work. */
  unavailable(handle: ProductionHandle, since: number) {
    const deliveries = handle.deliveries;
    const unavailable = new Set<number>();
    for (const blocker of this.#inventoryBlockers(handle, deliveries, since)) unavailable.add(blocker.acquisition);
    for (const input of this.basis(handle, deliveries)) {
      if (input.acquisition < since) continue;
      if (!this.#eligible(handle, input.inquiry)
        || ('investigram' in input.target && !this.#successor(input.target))) unavailable.add(input.acquisition);
    }
    return unavailable;
  }

  withhold(handle: ProductionHandle, checkpoint: ReturnType<ProductionHandle['checkpoint']>, omitted: ReadonlySet<number>) {
    const positions = handle.withhold(checkpoint, omitted);
    const deliveries = handle.deliveries;
    const receipts = this.#received.get(handle) ?? [];
    this.#received.set(handle, receipts.flatMap(receipt => {
      if (receipt.acquisition < checkpoint.deliveries) return [receipt];
      const acquisition = positions.get(receipt.acquisition);
      if (acquisition === undefined || deliveries[acquisition] !== receipt.last) return [];
      return [{ ...receipt, first: positions.get(receipt.first)!, acquisition }];
    }));
    return positions;
  }

  #changes(handle: ProductionHandle, deliveries: readonly Delivery[]) {
    const inventory = this.ledger.status.inventoryChanges({ id: handle.id, deliveries });
    const changed = new Set(inventory.map(event => event.acquisition));
    const basis = this.basis(handle, deliveries);
    for (const input of basis) {
      if (!this.#eligible(handle, input.inquiry)) throw new SupportLost({ ...input, kind: 'requires-reassessment-of-support',
        reason: this.#blocked(input.inquiry).length ? 'automatic-settlement-not-implemented' : 'ineligible' });
      if (!equivalent(this.ledger, input)) changed.add(input.acquisition);
    }
    for (const blocker of this.#inventoryBlockers(handle, deliveries)) throw new SupportLost(blocker);
    return { changed, basis };
  }

  needsRefresh(handle: ProductionHandle, dispatched: number) {
    return this.#changes(handle, handle.deliveries.slice(0, dispatched)).changed.size > 0;
  }

  #successor(original: AssociationAddress, disclose?: (entry: AssociationAddress) => void) {
    const key = addressKey(binding(this.ledger.entryAttribute(original)));
    let entry = original;
    while (this.ledger.standing(entry).state === 'displaced') {
      disclose?.(entry);
      const successors = this.ledger.displacements(entry).filter(({ change }) =>
        this.ledger.declaration(change).operation === 'supersede'
        && addressKey(binding(this.ledger.entryAttribute(change))) === key);
      if (successors.length !== 1) return;
      entry = successors[0]!.change;
    }
    return entry;
  }

  #replacement(handle: ProductionHandle, input: SupportInput, context: unknown[]) {
    const disclose = (entry: AssociationAddress) => context.push(handle.forPurposes(['guidance'], () => handle.association(entry)));
    const target = input.target;
    if ('investigram' in target) {
      const successor = this.#successor(target, disclose);
      if (!successor) throw new SupportLost({ ...input, kind: 'requires-reassessment-of-support', reason: 'selection-unavailable' });
      return this.acquire(handle, successor, true);
    }
    const prior = this.ledger.assessments(input.inquiry).find(a => a.id === input.assessment)!;
    const field = prior.values.find(v => addressKey(v.target) === addressKey(target))!;
    for (const original of field.entries) this.#successor(original, disclose);
    return this.acquire(handle, target, true);
  }

  /** Keep earlier receipts intact. Only the linked acquisitions can
   * support a subsequent publication. The dialog owns dispatch rollback. */
  refresh(handle: ProductionHandle) {
    const deliveries = handle.deliveries;
    const { changed, basis } = this.#changes(handle, deliveries);
    const updates: { replaces: number[]; acquisition: number; context: unknown[]; value: unknown }[] = [];
    const populations = new Map<RecordId, number[]>();
    for (const index of changed) {
      const delivery = deliveries[index]!;
      if (delivery.kind !== 'scope' && delivery.kind !== 'attribute-catalogue' && delivery.kind !== 'discovery-scope') continue;
      const population = delivery.coverage?.population;
      const replaces = population && populations.get(population);
      if (replaces) replaces.push(index);
      else if (population) populations.set(population, [index]);
    }
    for (const index of changed) {
      const delivery = deliveries[index]!;
      const first = handle.deliveries.length;
      let value: unknown;
      const context: unknown[] = [];
      let replaces: number[];
      if (delivery.kind === 'scope' || delivery.kind === 'attribute-catalogue' || delivery.kind === 'discovery-scope') {
        replaces = delivery.coverage ? populations.get(delivery.coverage.population)! : [index];
        if (replaces[0] !== index) continue;
        value = delivery.kind === 'scope' ? handle.inventory(delivery.scope, delivery.inventory, {})
          : delivery.kind === 'attribute-catalogue' ? handle.catalogue(delivery.informand) : handle.discoverScope(delivery.scope);
      } else {
        const input = basis.find(value => value.acquisition === index)!;
        let start = index, end = index;
        const receipt = this.#received.get(handle)?.find(r => r.acquisition === index && r.last === delivery && r.support);
        if (receipt) start = receipt.first;
        else {
          while (deliveries[end + 1]?.kind === 'item') {
            const member = deliveries[end + 1]!;
            if (member.kind !== 'item' || !member.route || addressKey(member.route) !== addressKey(input.target)) break;
            end++;
          }
        }
        value = this.#replacement(handle, input, context);
        replaces = Array.from({ length: end - start + 1 }, (_, i) => start + i);
      }
      updates.push({ replaces, acquisition: handle.linkRefresh(replaces, first), context, value });
    }
    return updates;
  }

  checkSupport(handle: ProductionHandle) {
    const { changed, basis } = this.#changes(handle, handle.deliveries);
    if (!changed.size) return;
    const input = basis.find(receipt => changed.has(receipt.acquisition));
    if (input) throw new SupportLost({ ...input, kind: 'requires-reassessment-of-support', reason: 'assessment-changed' });
    throw new InvalidAcquisition('Reacquire changed supporting inventory');
  }

  prepare(handle: ProductionHandle, input: PublicationAdvice, origin: 'independent' | 'publication', ordinal = 0, resolveTag?: (value: unknown) => BookTagId): Advisory {
    const author = this.#author(handle, 'advisory', ordinal);
    record(input, resolveTag ? ['target', 'grounds', 'proposal', 'tag'] : ['target', 'grounds', 'proposal'], 'advice');
    const tag = input.tag === undefined ? undefined : resolveTag!(input.tag);
    const target = input.target;
    if (!target || typeof target !== 'object') throw new InvalidContribution('Expected advisory target');
    const exact = 'investigram' in target;
    record(target, exact ? ['investigram', 'declaration'] : ['informand', 'attribute'], 'target');
    const definition = exact ? this.ledger.entryAttribute(target) : this.ledger.attribute(target.informand, target.attribute);
    if (!definition.maintainer || handle.domain !== definition.domain) throw new UnauthorizedContribution('Advisory Domain unavailable');
    const recipient = definition.maintainer;
    const deliveries = handle.deliveries;
    // A whole assessment delivers its entries. The reverse requires a
    // separate receipt for the collection, even if every member was read.
    const receipt = exact ? handle.assessedEntry(target) : this.#attributeReceipt(handle, recipient, target, deliveries);
    if (!receipt) throw new UnauthorizedContribution('Acquire the advisory target through its assessment or unassessed binding');
    const { assessment, ranges } = receipt;
    const coverage = this.#coverage(ranges.flatMap(({ first, last }) => deliveries.slice(first, last + 1)));
    return this.ledger.capture({ ...author, target, recipient, origin, receipt: { ranges, ...coverage }, ...(tag ? { tag } : {}),
      acquisition: ranges.at(-1)!.last, assessment,
      grounds: text(input.grounds, 'advisory grounds'), ...(input.proposal === undefined ? {} : { proposal: text(input.proposal, 'advisory proposal') }) });
  }

  #attributeReceipt(handle: ProductionHandle, recipient: QueryResultId, target: EstablishmentAddress, deliveries: readonly Delivery[]) {
    const assessed = this.ledger.assessment(recipient);
    const read = this.#received.get(handle)?.findLast(value => value.inquiry === recipient
      && deliveries[value.acquisition] === value.last && addressKey(value.target) === addressKey(target)
      && (value.assessment !== null || !assessed));
    if (read) return { assessment: read.assessment, ranges: [{ first: read.first, last: read.acquisition }] };
    if (assessed) return;
    const index = deliveries.findLastIndex(delivery =>
      delivery.kind === 'definition' && delivery.informand === target.informand && delivery.attribute === target.attribute
      || delivery.kind === 'attribute-catalogue' && delivery.informand === target.informand && delivery.listed.includes(target.attribute)
        && !delivery.compact.includes(target.attribute));
    if (index >= 0) return { assessment: null, ranges: [{ first: index, last: index }] };
  }

  #coverage(deliveries: readonly Delivery[]) {
    const entries = entryReceipts(deliveries);
    const omitted: { entry: AssociationAddress; interpretation: string }[] = [];
    const excerpts: (ItemDelivery & { text: string })[] = [];
    const omittedMembers: { entry: AssociationAddress; member: Member }[] = [];
    for (const { entry, items, interpretations } of entries.values()) {
      const declaration = this.ledger.association(entry).declaration;
      for (const interpretation of omittedInterpretations(declaration, interpretations)) omitted.push({ entry, interpretation });
      for (const member of declaration.members) {
        const item = member.kind === 'item' && items.get(itemKey(member.item));
        if (!item) omittedMembers.push({ entry, member });
        else if (item.excerpt) excerpts.push({ ...item,
          text: JSON.stringify(this.ledger.item(item.item).body).slice(0, item.excerpt.deliveredCharacters) });
      }
    }
    return { excerpts, omittedMembers, omittedInterpretations: omitted };
  }

  placement(handle: ProductionHandle, recipient: QueryResultId, change: import('./model.js').DeclarationAddress, ordinal: number): Advisory {
    return this.ledger.capture({ ...this.#author(handle, 'placement-advisory', ordinal), recipient,
      origin: 'host', event: { rule: 'placement', change }, acquisition: null, assessment: this.ledger.assessment(recipient)?.id ?? null,
      target: { informand: recipient, attribute: 'answers' }, grounds: 'The placement of this page changed. Review its treatment and navigation.' });
  }

  register(advisory: Advisory) {
    const history = this.#advice.get(advisory.recipient) ?? [];
    history.push(advisory);
    this.#advice.set(advisory.recipient, history);
    const operation = this.ledger.invocation(this.ledger.result(advisory.recipient).origin).request.operation;
    if (operation.startsWith('method/')) this.#responses.set(advisory.id, this.ledger.capture({
      advisory: advisory.id, outcome: 'reject', position: advisory.position, assessment: null, production: null,
      reason: 'The fixed method ' + operation + ' cannot adjudicate this objection. Examine the provider findings and their limitations.' }));
    return { advisory, disposition: this.#responses.get(advisory.id) ?? null };
  }

  responses(handle: ProductionHandle, inquiry: QueryResultId, submitted: unknown, gap: (message: string) => void): Response[] {
    const pending = new Set(this.outstanding(inquiry).map(advisory => advisory.id));
    for (const id of pending) if (!this.#reviewed.get(handle)?.some(value => value.id === id)) gap('Review newly received advisory ' + id);
    const responses = list(submitted ?? [], 'advisory dispositions').map(input => {
      const raw = record(input, ['advisory', 'outcome', 'reason'], 'disposition');
      const advisory = text(raw.advisory, 'advisory') as RecordId;
      if (!pending.delete(advisory)) throw new UnauthorizedContribution('Expected a pending advisory for this inquiry');
      if (typeof raw.outcome !== 'string' || !['accept', 'partial', 'reject', 'inapplicable'].includes(raw.outcome)) throw new InvalidContribution('Expected advisory disposition');
      return { advisory, outcome: raw.outcome as Response['outcome'], reason: text(raw.reason, 'disposition reason') };
    });
    if (pending.size) gap('Missing advisory disposition');
    return responses;
  }

  resolve(assessment: Assessment) {
    for (const response of assessment.responses) this.#responses.set(response.advisory, this.ledger.capture({
      ...response, assessment: assessment.id, production: assessment.production, position: assessment.position }));
  }
}
