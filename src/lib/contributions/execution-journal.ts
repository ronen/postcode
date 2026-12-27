import { identityReference, recordId } from '../identity.js';
import type { RecordId } from '../records.js';
import { list, record, text } from './catalog.js';
import type { ContributionLedger } from './ledger.js';
import type { ProductionHandle } from './production.js';
import { addressKey, InvalidAcquisition, InvalidContribution, UnauthorizedContribution } from './model.js';
import type { AssociationAddress, ProductionFailure, Delivery, EstablishmentAddress, InvestigationDomain, ProductionId, QueryResultId } from './model.js';
import { equivalent, permitsSupport, replaced, settlement, type Obligation, type SupportInput } from './settlement.js';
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
export interface Advisory extends Authorship, Advice {
  readonly recipient: QueryResultId;
  readonly assessment: RecordId | null;
  readonly acquisition: number;
  readonly origin: 'independent' | 'publication';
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

  start(handle: ProductionHandle, inquiry: QueryResultId) {
    const active = this.#active.get(inquiry) ?? new Set<ProductionHandle>();
    active.add(handle);
    this.#active.set(inquiry, active);
  }

  finish(handle: ProductionHandle) {
    if (!handle.invocation) return;
    const inquiry = this.ledger.invocation(handle.invocation).result;
    const active = this.#active.get(inquiry);
    if (active?.delete(handle) && !active.size) this.#active.delete(inquiry);
  }

  /** Follow actual receipts, including whole empty values and uncited
   * acquisitions. Historical review and discovery have no supporting edge. */
  basis(handle: ProductionHandle): Assessment['support'] {
    if (!handle.invocation) return [];
    const deliveries = handle.deliveries;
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
      if (delivery.kind !== 'association' || !delivery.assessment) continue;
      const inquiry = this.ledger.entryAttribute(delivery.association).maintainer!;
      support.push({ inquiry, assessment: delivery.assessment, target: delivery.association, acquisition });
    }
    return support;
  }

  settlement(inquiry: QueryResultId) {
    return settlement(this.ledger, inquiry, id => {
      const work: Obligation[] = this.outstanding(id).map(value => ({ kind: 'advisory', advisory: value.id }));
      if (this.#active.has(id)) work.push({ kind: 'active' });
      return work;
    });
  }

  #blocked(inquiry: QueryResultId) {
    return this.settlement(inquiry).routes[0]?.path ?? [];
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
    if (!handle.invocation || !this.ledger.maintained) throw new UnauthorizedContribution('Expected an executing investigator');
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
    } else if (input.kind === 'book-survey' && this.ledger.invocation(handle.invocation!).request.operation === 'book-survey'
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

  source(domain: InvestigationDomain, id: RecordId) {
    const report = this.#reports.find(value => value.id === id && visible(domain, value.domain));
    if (report?.kind !== 'source-relevance') throw new InvalidAcquisition('Source report unavailable');
    return this.ledger.production(report.production).deliveries[report.acquisition]!;
  }

  outstanding(inquiry: QueryResultId) {
    return (this.#advice.get(inquiry) ?? []).filter(value => !this.#responses.has(value.id));
  }

  history(inquiry: QueryResultId, domain: InvestigationDomain, after = 0, limit?: number) {
    return bounded((this.#advice.get(inquiry) ?? []).filter(value => value.position > after && visible(domain, value.domain))
      .map(advisory => ({ advisory, disposition: this.#responses.get(advisory.id) ?? null })), limit);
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
    if (exact && !this.#field(inquiry, target)) return 'guidance';
    return 'support';
  }

  readonly #attributions = new WeakMap<Assessment, Map<string, Attribution>>();

  #citations(assessment: Assessment, entry: AssociationAddress) {
    let index = this.#attributions.get(assessment);
    if (!index) {
      index = new Map(assessment.citations.map(value => [attributionKey(value.target), value]));
      this.#attributions.set(assessment, index);
    }
    const members = this.ledger.association(entry).declaration.members;
    const targets = [entry, ...members.flatMap(member => member.kind === 'item' ? [member.item] : [])];
    return targets.flatMap(target => index.get(attributionKey(target)) ?? []);
  }

  #field(inquiry: QueryResultId, entry: AssociationAddress) {
    return this.ledger.assessment(inquiry)?.values.find(value => value.entries.some(address => addressKey(entry) === addressKey(address)));
  }

  acquire(handle: ProductionHandle, target: Advice['target'], support: boolean) {
    const exact = 'investigram' in target;
    const definition = exact ? this.ledger.entryAttribute(target) : this.ledger.attribute(target.informand, target.attribute);
    if (!definition.maintainer || !visible(handle.domain, definition.domain)) throw new InvalidAcquisition('Assessment unavailable');
    const inquiry = definition.maintainer;
    const assessment = exact ? this.ledger.assessments(inquiry).findLast(value =>
      value.values.some(field => field.entries.some(entry => addressKey(entry) === addressKey(target)))) : this.ledger.assessment(inquiry);
    if (exact && !assessment) throw new InvalidAcquisition('Entry unavailable through an assessment');
    if (support && (!assessment || this.ledger.assessment(inquiry) !== assessment || !this.#eligible(handle, inquiry))) {
      throw new InvalidAcquisition('Assessment unavailable for current support');
    }
    const field = assessment?.values.find(value => addressKey(value.target) === addressKey(binding(definition)));
    const first = handle.deliveries.length;
    const material = handle.forPurposes([support ? 'support' : 'guidance'], () => {
      const attribute = handle.definition(definition.informand, definition.key);
      const entries = (exact ? [target] : field?.entries ?? []).map(address => handle.association(address, { content: true }));
      const blocked = this.#blocked(inquiry);
      const path = blocked.filter(id => visible(handle.domain, this.ledger.invocation(this.ledger.result(id).origin).domain));
      return { attribute, assessment: assessment?.id ?? null, value: field ?? null, entries,
        ...(!support && assessment ? { citations: entries.flatMap(entry => this.#citations(assessment, entry.address)) } : {}),
        path, restricted: path.length !== blocked.length };
    });
    const deliveries = handle.deliveries;
    const receipts = this.#received.get(handle) ?? [];
    receipts.push({ first, inquiry, target: this.ledger.capture(target), assessment: material.assessment, support,
      acquisition: deliveries.length - 1, last: deliveries.at(-1)! });
    this.#received.set(handle, receipts);
    return this.ledger.capture(material);
  }

  checkEntry(handle: ProductionHandle, entry: AssociationAddress) {
    const inquiry = this.ledger.entryAttribute(entry).maintainer;
    const field = inquiry && this.#field(inquiry, entry);
    if (!inquiry || !field || !this.#eligible(handle, inquiry)) {
      throw new InvalidAcquisition('An eligible current assessment is required for supporting access');
    }
    const { scope, grounds, limitations } = field;
    const assessment = this.ledger.assessment(inquiry)!;
    return { id: assessment.id, scope, grounds, limitations, citations: this.#citations(assessment, entry) };
  }

  /** Re-resolve previously delivered selections before the next exchange.
   * Keep the earlier receipts intact. Only the linked acquisitions can
   * support a subsequent publication. The dialog owns dispatch rollback. */
  refresh(handle: ProductionHandle) {
    const deliveries = handle.deliveries;
    const updates: { replaces: number[]; acquisition: number; context: unknown[]; value: unknown }[] = [];
    const changed = new Set(this.ledger.status.inventoryChanges(handle).map(event => event.acquisition));
    const basis = this.basis(handle);
    for (const input of basis) {
      if (!this.#eligible(handle, input.inquiry)) throw new SupportLost({ ...input, kind: 'requires-reassessment-of-support',
        reason: this.#blocked(input.inquiry).length ? 'automatic-settlement-not-implemented' : 'ineligible' });
      if (!equivalent(this.ledger, input)) changed.add(input.acquisition);
    }
    for (const index of changed) {
      const delivery = deliveries[index]!;
      const first = handle.deliveries.length;
      let value: unknown;
      const context: unknown[] = [];
      let start = index, end = index;
      if (delivery.kind === 'scope') value = handle.inventory(delivery.scope, delivery.inventory);
      else if (delivery.kind === 'attribute-catalogue') {
        const page = handle.catalogue(delivery.informand);
        if (!page.complete) throw new InvalidAcquisition('Updated catalogue exceeds a single refresh page');
        value = page;
      } else if (delivery.kind === 'discovery-scope') {
        const page = handle.discoverScope(delivery.scope);
        if (!page.complete) throw new InvalidAcquisition('Updated inventory exceeds a single refresh page');
        value = page;
      } else {
        const input = basis.find(value => value.acquisition === index)!;
        const receipt = this.#received.get(handle)?.find(r => r.acquisition === index && r.last === delivery && r.support);
        if (receipt) start = receipt.first;
        else {
          while (deliveries[end + 1]?.kind === 'item') {
            const member = deliveries[end + 1]!;
            if (member.kind !== 'item' || !member.route || addressKey(member.route) !== addressKey(input.target)) break;
            end++;
          }
        }
        const target = input.target;
        let selection = target;
        const exact = 'investigram' in target;
        const definition = exact ? this.ledger.entryAttribute(target) : this.ledger.attribute(target.informand, target.attribute);
        const field = this.ledger.assessments(input.inquiry).find(a => a.id === input.assessment)!.values
          .find(v => addressKey(v.target) === addressKey(binding(definition)))!;
        for (const original of exact ? [target] : field.entries) {
          let entry = original;
          while (this.ledger.standing(entry).state === 'displaced') {
            const prior = handle.forPurposes(['guidance'], () => handle.association(entry));
            context.push(prior);
            const successors = prior.displacements.filter(change => change.declaration.operation === 'supersede'
              && addressKey(binding(this.ledger.entryAttribute(change.change))) === addressKey(field.target));
            if (successors.length !== 1) {
              if (exact) throw new SupportLost({ ...input, kind: 'requires-reassessment-of-support', reason: 'selection-unavailable' });
              break;
            }
            entry = successors[0]!.change;
          }
          if (exact) selection = entry;
        }
        value = this.acquire(handle, selection, true);
      }
      const replaces = Array.from({ length: end - start + 1 }, (_, i) => start + i);
      updates.push({ replaces, acquisition: handle.linkRefresh(replaces, first), context, value });
    }
    return updates;
  }

  checkSupport(handle: ProductionHandle) {
    if (this.ledger.status.inventoryChanges(handle).length) throw new InvalidAcquisition('Reacquire changed supporting inventory');
    for (const receipt of this.basis(handle)) {
      if (!equivalent(this.ledger, receipt) || !this.#eligible(handle, receipt.inquiry)) {
        throw new SupportLost({ ...receipt, kind: 'requires-reassessment-of-support',
          reason: this.#blocked(receipt.inquiry).length ? 'automatic-settlement-not-implemented' : 'assessment-changed' });
      }
    }
  }

  prepare(handle: ProductionHandle, input: Advice, origin: Advisory['origin'], ordinal = 0): Advisory {
    const author = this.#author(handle, 'advisory', ordinal);
    record(input, ['target', 'grounds', 'proposal'], 'advice');
    const target = input.target;
    if (!target || typeof target !== 'object') throw new InvalidContribution('Expected advisory target');
    const exact = 'investigram' in target;
    record(target, exact ? ['investigram', 'declaration'] : ['informand', 'attribute'], 'target');
    const definition = exact ? this.ledger.entryAttribute(target) : this.ledger.attribute(target.informand, target.attribute);
    if (!definition.maintainer || handle.domain !== definition.domain) throw new UnauthorizedContribution('Advisory Domain unavailable');
    const recipient = definition.maintainer;
    const deliveries = handle.deliveries;
    const receipt = this.#received.get(handle)?.findLast(value => addressKey(value.target) === addressKey(target)
      && deliveries[value.acquisition] === value.last && (exact || value.assessment !== null || !this.ledger.assessment(recipient)));
    const index = receipt?.acquisition ?? (!exact && !this.ledger.assessment(recipient) ? deliveries.findLastIndex(delivery =>
      delivery.kind === 'definition' && delivery.informand === target.informand && delivery.attribute === target.attribute
      || delivery.kind === 'attribute-catalogue' && delivery.informand === target.informand && delivery.listed.includes(target.attribute)
        && !delivery.compact.includes(target.attribute)) : -1);
    if (index < 0) throw new UnauthorizedContribution('Acquire the advisory target through its assessment or unassessed binding');
    return this.ledger.capture({ ...author, target, recipient, origin, acquisition: index, assessment: receipt?.assessment ?? null,
      grounds: text(input.grounds, 'advisory grounds'), ...(input.proposal === undefined ? {} : { proposal: text(input.proposal, 'advisory proposal') }) });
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
