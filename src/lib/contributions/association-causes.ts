import type { ContributionLedger } from './ledger.js';
import { addressKey } from './model.js';
import type { AssociationAddress, DeclarationAddress, ItemAddress } from './model.js';

/** One immediate edge. Following its association's status reveals the next step of a nested cause. */
export type AssociationRoute =
  | { readonly kind: 'membership'; readonly association: AssociationAddress }
  | { readonly kind: 'declared-dependency'; readonly association: AssociationAddress; readonly item: ItemAddress; readonly meaning: string };

interface Displacement { readonly change: DeclarationAddress; readonly position: number }
interface RoutedChange extends Displacement { readonly routes: Map<string, AssociationRoute> }
type Changes = Map<string, RoutedChange>;

/** Only exact displacement events enter this graph. Actual producer exposure has its own derivation. */
export class AssociationCauses {
  #position = -1;
  readonly #memo = new Map<string, Changes>();
  constructor(private readonly ledger: ContributionLedger) {}

  forUse(address: AssociationAddress): Iterable<RoutedChange> {
    if (this.#position !== this.ledger.position) {
      this.#memo.clear();
      this.#position = this.ledger.position;
    }
    const root = addressKey(address), cached = this.#memo.get(root);
    if (cached) return cached.values();

    // Assemble uncached reachable uses once. A published use can lead to another use in
    // the same acceptance, including back to itself through declared dependencies.
    const nodes: AssociationAddress[] = [address], visited = new Set<string>();
    const parents = new Map<string, { key: string; position: number; route: AssociationRoute }[]>();
    const events: { key: string; displacement: Displacement }[] = [];
    for (let index = 0; index < nodes.length; index++) {
      const node = nodes[index]!, key = addressKey(node);
      if (visited.has(key)) continue;
      visited.add(key);
      for (const displacement of this.ledger.displacements(node)) events.push({ key, displacement });
      const known = this.#memo.get(key);
      if (known) {
        for (const displacement of known.values()) events.push({ key, displacement });
        continue;
      }
      const { declaration, owner } = this.ledger.association(node);
      this.#memo.set(key, new Map());
      const edge = (route: AssociationRoute) => {
        const target = addressKey(route.association);
        let incoming = parents.get(target);
        if (!incoming) {
          incoming = [];
          parents.set(target, incoming);
        }
        incoming.push({ key, position: owner.position, route });
        nodes.push(route.association);
      };
      for (const member of declaration.members) {
        if (member.kind === 'association') edge({ kind: 'membership', association: member.association });
        else for (const dependency of this.ledger.item(member.item).associationDependencies) {
          edge({ kind: 'declared-dependency', item: member.item, ...dependency });
        }
      }
    }

    // Each newly affected use forwards a given change once, even around a cycle. Other
    // incoming paths add their immediate routes without replaying downstream traversal.
    for (let index = 0; index < events.length; index++) {
      const { key, displacement } = events[index]!, causeKey = addressKey(displacement.change);
      for (const parent of parents.get(key) ?? []) {
        if (displacement.position <= parent.position) continue;
        const changes = this.#memo.get(parent.key)!;
        let cause = changes.get(causeKey);
        if (!cause) {
          cause = { change: displacement.change, position: displacement.position, routes: new Map() };
          changes.set(causeKey, cause);
          events.push({ key: parent.key, displacement });
        }
        cause.routes.set(JSON.stringify(parent.route), parent.route);
      }
    }
    return this.#memo.get(root)!.values();
  }
}
