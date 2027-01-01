import { canonical, recordId } from '../identity.js';
import type { RecordId, SessionId } from '../records.js';
import type { Attribute, Informand } from './attributes.js';
import type { AssociationAddress, DeclarationAddress, EntityId, InvestigationDomain, InvestigramId, InvocationId, ItemAddress, MetadataAddress, ProductionId, QueryResultId, SelectionScope } from './model.js';
import { InvalidAcquisition } from './model.js';

export const maximumPageEntries = 256;
export const pageCharacters = 48_000;
const startupCatalogueCharacters = 96_000;

export function catalogueDefinition(value: Attribute, length = JSON.stringify(value).length) {
  if (length <= pageCharacters) return value;
  return { key: value.key, type: value.type, label: value.label.slice(0, 128),
    omitted: 'Only a label prefix and locator fit. Request the exact definition separately. Delivery bounds still apply.' };
}

// Prefer the shortest resulting prefix, breaking ties in startup order. A short or
// page-limited catalogue drops out, leaving room for the others. A large
// next definition cannot block smaller ones that still fit.
export function startupCatalogueLimits(entities: readonly EntityId[], visible: (id: EntityId) => readonly Attribute[]) {
  // The individual page bounds suffice for one or two Entities.
  if (entities.length * pageCharacters <= startupCatalogueCharacters) return;
  const limits = new Map<EntityId, number>();
  function* prefixes(entity: EntityId) {
    const definitions = visible(entity);
    let size = 0;
    for (let i = 0; i < Math.min(definitions.length, maximumPageEntries); i++) {
      const definition = definitions[i]!;
      const length = JSON.stringify(definition).length;
      if (i === 0 && length > pageCharacters) {
        const compact = JSON.stringify(catalogueDefinition(definition, length)).length + 1;
        yield { entity, count: 1, cost: compact, size: compact };
        return;
      }
      const cost = Math.min(length + 1, pageCharacters);
      size += cost;
      if (size > pageCharacters) return;
      yield { entity, count: i + 1, cost, size };
    }
  }
  const pages = entities.map(entity => {
    limits.set(entity, 0);
    const entries = prefixes(entity);
    return { entries, next: entries.next() };
  });
  let remaining = startupCatalogueCharacters;
  for (;;) {
    let smallest;
    for (const page of pages) {
      if (page.next.done || page.next.value.cost > remaining) continue;
      const entry = page.next.value;
      if (!smallest || entry.size < smallest.entry.size) smallest = { page, entry };
    }
    if (!smallest) return limits;
    const { entity, count, cost } = smallest.entry;
    limits.set(entity, count);
    remaining -= cost;
    smallest.page.next = smallest.page.entries.next();
  }
}

export interface PageRequest { readonly limit?: number; readonly continuation?: string }
export interface Coverage {
  readonly population: RecordId;
  readonly capturedAt: number;
  readonly offset: number;
  readonly total: number;
  readonly next: string | null;
  readonly complete: boolean;
}
export interface InventoryCoverage extends Coverage {
  /** A single address at this offset could not be delivered, even on its own. */
  readonly omitted?: string;
}
/** Addresses only. Each request acquires one part under the original examination. */
export type PartRequest =
  | { readonly kind: 'examine-item'; readonly item: ItemAddress; readonly excerptCharacters?: number }
  | { readonly kind: 'examine-entry'; readonly entry: AssociationAddress; readonly interpretation?: string; readonly content?: boolean }
  | { readonly kind: 'examine-declaration'; readonly declaration: DeclarationAddress }
  | { readonly kind: 'examine-definition'; readonly informand: Informand; readonly attribute: string }
  | { readonly kind: 'examine-metadata'; readonly address: MetadataAddress };

export type HistoryScope =
  | { readonly kind: 'executions'; readonly inquiry: QueryResultId }
  | { readonly kind: 'assessments'; readonly entry: AssociationAddress };
export type HistoryEntry =
  | { readonly kind: 'outcome'; readonly production: ProductionId; readonly invocation: InvocationId;
      readonly concluded: number; readonly outcome: string; readonly failure?: string }
  | { readonly kind: 'assessment'; readonly assessment: RecordId; readonly inquiry: QueryResultId;
      readonly position: number; readonly production: ProductionId };

interface Populations {
  history: { scope: HistoryScope; entry: HistoryEntry };
  parts: { scope: InvestigramId; entry: PartRequest };
  catalogue: { scope: Informand; entry: Attribute };
  inventory: { scope: { scope: SelectionScope; inventory: 'current-only' | 'all-history' }; entry: AssociationAddress };
}

/** A cursor addresses a frozen visible population, never a query against today's standing. */
export class AcquisitionPages<K extends keyof Populations> {
  readonly #pages = new Map<string, { population: RecordId; position: number; fromStart: boolean; entries: readonly Populations[K]['entry'][]; request: string }>();
  constructor(private readonly session: SessionId, private readonly production: ProductionId, private readonly kind: K) {}

  clear(): void { this.#pages.clear(); }

  page(scope: Populations[K]['scope'], domain: InvestigationDomain, position: number,
    options: PageRequest, select: () => readonly Populations[K]['entry'][], startupLimit?: number, role?: string) {
    const requested = options.limit ?? 32;
    if (!Number.isSafeInteger(requested) || requested < 1 || requested > maximumPageEntries) throw new InvalidAcquisition(`Page size must be an integer between 1 and ${maximumPageEntries}`);
    // Only the host can defer the entire first page. A continuation
    // from offset zero then reads the same frozen population normally.
    if (startupLimit !== undefined && (options.continuation !== undefined || !Number.isSafeInteger(startupLimit) || startupLimit < 0)) {
      throw new InvalidAcquisition('Invalid startup page limit');
    }
    const limit = Math.min(requested, startupLimit ?? requested);
    const request = canonical(role ? [scope, domain, role] : [scope, domain]);
    // Identical visible populations share an identity. Only the continuation
    // belongs to this open production.
    let key: string, offset = 0, page;
    if (options.continuation === undefined) {
      // Concluding an unsuccessful attempt need not advance the ledger's
      // publication position. Keep distinct captures at that position.
      const history = this.kind === 'history' ? select() : undefined;
      const population = recordId(this.session, this.kind + '-population', history ? [request, position, history] : [request, position]);
      key = recordId(this.session, this.kind + '-pages', [this.production, population]);
      page = this.#pages.get(key) ?? { population, request, position, fromStart: limit === 0, entries: Object.freeze([...(history ?? select())]) };
    } else {
      const cursor = /^(.*)@(0|[1-9]\d*)$/.exec(options.continuation);
      if (!cursor) throw new InvalidAcquisition('Invalid continuation');
      key = cursor[1]!;
      offset = Number(cursor[2]);
      page = this.#pages.get(key);
      if (offset === 0 && !page?.fromStart) throw new InvalidAcquisition('Invalid continuation');
    }
    if (!page || page.request !== request || !Number.isSafeInteger(offset) || offset && offset >= page.entries.length) {
      throw new InvalidAcquisition('Continuation unavailable for this scope and Domain');
    }
    // Leave space for the qualification and envelope. An individually
    // oversized entry is handled by the delivery boundary, never skipped.
    const total = page.entries.length;
    let end = offset, characters = 0;
    while (end < total && end - offset < limit) {
      characters += JSON.stringify(page.entries[end]).length + 1;
      if (end > offset && characters > pageCharacters) break;
      end++;
    }
    if (offset === 0 && end < total) this.#pages.set(key, page);
    return { population: page.population, capturedAt: page.position, offset, total, complete: offset === 0 && end === total,
      next: end < total ? key + '@' + end : null, entries: page.entries.slice(offset, end) };
  }
}
