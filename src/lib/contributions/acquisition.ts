import { canonical, recordId } from '../identity.js';
import type { RecordId, SessionId } from '../records.js';
import type { Attribute, Informand } from './attributes.js';
import type { AssociationAddress, InvestigationDomain, SelectionScope } from './model.js';
import { InvalidAcquisition } from './model.js';

export interface PageRequest { readonly limit?: number; readonly continuation?: string }
export interface Coverage {
  readonly population: RecordId;
  readonly capturedAt: number;
  readonly offset: number;
  readonly total: number;
  readonly next: string | null;
  readonly complete: boolean;
}
interface Populations {
  catalogue: { scope: Informand; entry: Attribute };
  inventory: { scope: { scope: SelectionScope; inventory: 'current-only' | 'all-history' }; entry: AssociationAddress };
}

/** A cursor addresses a frozen visible population, never a query against today's standing. */
export class AcquisitionPages<K extends keyof Populations> {
  readonly #pages = new Map<string, { position: number; entries: readonly Populations[K]['entry'][]; request: string }>();
  constructor(private readonly session: SessionId, private readonly kind: K) {}

  page(scope: Populations[K]['scope'], domain: InvestigationDomain, position: number,
    options: PageRequest, select: () => readonly Populations[K]['entry'][]) {
    const limit = options.limit ?? 32;
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 256) throw new InvalidAcquisition('Page size must be an integer between 1 and 256');
    const request = canonical([scope, domain]);
    let population: RecordId, offset = 0;
    if (options.continuation !== undefined) {
      const cursor = /^(.*)@([1-9]\d*)$/.exec(options.continuation);
      if (!cursor) throw new InvalidAcquisition('Invalid continuation');
      population = cursor[1] as RecordId;
      offset = Number(cursor[2]);
    } else {
      population = recordId(this.session, this.kind + '-population', [request, position]);
      if (!this.#pages.has(population)) this.#pages.set(population, { request, position, entries: Object.freeze([...select()]) });
    }
    const page = this.#pages.get(population);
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
    return { population, capturedAt: page.position, offset, total, complete: offset === 0 && end === total,
      next: end < total ? population + '@' + end : null, entries: page.entries.slice(offset, end) };
  }
}
