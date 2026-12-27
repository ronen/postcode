import { replaced } from './settlement.js';
import type { Informand } from './attributes.js';
import type { EstablishmentAddress } from './model.js';
import { AssociationCauses } from './association-causes.js';
import type { CauseEdges, CauseNode, RoutedChange } from './association-causes.js';
import type { RegistrationAddress, RegistrationEvent } from './discovery.js';
import { compare, methods } from '../identity.js';
import { freezeOwned } from '../immutable.js';
import type { AssociationEntry, ContributionLedger } from './ledger.js';
import type { ItemAddress, AssociationAddress, ChangeAddress, Declaration, DeclarationAddress, Delivery, InvestigramId, MetadataAddress, ProductionId, CauseRoute, EntryRoute } from './model.js';
import { addressKey, dependenciesFor } from './model.js';

/** An association is displaced once an accepted supersession or withdrawal targets it; otherwise it is standing. */
export interface Standing { readonly state: 'standing' | 'displaced'; readonly displacedBy: readonly DeclarationAddress[] }

export type Cause = {
  readonly position: number;
  readonly routes: readonly CauseRoute[];
  /** Present on a permitted cause when Domain rules hide some immediate routes. */
  readonly withheldRoutes?: number;
  readonly standing: Standing | null;
} & (
  | { readonly change: DeclarationAddress; readonly operation: Declaration['operation'] }
  | { readonly change: EstablishmentAddress; readonly operation: 'establish'; readonly standing: null }
  | { readonly change: RegistrationAddress; readonly operation: 'register'; readonly event: RegistrationEvent }
);

/**
 * Derived claims about recorded Session relationships under a versioned method. They
 * establish neither error nor reliance, and never mutate retained content or captures.
 */
export interface InvestigramStatus {
  readonly investigram: InvestigramId;
  readonly method: string;
  readonly position: number;
  /** Needs-reconsideration causes from the producer's actual inputs. */
  readonly producing: readonly Cause[];
  /** Inconsistency reports targeting this investigram's exact items or uses. */
  readonly inconsistencies: readonly MetadataAddress[];
}
export interface AssociationStatus {
  readonly address: AssociationAddress;
  readonly method: string;
  readonly position: number;
  readonly standing: Standing;
  /** Causes carried by the use's fixed members and their declared dependencies. */
  readonly membership: readonly Cause[];
  /** Causes of the declaring investigram's production. */
  readonly producing: readonly Cause[];
  readonly inconsistencies: readonly MetadataAddress[];
}

/** Exact disclosures account for direct effects only. An address in a listing is insufficient. */
function disclosedChanges(deliveries: readonly Delivery[]): Set<string> {
  return new Set(deliveries.flatMap(delivery => (delivery.kind === 'establishment-notice' || delivery.kind === 'notice' || delivery.kind === 'registration-notice' ? [delivery.change]
    : delivery.kind === 'declaration' ? [delivery.declaration, ...delivery.causes]
    : delivery.kind === 'association' ? [delivery.association, ...delivery.disclosed, ...delivery.causes]
    : delivery.kind === 'item' || delivery.kind === 'metadata' ? delivery.causes : []).map(addressKey)));
}

export class ContributionStatus {
  readonly #ledger: ContributionLedger;
  #graph?: AssociationCauses;
  readonly #displacements = new Map<string, ReturnType<ContributionLedger['displacements']>>();
  constructor(ledger: ContributionLedger) { this.#ledger = ledger; }

  #origin(change: ChangeAddress) {
    const ledger = this.#ledger;
    return 'informand' in change ? ledger.attribute(change.informand, change.attribute)
      : 'registration' in change ? ledger.registration(change) : ledger.declarationEntry(change).owner;
  }

  #derive(node: CauseNode): readonly Cause[] {
    const ledger = this.#ledger;
    const position = (change: ChangeAddress) => this.#origin(change).position;
    if (this.#graph?.position !== ledger.position) {
      this.#displacements.clear();
      this.#graph = new AssociationCauses(ledger.position, position);
    }
    const pending: Iterable<RoutedChange> = this.#graph.derive(node);
    return freezeOwned([...pending].sort((a, b) => position(a.change) - position(b.change)
      || (!('investigram' in a.change) ? 'investigram' in b.change ? -1 : compare(addressKey(a.change), addressKey(b.change)) : !('investigram' in b.change) ? 1 : ledger.declarationEntry(a.change).sequence - ledger.declarationEntry(b.change).sequence)).map(({ change, routes }): Cause => {
      const common = { position: position(change), routes: [...routes].sort(([a], [b]) => compare(a, b)).map(([, route]) => route) };
      if ('informand' in change) return { ...common, change, operation: 'establish', standing: null };
      if ('registration' in change) return { ...common, change, operation: 'register', event: ledger.registration(change), standing: null };
      const entry = ledger.declarationEntry(change);
      return { ...common, change, operation: entry.declaration.operation, standing: entry.declaration.operation === 'withdraw' ? null : ledger.standing(change) };
    }));
  }

  #changes(address: AssociationAddress) {
    const key = addressKey(address);
    let changes = this.#displacements.get(key);
    if (!changes) this.#displacements.set(key, changes = this.#ledger.displacements(address));
    return changes;
  }

  #publication(id: InvestigramId): CauseNode {
    const { production, position } = this.#ledger.investigram(id);
    return { key: `publication:${production}:${position}`, expand: edges => {
      const inputs = this.#ledger.publicationInputs(id);
      this.#inputs(edges, inputs.production, inputs.deliveries, inputs.position);
    } };
  }

  #membership(address: AssociationAddress): CauseNode {
    return { key: 'membership:' + addressKey(address), expand: edges => {
      const { declaration, owner } = this.#ledger.association(address);
      for (const member of declaration.members) {
        if (member.kind === 'association') this.#select(edges, { kind: 'membership', association: member.association }, owner.position);
        else this.#item(edges, member.item, owner.position);
      }
    } };
  }

  #item(edges: CauseEdges, item: ItemAddress, after: number, component?: string) {
    for (const dependency of dependenciesFor(this.#ledger.item(item), component)) {
      this.#select(edges, { kind: 'declared-dependency', item, association: dependency.association, meaning: dependency.meaning }, after);
    }
  }

  #follow(edges: CauseEdges, entry: AssociationEntry, route: CauseRoute, after: number, through?: number) {
    edges.follow(this.#membership(entry.address), route, after, through);
    edges.follow(this.#publication(entry.owner.id), route, after, through);
  }

  #select(edges: CauseEdges, route: EntryRoute, after: number) {
    const ledger = this.#ledger, entry = ledger.association(route.association);
    const target = entry.declaration.target;
    const definition = target.kind === 'result' ? ledger.attribute(target.result, 'answers')
      : target.kind === 'book-object' ? ledger.attribute(target.object, target.role) : ledger.attribute(target.entity, target.attribute);
    // The exact judgment stays selected even after displacement.
    for (const displacement of this.#changes(entry.address)) if (displacement.position > after) {
      edges.direct(displacement.change, route.kind === 'through-entry' ? { kind: 'exact', association: route.association } : route);
    }
    this.#follow(edges, entry, route, after);
    if (definition.type !== 'concern') return;
    const scope = target.kind === 'entity' ? { kind: 'entity' as const, entity: target.entity, attribute: target.attribute } : target;
    for (const other of ledger.associations(scope, 'all')) {
      if (addressKey(other.address) === addressKey(entry.address)) continue;
      const via = { ...route, via: other.address };
      this.#standing(edges, other, after, via, () => via);
    }
  }

  /** A value follows unselected members only while standing. Preserve events already
   * propagated before removal and account for the first removal just once. */
  #standing(edges: CauseEdges, entry: AssociationEntry, after: number, route: CauseRoute,
    effect: (kind: 'addition' | 'removal') => CauseRoute) {
    const end = this.#changes(entry.address)[0];
    if (end && end.position <= after) return;
    if (entry.owner.position > after) edges.direct(entry.address, effect('addition'));
    if (end) edges.direct(end.change, effect('removal'));
    this.#follow(edges, entry, route, Math.max(after, entry.owner.position), end?.position);
  }

  #inputs(graph: CauseEdges, self: ProductionId, deliveries: readonly Delivery[], publishedAt = Infinity) {
    const ledger = this.#ledger, noticed = disclosedChanges(deliveries);
    const add = (change: ChangeAddress, route: CauseRoute) => {
      const origin = this.#origin(change);
      if (noticed.has(addressKey(change)) || origin.production === self && origin.position <= publishedAt) return;
      graph.direct(change, route);
    };
    // Notice and prospective knowledge affect only the direct event. A
    // judgment acquired earlier can still need review because of that event.
    const edges = { direct: add, follow: graph.follow };
    const catalogue = (informand: Informand, delivery: Extract<Delivery, {kind: 'scope' | 'attribute-catalogue'}>) => {
      for (const value of ledger.attributes(informand, delivery.domain)) if (value.position > (delivery.coverage?.capturedAt ?? delivery.position)) {
        add({ informand, attribute: value.key }, { kind: 'attribute-catalogue', informand });
      }
    };
    for (const delivery of deliveries) {
      if (!delivery.purposes.includes('support')) continue;
      switch (delivery.kind) {
        case 'attribute-catalogue': catalogue(delivery.informand, delivery); break;
        case 'discovery-scope': {
          for (const event of ledger.registrations()) if (event.position > delivery.coverage.capturedAt && (delivery.domain === 'book' || event.domain === 'architecture') && ledger.discovery.matches(delivery.scope, event)) {
            add(event.address, { kind: 'discovery-scope', scope: delivery.scope, effect: 'addition' });
          }
          if (delivery.scope.kind === 'family-tags') {
            for (const tag of ledger.bookObjects()) {
              if (tag.kind !== 'book-tag' || ledger.attribute(tag.id, 'description').maintainer !== delivery.scope.focus) continue;
              const entries = ledger.associations({ kind: 'book-object', object: tag.id, role: 'description' }, 'all');
              const starts = new Set(entries.map(entry => entry.owner.position));
              const ends = new Set(entries.flatMap(entry => this.#changes(entry.address).map(value => value.position)));
              for (const entry of entries) {
                const start = entry.owner.position, end = this.#changes(entry.address)[0];
                if (start > delivery.coverage.capturedAt && !ends.has(start)) {
                  add(entry.address, { kind: 'discovery-scope', scope: delivery.scope, effect: 'addition' });
                }
                if (end && end.position > delivery.coverage.capturedAt && !starts.has(end.position)) {
                  add(end.change, { kind: 'discovery-scope', scope: delivery.scope, effect: 'removal' });
                }
              }
            }
          }
          if (delivery.scope.kind === 'nodes-by-tag') {
            const tag = delivery.scope.tag;
            for (const object of ledger.bookObjects()) {
              if (object.kind !== 'page-node' && object.kind !== 'account-node') continue;
              for (const entry of ledger.associations({ kind: 'book-object', object: object.id, role: 'tag-assignment' }, 'all')) {
                if (!entry.declaration.members.some(member => member.kind === 'item' && (ledger.item(member.item).body as { tag: string }).tag === tag)) continue;
                if (entry.owner.position > delivery.coverage.capturedAt) add(entry.address, { kind: 'discovery-scope', scope: delivery.scope, effect: 'addition' });
                const removal = this.#changes(entry.address)[0];
                if (removal && removal.position > delivery.coverage.capturedAt) add(removal.change, { kind: 'discovery-scope', scope: delivery.scope, effect: 'removal' });
              }
            }
          }
          break;
        }
        case 'association':
          this.#select(edges, { kind: 'through-entry', association: delivery.association }, delivery.position);
          break;
        case 'item':
          this.#item(edges, delivery.item, delivery.position, delivery.component);
          break;
        case 'declaration': case 'metadata': {
          const from = delivery.kind === 'metadata' ? delivery.address.investigram : delivery.declaration.investigram;
          edges.follow(this.#publication(from), { kind: 'inherited', from }, delivery.position);
          break;
        }
        case 'scope': {
          const capturedAt = delivery.coverage?.capturedAt ?? delivery.position;
          const scope = delivery.scope;
          if (delivery.inventory === 'current-only' && scope.kind === 'entity' && scope.role === 'any') catalogue(scope.entity, delivery);
          for (const entry of ledger.associations(scope, 'all')) {
            if (delivery.domain !== 'book' && entry.declaration.domain !== 'architecture') continue;
            const association = entry.address;
            const effect = (effect: 'addition' | 'removal') => ({ kind: 'scope' as const, scope, effect, association });
            if (delivery.inventory === 'current-only') this.#standing(edges, entry, capturedAt, { kind: 'value', scope, association }, effect);
            else {
              if (entry.owner.position > capturedAt) add(association, effect('addition'));
              const end = this.#changes(association)[0];
              if (ledger.maintained && end && end.position > capturedAt) add(end.change, effect('removal'));
            }
          }
          break;
        }
        // A notice or a discovery-only handle is not content exposure.
        case 'notice': case 'registration-notice': case 'restricted-concern-notice': case 'references': case 'discovery': break;
      }
    }
  }

  /** Inventory changes are local. Never import historical causes of
   * the listed owners into the current assessment's supporting basis. */
  inventoryChanges(production: { readonly id: ProductionId; readonly deliveries: readonly Delivery[] }) {
    if (this.#graph?.position !== this.#ledger.position) this.#displacements.clear();
    const events: { acquisition: number; change: ChangeAddress }[] = [];
    const earlier = replaced(production.deliveries);
    for (const [acquisition, delivery] of production.deliveries.entries()) {
      if (earlier.has(acquisition)) continue;
      if (delivery.kind !== 'scope' && delivery.kind !== 'attribute-catalogue' && delivery.kind !== 'discovery-scope') continue;
      this.#inputs({ direct: change => events.push({ acquisition, change }), follow() {} }, production.id, [delivery]);
    }
    return events;
  }

  /** The evolving execution is never memoized. Only immutable published prefixes are shared. */
  production(id: ProductionId): readonly Cause[] { return this.pending(this.#ledger.production(id)); }

  pending(production: { readonly id: ProductionId; readonly deliveries: readonly Delivery[] }): readonly Cause[] {
    return this.#derive({ expand: edges => this.#inputs(edges, production.id, production.deliveries) });
  }

  investigram(id: InvestigramId): InvestigramStatus {
    return freezeOwned({ investigram: id, method: methods.contributionStatus, position: this.#ledger.position,
      producing: this.#derive(this.#publication(id)), inconsistencies: [...this.#ledger.inconsistenciesWithin(id)] });
  }

  association(address: AssociationAddress): AssociationStatus {
    const ledger = this.#ledger;
    return freezeOwned({ address, method: methods.contributionStatus, position: ledger.position, standing: ledger.standing(address),
      membership: this.#derive(this.#membership(address)), producing: this.#derive(this.#publication(address.investigram)),
      inconsistencies: [...ledger.inconsistencies({ kind: 'association', association: address })] });
  }
}
