import { addressKey, itemKey } from './model.js';
import type { AssociationAddress, AssociationDeclaration, Delivery, MissingSelection } from './model.js';

type ItemDelivery = Extract<Delivery, { kind: 'item' }>;
interface EntryReceipt {
  readonly entry: AssociationAddress;
  readonly interpretations: Set<string | undefined>;
  readonly items: Map<string, ItemDelivery>;
}

/** The caller selects the eligible deliveries (for example current support
 * or one advisory's ranges). Keep items on their actual entry route. An
 * unfiltered entry includes all reading grounds, even without item bodies. */
export function entryReceipts(deliveries: readonly Delivery[]) {
  const entries = new Map<string, EntryReceipt>();
  for (const delivery of deliveries) {
    if (delivery.kind === 'association') {
      const entry = delivery.association, key = addressKey(entry);
      if (!entries.has(key)) entries.set(key, { entry, interpretations: new Set(), items: new Map() });
      entries.get(key)!.interpretations.add(delivery.interpretation);
    }
    if (delivery.kind !== 'item' || !delivery.route || delivery.component) continue;
    const items = entries.get(addressKey(delivery.route))?.items;
    if (!items) continue;
    const id = itemKey(delivery.item), prior = items.get(id);
    // Excerpts are prefixes. Keep the longest or the complete receipt.
    if (!prior || prior.excerpt && (!delivery.excerpt || delivery.excerpt.deliveredCharacters > prior.excerpt.deliveredCharacters)) {
      items.set(id, delivery);
    }
  }
  return entries;
}

export function omittedInterpretations(declaration: AssociationDeclaration, received: ReadonlySet<string | undefined>) {
  if (received.has(undefined)) return [];
  return declaration.interpretations?.flatMap(({ key }) => received.has(key) ? [] : [key]) ?? [];
}

/** A named reading selects only its members. A nested entry always selects
 * the whole use. Reading every member cannot substitute for reading the
 * interpretations themselves, even where their item sets are identical. */
export function missingSelection(receipts: ReadonlyMap<string, EntryReceipt>, root: AssociationAddress,
  resolve: (address: AssociationAddress) => AssociationDeclaration, interpretation?: string): MissingSelection | undefined {
  const queue = [root], seen = new Set<string>();
  for (const address of queue) {
    const key = addressKey(address);
    if (seen.has(key)) continue;
    seen.add(key);
    const receipt = receipts.get(key);
    if (!receipt) return { kind: 'entry', entry: address };
    const declaration = resolve(address);
    const selected = address === root ? interpretation : undefined;
    const reading = selected === undefined ? undefined : declaration.interpretations?.find(value => value.key === selected);
    const omitted = omittedInterpretations(declaration, receipt.interpretations);
    if (selected !== undefined && (!reading || omitted.includes(selected))) {
      return { kind: 'entry', entry: address, interpretation: selected };
    }
    if (selected === undefined && omitted.length) return { kind: 'entry', entry: address, interpretation: omitted[0]! };
    for (const member of (reading ?? declaration).members) {
      if (member.kind === 'association') queue.push(member.association);
      else if (receipt.items.get(itemKey(member.item))?.coverage !== 'complete') {
        return { kind: 'member', entry: address, item: member.item };
      }
    }
  }
}
