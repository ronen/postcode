import { canonical, identityReference, methods, recordId } from '../identity.js';
import type { ExecutionJournal, Response } from './execution-journal.js';
import type { RecordId } from '../records.js';
import { list, record, text } from './catalog.js';
import type { Attribute } from './attributes.js';
import type { ContributionLedger } from './ledger.js';
import { addressKey, itemKey, InvalidContribution, UnauthorizedContribution } from './model.js';
import type { AssociationAddress, AssociationTarget, Delivery, EstablishmentAddress, Investigram, ItemAddress, ProductionId, QueryResultId, SubmissionProblem } from './model.js';
import type { ProductionHandle } from './production.js';

export interface Attribution {
  /** An item or the grounds of an entry, identified independently of its sources. */
  readonly target: ItemAddress | AssociationAddress;
  readonly evidence: readonly RecordId[];
  readonly support: readonly ItemAddress[];
}

export interface AssessmentProposal {
  /** Complete replacement lists for individual reviewed findings or grounds. */
  readonly citations?: readonly Attribution[];
  readonly previous: RecordId | null;
  readonly acknowledged: boolean;
  readonly reconsidered?: number;
  readonly responses?: readonly Response[];
  readonly values: readonly ValueProposal[];
}

interface Reasons {
  readonly scope: string;
  readonly grounds: string;
  readonly limitations: readonly string[];
}

type ValueProposal = {
  readonly target: EstablishmentAddress | { readonly local: string };
  readonly confirm: readonly AssociationAddress[];
} & (Reasons | { readonly reaffirm: string });

export interface Assessment {
  readonly id: RecordId;
  readonly citations: readonly Attribution[];
  readonly position: number;
  readonly inquiry: QueryResultId;
  readonly production: ProductionId;
  readonly previous: RecordId | null;
  readonly support: readonly import('./settlement.js').SupportInput[];
  readonly evaluation: RecordId | null;
  readonly responses: readonly Response[];
  readonly values: readonly (Reasons & {
    readonly confirm: readonly AssociationAddress[];
    readonly reaffirm?: string;
    readonly target: EstablishmentAddress;
    readonly entries: readonly AssociationAddress[];
    readonly changes: readonly AssociationAddress[];
  })[];
}

export function binding(definition: Attribute): EstablishmentAddress {
  return { informand: definition.informand, attribute: definition.key };
}

export function targetBinding(target: AssociationTarget): EstablishmentAddress {
  if (target.kind === 'entity') return { informand: target.entity, attribute: target.attribute };
  if (target.kind === 'result') return { informand: target.result, attribute: 'answers' };
  return { informand: target.object, attribute: target.role };
}

function exactEntry(value: unknown): AssociationAddress {
  const ref = record(value, ['investigram', 'declaration'], 'confirmed entry');
  return { investigram: text(ref.investigram, 'investigram') as AssociationAddress['investigram'],
    declaration: text(ref.declaration, 'declaration') };
}

function exactBinding(value: unknown, locals: ReadonlyMap<string, Attribute>): EstablishmentAddress {
  if (value && typeof value === 'object' && 'local' in value) {
    const name = text(record(value, ['local'], 'local binding').local, 'local attribute');
    const definition = locals.get(name);
    if (!definition) throw new InvalidContribution('Unknown local assessment binding');
    return binding(definition);
  }
  const ref = record(value, ['informand', 'attribute'], 'assessment binding');
  return { informand: text(ref.informand, 'informand') as EstablishmentAddress['informand'], attribute: text(ref.attribute, 'attribute') };
}

interface PendingReview {
  previous: RecordId | null;
  changes: string;
  body: string;
  offset: number;
}

/** One immutable publication per inquiry. Entry standing is derived by the ledger.
 * An assessment preserves the value at publication, including a justified empty value. */
export class AssessmentHistory {
  readonly #history = new Map<QueryResultId, Assessment[]>();
  readonly #reviews = new WeakMap<ProductionHandle, { inquiry: QueryResultId; previous: RecordId | null; changes: string; last: Delivery; deliveries: number }>();

  constructor(private readonly ledger: ContributionLedger, private readonly journal: ExecutionJournal) {}

  history(inquiry: QueryResultId): readonly Assessment[] { return [...(this.#history.get(inquiry) ?? [])]; }
  current(inquiry: QueryResultId) { return this.#history.get(inquiry)?.at(-1); }

  readonly #pending = new WeakMap<ProductionHandle, PendingReview>();

  changesSinceReview(handle: ProductionHandle, inquiry: QueryResultId) {
    const review = this.#reviews.get(handle);
    return !!review && review.changes !== canonical(this.journal.changes(inquiry));
  }

  // Page the entire qualified review, including prior attributions. A partial
  // delivery records just the delivered excerpt and never grants confirmation.
  update(handle: ProductionHandle, inquiry: QueryResultId, continuation?: number, preparePages?: (material: unknown) => void) {
    const previous = this.current(inquiry)?.id ?? null;
    const pending = this.#pending.get(handle);
    const changes = canonical(this.journal.changes(inquiry));
    if (pending?.previous === previous && pending.changes === changes) {
      if (continuation !== pending.offset) return { reviewContinuation: pending.offset };
      return this.#page(handle, inquiry, pending);
    }
    this.#pending.delete(handle);
    const review = this.#reviews.get(handle);
    if (!review || review.previous !== previous || review.changes !== changes || review.last !== handle.deliveries[review.deliveries - 1]) {
      const start = handle.checkpoint();
      const { acquisitions, ...material } = this.review(handle, inquiry);
      const body = JSON.stringify(material);
      if (body.length <= 160_000) return { review: { ...material, acquisitions } };
      // A transport that aliases references needs the structured material
      // before slicing. Only the page dispatched below counts as delivery.
      preparePages?.(material);
      handle.discard(start);
      this.#reviews.delete(handle);
      return this.#page(handle, inquiry, { body, previous, changes, offset: 0 });
    }
    const newAdvisories = this.journal.review(handle, inquiry, true);
    return newAdvisories.length ? { newAdvisories } : {};
  }

  #page(handle: ProductionHandle, inquiry: QueryResultId, pending: PendingReview) {
    const { previous, changes, body, offset } = pending;
    const excerpt = body.slice(offset, offset + 100_000);
    const next = offset + excerpt.length < body.length ? offset + excerpt.length : null;
    const reviewPage = { offset, excerpt, next, total: body.length };
    handle.reviewPage(reviewPage);
    if (next === null) {
      this.#pending.delete(handle);
      const deliveries = handle.deliveries;
      this.#reviews.set(handle, { inquiry, previous, changes, last: deliveries.at(-1)!, deliveries: deliveries.length });
    } else this.#pending.set(handle, { previous, changes, body, offset: next });
    return { reviewPage };
  }

  review(handle: ProductionHandle, inquiry: QueryResultId) {
    const assessment = this.current(inquiry) ?? null;
    const responsibilities = this.ledger.responsibilities(inquiry);
    const start = handle.checkpoint().deliveries;
    const material = handle.forPurposes(['historical-review'], () => {
      const definitions = responsibilities.map(value => handle.definition(value.informand, value.key));
      const pending = assessment?.values.flatMap(value => value.entries) ?? [];
      const seen = new Set<string>();
      const entries = [];
      for (const address of pending) {
        if (seen.has(addressKey(address))) continue;
        seen.add(addressKey(address));
        const entry = handle.association(address, { content: true });
        entries.push(entry);
        pending.push(...entry.undeliveredMembers);
      }
      const selected = new Set(entries.flatMap(entry => entry.content.map(item => itemKey(item.address))));
      const citedItems = assessment?.citations.flatMap(({ target }) =>
        'item' in target && !selected.has(itemKey(target)) ? [handle.item(target)] : []) ?? [];
      return { inquiry, changes: this.journal.changes(inquiry), assessment, definitions, entries, citedItems, advisories: this.journal.review(handle, inquiry) };
    });
    const deliveries = handle.deliveries;
    this.#reviews.set(handle, { inquiry, previous: assessment?.id ?? null, changes: canonical(material.changes),
      last: deliveries.at(-1)!, deliveries: deliveries.length });
    return this.ledger.capture({ ...material, acquisitions: handle.acquisitionsSince(start) });
  }

  prepare(handle: ProductionHandle, inquiry: QueryResultId, definitions: readonly Attribute[], locals: ReadonlyMap<string, Attribute>,
    owners: readonly Investigram[], proposal: unknown, problems: SubmissionProblem[],
    attributeCitations: (entries: readonly AssociationAddress[], replacements: unknown) => readonly Attribution[],
    policy?: { evaluation: RecordId; scope: string; limitations: readonly string[] }): Assessment | undefined {
    const prior = this.current(inquiry);
    const previous = prior?.id ?? null;
    const gap = (reason: string) => { problems.push({ kind: 'coverage', result: inquiry, reason }); };
    const byKey = new Map(definitions.map(definition => [addressKey(binding(definition)), definition]));
    const before = new Map(prior?.values.map(value => [addressKey(value.target), value]));
    const changes = new Map<string, AssociationAddress[]>(), added = new Map<string, AssociationAddress[]>();
    const displaced = new Set<string>();
    const include = (map: Map<string, AssociationAddress[]>, key: string, address: AssociationAddress) => {
      const entries = map.get(key) ?? [];
      entries.push(address);
      map.set(key, entries);
    };
    for (const owner of owners) for (const change of owner.declarations) {
      const address = { investigram: owner.id, declaration: change.key };
      const affected = new Set<string>();
      if (change.operation !== 'add') for (const old of change.displaces) {
        displaced.add(addressKey(old));
        affected.add(addressKey(binding(this.ledger.entryAttribute(old))));
      }
      if (change.operation !== 'withdraw') {
        const key = addressKey(targetBinding(change.target));
        affected.add(key);
        include(added, key, address);
      }
      for (const key of affected) {
        if (!byKey.has(key)) throw new UnauthorizedContribution('Change outside the assessing inquiry');
        include(changes, key, address);
      }
    }

    const remaining = (key: string) => (before.get(key)?.entries ?? []).filter(entry => !displaced.has(addressKey(entry)));
    if (policy) {
      // Only a validated host policy can supply the scope of a covered method pass.
      proposal = { previous, acknowledged: true, values: definitions.map(definition => {
        const target = binding(definition);
        return { target, confirm: remaining(addressKey(target)), scope: policy.scope, limitations: policy.limitations,
          grounds: definition.data.kind === 'answer' ? 'The maintained method attributes carry the result. No additional answer is needed.'
            : 'Apply the designated organizing policy to the findings on this evaluation basis.' };
      }) };
    } else {
      const review = this.#reviews.get(handle);
      if (!review || review.inquiry !== inquiry || review.previous !== previous
        || this.changesSinceReview(handle, inquiry) || review.last !== handle.deliveries[review.deliveries - 1]) {
        gap('Acquire complete review material for this inquiry before publication');
      }
    }
    if (proposal === undefined) {
      gap('Missing whole-inquiry assessment');
      // A shortfall can still retain independent items. Check their citations too.
      attributeCitations([], undefined);
      return;
    }
    const raw = record(proposal, ['previous', 'acknowledged', 'values', 'responses', 'citations', 'reconsidered'], 'assessment');
    const refresh = handle.deliveries.findLastIndex(value => value.kind === 'refresh');
    if (refresh >= 0 && raw.reconsidered !== refresh) gap('Reconsider all refreshed evidence through acquisition ' + refresh);
    if (handle.invocation && !this.journal.receivedInputs(handle)) gap('Acquire all required fixed and current assessment inputs before publication');
    const responses = this.journal.responses(handle, inquiry, raw.responses, gap);
    if (raw.previous !== previous) gap('Assessment must address the current prior publication');
    if (raw.acknowledged !== true) gap('Acknowledge eligible evidence and guidance roles');
    const values = list(raw.values, 'assessed values').map(input => {
      const value = record(input, ['target', 'scope', 'grounds', 'limitations', 'confirm', 'reaffirm'], 'attribute assessment');
      const target = exactBinding(value.target, locals), key = addressKey(target);
      if (!byKey.delete(key)) throw new UnauthorizedContribution('Duplicate or unauthorized assessment binding');
      const confirm = list(value.confirm, 'entry confirmations').map(exactEntry);
      const expected = new Set(remaining(key).map(addressKey));
      for (const address of confirm) {
        if (!expected.delete(addressKey(address))) throw new InvalidContribution('Only unchanged standing entries can be confirmed once');
      }
      if (expected.size) gap('Missing disposition for a standing entry on ' + target.attribute);
      if (value.reaffirm !== undefined) {
        const old = before.get(key);
        if (!old || changes.has(key) || ['scope', 'grounds', 'limitations'].some(field => field in value)) {
          throw new InvalidContribution('Reaffirm only a complete unchanged reviewed value without restating its reasons');
        }
        const { scope, grounds, limitations, entries } = old;
        return { target, confirm, scope, grounds, limitations, entries, changes: [], reaffirm: text(value.reaffirm, 'reason to reaffirm') };
      }
      return { target, confirm, scope: text(value.scope, 'assessment scope'), grounds: text(value.grounds, 'grounds for the resulting value'),
        limitations: list(value.limitations, 'limitations').map(reason => text(reason, 'limitation')),
        entries: [...remaining(key), ...added.get(key) ?? []], changes: changes.get(key) ?? [] };
    });
    for (const definition of byKey.values()) gap('Missing assessment of ' + definition.key);
    const citations = attributeCitations(values.flatMap(value => value.entries), raw.citations);
    const { session, position } = this.ledger;
    return this.ledger.capture({ id: recordId(session, 'assessment', [methods.maintainedContributions, identityReference(session, inquiry),
      identityReference(session, handle.id)]), position: position + 1, inquiry, production: handle.id, previous, responses, citations, support: this.journal.basis(handle),
      evaluation: policy?.evaluation ?? (handle.producer.mechanism === 'mechanical' ? prior?.evaluation ?? null : null), values });
  }

  publish(assessments: readonly Assessment[]) {
    for (const assessment of assessments) {
      const history = this.#history.get(assessment.inquiry) ?? [];
      this.journal.resolve(assessment);
      history.push(assessment);
      this.#history.set(assessment.inquiry, history);
    }
  }
}
