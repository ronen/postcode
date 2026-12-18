import { canonical, recordId } from '../identity.js';
import type { RecordId, SessionId } from '../records.js';
import type { Attribute, Informand } from './attributes.js';
import type { AssociationAddress, DeclarationAddress, InvestigationDomain, InvestigramId, ItemAddress, MetadataAddress, ProductionId, SelectionScope } from './model.js';
import { InvalidAcquisition } from './model.js';

export const maximumPageEntries = 256;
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
  | { readonly kind: 'examine-entry'; readonly entry: AssociationAddress; readonly content?: boolean }
  | { readonly kind: 'examine-declaration'; readonly declaration: DeclarationAddress }
  | { readonly kind: 'examine-definition'; readonly informand: Informand; readonly attribute: string }
  | { readonly kind: 'examine-metadata'; readonly address: MetadataAddress };

interface Populations {
  parts: { scope: InvestigramId; entry: PartRequest };
  catalogue: { scope: Informand; entry: Attribute };
  inventory: { scope: { scope: SelectionScope; inventory: 'current-only' | 'all-history' }; entry: AssociationAddress };
}

/** A cursor addresses a frozen visible population, never a query against today's standing. */
export class AcquisitionPages<K extends keyof Populations> {
  readonly #pages = new Map<string, { population: RecordId; position: number; entries: readonly Populations[K]['entry'][]; request: string }>();
  constructor(private readonly session: SessionId, private readonly production: ProductionId, private readonly kind: K) {}

  clear(): void { this.#pages.clear(); }

  page(scope: Populations[K]['scope'], domain: InvestigationDomain, position: number,
    options: PageRequest, select: () => readonly Populations[K]['entry'][]) {
    const limit = options.limit ?? 32;
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > maximumPageEntries) throw new InvalidAcquisition(`Page size must be an integer between 1 and ${maximumPageEntries}`);
    const request = canonical([scope, domain]);
    // Identical visible populations share an identity. Only the continuation
    // belongs to this open production.
    let key: string, offset = 0, page;
    if (options.continuation === undefined) {
      const population = recordId(this.session, this.kind + '-population', [request, position]);
      key = recordId(this.session, this.kind + '-pages', [this.production, population]);
      page = this.#pages.get(key) ?? { population, request, position, entries: Object.freeze([...select()]) };
    } else {
      const cursor = /^(.*)@([1-9]\d*)$/.exec(options.continuation);
      if (!cursor) throw new InvalidAcquisition('Invalid continuation');
      key = cursor[1]!;
      offset = Number(cursor[2]);
      page = this.#pages.get(key);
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
      if (end > offset && characters > 48_000) break;
      end++;
    }
    if (offset === 0 && end < total) this.#pages.set(key, page);
    return { population: page.population, capturedAt: page.position, offset, total, complete: offset === 0 && end === total,
      next: end < total ? key + '@' + end : null, entries: page.entries.slice(offset, end) };
  }
}
