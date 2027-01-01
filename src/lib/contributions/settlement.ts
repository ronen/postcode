import { isBookSurvey } from './book-assessment.js';
import { canonical } from '../identity.js';
import type { RecordId } from '../records.js';
import type { Assessment } from './assessment.js';
import type { ContributionLedger } from './ledger.js';
import { addressKey } from './model.js';
import type { AssociationAddress, ChangeAddress, EstablishmentAddress, QueryResultId } from './model.js';

export function replaced(deliveries: readonly import('./model.js').Delivery[]) {
  return new Set(deliveries.flatMap(d => d.kind === 'refresh' ? d.replaces : []));
}

export interface SupportInput {
  readonly inquiry: QueryResultId;
  readonly assessment: RecordId;
  readonly target: AssociationAddress | EstablishmentAddress;
  readonly acquisition: number;
}
export type Obligation =
  | { readonly kind: 'missing-assessment' | 'active' }
  | { readonly kind: 'advisory'; readonly advisory: RecordId }
  | { readonly kind: 'inventory-changed'; readonly acquisition: number; readonly change: ChangeAddress }
  | { readonly kind: 'support-changed' | 'ineligible'; readonly input: SupportInput; readonly current: RecordId | null };

interface Node {
  readonly inquiry: QueryResultId;
  readonly assessment: Assessment | null;
  readonly local: readonly Obligation[];
  readonly inputs: readonly (SupportInput & { readonly applicable: RecordId | null })[];
}

/** Seed only from real origins. Traverse reverse edges once, so a cycle
 * cannot keep a warning alive when its last origin has been discharged. */
export function unsettled<T>(graph: ReadonlyMap<T, { readonly obligations: number; readonly sources: readonly T[] }>) {
  const consumers = new Map<T, T[]>(), work = new Set<T>();
  for (const [id, node] of graph) {
    if (node.obligations) work.add(id);
    for (const source of node.sources) {
      const list = consumers.get(source) ?? [];
      list.push(id);
      consumers.set(source, list);
    }
  }
  for (const source of work) for (const reader of consumers.get(source) ?? []) work.add(reader);
  return work;
}

/** A member selects one immutable use. A value selects the complete
 * membership, even when empty. Inspect every intervening publication
 * so a temporary addition cannot disappear between two status checks. */
export function equivalent(ledger: ContributionLedger, input: SupportInput) {
  const history = ledger.assessments(input.inquiry);
  const start = history.findIndex(value => value.id === input.assessment);
  if (start < 0) return false;
  const target = input.target;
  const exact = 'investigram' in target;
  const key = addressKey(target);
  let original: string | undefined;
  for (let i = start; i < history.length; i++) {
    const field = history[i]!.values.find(value => exact
      ? value.entries.some(entry => addressKey(entry) === key) : addressKey(value.target) === key);
    if (!field) return false;
    const selection = canonical([field.target, field.scope, field.grounds, field.limitations,
      exact ? target : field.entries.map(addressKey).sort()]);
    if (original !== undefined && original !== selection) return false;
    original = selection;
  }
  return true;
}

export function permitsSupport(ledger: ContributionLedger, recipient: QueryResultId, source: QueryResultId) {
  const from = ledger.invocation(ledger.result(source).origin);
  const to = ledger.invocation(ledger.result(recipient).origin);
  if (from.domain === 'architecture') return true;
  if (to.domain !== 'book') return false;
  if (isBookSurvey(to.request.operation)) return false;
  switch (to.request.operation) {
    case 'organizing-focus': case 'node-characterization': return from.request.operation === 'organizing-focus';
    default: return isBookSurvey(from.request.operation) || ['organizing-focus', 'node-characterization'].includes(from.request.operation);
  }
}

/** One immutable ledger position and set of active inquiries. Reuse
 * immediate routes across eligibility checks, reviews and full status. */
export class SettlementGraph {
  readonly #nodes = new Map<QueryResultId, Node>();
  readonly #settled = new Set<QueryResultId>();
  readonly position: number;

  constructor(private readonly ledger: ContributionLedger, private readonly obligations: (id: QueryResultId) => Obligation[]) {
    this.position = ledger.position;
  }

  node(inquiry: QueryResultId): Node {
    const known = this.#nodes.get(inquiry);
    if (known) return known;
    const ledger = this.ledger;
    ledger.result(inquiry);
    const assessment = ledger.assessment(inquiry) ?? null;
    const local = this.obligations(inquiry);
    if (!assessment) local.push({ kind: 'missing-assessment' });
    else {
      const production = ledger.production(assessment.production);
      for (const event of ledger.status.inventoryChanges(production)) local.push({ kind: 'inventory-changed', ...event });
    }
    const inputs = (assessment?.support ?? []).map(input => {
      const current = ledger.assessment(input.inquiry)?.id ?? null;
      if (!permitsSupport(ledger, inquiry, input.inquiry)) local.push({ kind: 'ineligible', input, current });
      else if (!equivalent(ledger, input)) local.push({ kind: 'support-changed', input, current });
      else return { ...input, applicable: current };
      return { ...input, applicable: null };
    });
    const node = { inquiry, assessment, local, inputs };
    this.#nodes.set(inquiry, node);
    return node;
  }

  /** An eligibility check needs just one blocking path. When no origin
   * exists, all visited inquiries (including cycles) are settled. */
  blocked(root: QueryResultId) {
    if (this.#settled.has(root)) return [];
    const pending = new Set([root]), parent = new Map<QueryResultId, QueryResultId>();
    for (const inquiry of pending) {
      const node = this.node(inquiry);
      if (node.local.length) return pathTo(inquiry, parent);
      for (const input of node.inputs) {
        if (pending.has(input.inquiry) || this.#settled.has(input.inquiry)) continue;
        pending.add(input.inquiry);
        parent.set(input.inquiry, inquiry);
      }
    }
    for (const id of pending) this.#settled.add(id);
    return [];
  }
}

function pathTo(origin: QueryResultId, parent: Map<QueryResultId, QueryResultId>) {
  const path = [origin];
  for (let cursor = parent.get(origin); cursor; cursor = parent.get(cursor)) path.push(cursor);
  return path.reverse();
}

export function settlement(view: SettlementGraph, root: QueryResultId) {
  const pending = new Set([root]), nodes = new Map<QueryResultId, Node>();
  const parent = new Map<QueryResultId, QueryResultId>();
  const graph = new Map<QueryResultId, { obligations: number; sources: QueryResultId[] }>();
  const routes: { origin: QueryResultId; path: QueryResultId[] }[] = [];
  for (const inquiry of pending) {
    const node = view.node(inquiry);
    const sources = node.inputs.flatMap(input => input.applicable ? [input.inquiry] : []);
    for (const source of sources) {
      if (!pending.has(source)) parent.set(source, inquiry);
      pending.add(source);
    }
    if (node.local.length) routes.push({ origin: inquiry, path: pathTo(inquiry, parent) });
    graph.set(inquiry, { obligations: node.local.length, sources });
    nodes.set(inquiry, node);
  }
  const blocked = unsettled(graph);
  const status = (id: QueryResultId) => blocked.has(id) ? 'unsettled' as const : 'settled' as const;
  return { inquiry: root, status: status(root), local: nodes.get(root)!.local, routes,
    basis: [...nodes.values()].map(node => ({ ...node, status: status(node.inquiry) })) };
}
export type Settlement = ReturnType<typeof settlement>;
