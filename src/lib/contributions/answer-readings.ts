import { addressKey, InvalidContribution, itemKey } from './model.js';
import type { AnswerInterpretation, AssociationAddress, Declaration, ItemAddress } from './model.js';

export type ReadingPath = readonly { address: AssociationAddress; reading: AnswerInterpretation }[];

/** Walk the finite member graph of a staged or captured answer. Each nested
 * interpretation inherits the enclosing selection, including ungrouped
 * uses. Sibling groups contribute separate readings, never a cross product. */
export function* answerReadings(root: AssociationAddress, resolve: (address: AssociationAddress) => Declaration,
  mode: 'interpretations' | 'combined' | 'direct' = 'interpretations') {
  const entry = (address: AssociationAddress) => {
    const value = resolve(address);
    if (value.operation === 'withdraw') throw new InvalidContribution('A withdrawal cannot be an answer member.');
    return value;
  };
  const pending = [{ address: root, path: [] as ReadingPath,
    uses: new Map<string, AssociationAddress>(), items: new Map<string, ItemAddress>() }];
  for (const current of pending) {
    const { address } = current;
    const declaration = entry(address);
    const readings = mode === 'interpretations' ? declaration.interpretations : undefined;
    for (const reading of readings ?? [null]) {
      const path = reading ? [...current.path, { address, reading }] : current.path;
      const uses = new Map(current.uses).set(addressKey(address), address);
      const items = new Map(current.items);
      const nested = new Map<string, AssociationAddress>();
      const queue = [...(reading ?? declaration).members];
      for (const member of queue) {
        if (member.kind === 'item') { items.set(itemKey(member.item), member.item); continue; }
        const key = addressKey(member.association);
        if (mode === 'direct' || uses.has(key) || nested.has(key)) continue;
        const child = entry(member.association);
        if (mode === 'interpretations' && child.interpretations) nested.set(key, member.association);
        else { uses.set(key, member.association); queue.push(...child.members); }
      }
      for (const child of nested.values()) pending.push({ address: child, path, uses, items });
      if (!nested.size) yield { path, uses, items };
    }
  }
}
