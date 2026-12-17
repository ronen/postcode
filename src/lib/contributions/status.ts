import type { Informand } from './attributes.js';
import type { EstablishmentAddress } from './model.js';
import { AssociationCauses } from './association-causes.js';
import type { AssociationRoute } from './association-causes.js';
import type { DiscoveryScope, RegistrationAddress, RegistrationEvent } from './discovery.js';
import { compare, methods } from '../identity.js';
import { freezeOwned } from '../immutable.js';
import type { ContributionLedger } from './ledger.js';
import type { AssociationAddress, ChangeAddress, Declaration, DeclarationAddress, Delivery, InvestigramId, MetadataAddress, ProductionId, SelectionScope } from './model.js';
import { addressKey } from './model.js';

/** An association is displaced once an accepted supersession or withdrawal targets it; otherwise it is standing. */
export interface Standing { readonly state: 'standing' | 'displaced'; readonly displacedBy: readonly DeclarationAddress[] }

/** How a recorded change reached the status bearer. Proximal references; not an enumeration of every path. */
export type CauseRoute =
  | { readonly kind: 'attribute-catalogue'; readonly informand: Informand }
  | { readonly kind: 'discovery-scope'; readonly scope: DiscoveryScope; readonly effect: 'addition' | 'removal' }
  /** Later displacement of an exact association use that was received. */
  | { readonly kind: 'exact'; readonly association: AssociationAddress }
  /** Later addition within, or removal from, an acquired inventory or selection scope. */
  | { readonly kind: 'scope'; readonly scope: SelectionScope; readonly effect: 'addition' | 'removal'; readonly association: AssociationAddress }
  /** A producing-context concern of supplied information's generating investigram. */
  | { readonly kind: 'inherited'; readonly from: InvestigramId }
  | AssociationRoute;

export type Cause = {
  readonly position: number;
  readonly routes: readonly CauseRoute[];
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
  /** Narrow causes carried by the use's fixed members and their declared dependencies. */
  readonly membership: readonly Cause[];
  /** Concerns of the declaring investigram's production. */
  readonly producing: readonly Cause[];
  /** Concerns of the producers of content referenced from other owners; not a global status on the item. */
  readonly content: readonly { readonly investigram: InvestigramId; readonly producing: readonly Cause[] }[];
  readonly inconsistencies: readonly MetadataAddress[];
}

type Pending = Map<string, { change: ChangeAddress; routes: Map<string, CauseRoute> }>;

export class ContributionStatus {
  readonly #ledger: ContributionLedger;
  #memoPosition = -1;
  readonly #memo = new Map<string, readonly Cause[]>();
  readonly #associations: AssociationCauses;
  constructor(ledger: ContributionLedger) {
    this.#ledger = ledger;
    this.#associations = new AssociationCauses(ledger);
  }
  /** Ongoing producers can gain or discard actual exposure without a new acceptance position. */
  invalidate(): void { this.#memo.clear(); }

  #finish(pending: Pending): readonly Cause[] {
    const ledger = this.#ledger;
    const position = (change: ChangeAddress) => 'informand' in change ? ledger.attribute(change.informand, change.attribute).position
      : 'registration' in change ? ledger.registration(change).position : ledger.declarationEntry(change).owner.position;
    return freezeOwned([...pending.values()].sort((a, b) => position(a.change) - position(b.change)
      || (!('investigram' in a.change) ? 'investigram' in b.change ? -1 : 0 : !('investigram' in b.change) ? 1 : ledger.declarationEntry(a.change).sequence - ledger.declarationEntry(b.change).sequence)).map(({ change, routes }): Cause => {
      const common = { position: position(change), routes: [...routes].sort(([a], [b]) => compare(a, b)).map(([, route]) => route) };
      if ('informand' in change) return { ...common, change, operation: 'establish', standing: null };
      if ('registration' in change) return { ...common, change, operation: 'register', event: ledger.registration(change), standing: null };
      const entry = ledger.declarationEntry(change);
      return { ...common, change, operation: entry.declaration.operation, standing: entry.declaration.operation === 'withdraw' ? null : ledger.standing(change) };
    }));
  }

  #membership(association: AssociationAddress, after: number, add: (change: DeclarationAddress, route: CauseRoute) => void): void {
    for (const cause of this.#associations.forUse(association)) {
      if (cause.position > after) for (const route of cause.routes.values()) add(cause.change, route);
    }
  }

  #derive(self: ProductionId, deliveries: readonly Delivery[], publishedAt = Infinity): readonly Cause[] {
    const ledger = this.#ledger, pending: Pending = new Map();
    // Exact disclosures and the producer's own changes count through the
    // publication boundary only. Later acquisitions cannot reach backwards.
    const noticed = new Set(deliveries.flatMap(delivery => (delivery.kind === 'establishment-notice' || delivery.kind === 'notice' || delivery.kind === 'registration-notice' ? [delivery.change]
      : delivery.kind === 'declaration' ? [delivery.declaration, ...delivery.causes]
      : delivery.kind === 'association' ? [delivery.association, ...delivery.disclosed, ...delivery.causes]
      : delivery.kind === 'item' || delivery.kind === 'metadata' ? delivery.causes : []).map(addressKey)));
    const add = (change: ChangeAddress, route: CauseRoute) => {
      const key = addressKey(change);
      const origin = 'registration' in change ? ledger.registration(change)
        : 'informand' in change ? ledger.attribute(change.informand, change.attribute) : ledger.declarationEntry(change).owner;
      if (noticed.has(key) || origin.production === self && origin.position <= publishedAt) return;
      const entry = pending.get(key) ?? { change, routes: new Map() };
      entry.routes.set(JSON.stringify(route), route); pending.set(key, entry);
    };
    const exact = (association: AssociationAddress, after: number) => {
      for (const displacement of ledger.displacements(association)) {
        if (displacement.position > after) add(displacement.change, { kind: 'exact', association });
      }
    };
    // A cause already accepted at delivery is known context, and cannot re-enter by this route.
    const inherit = (from: InvestigramId, after: number) => {
      const source = ledger.investigram(from).production;
      if (source === self) return;
      for (const cause of this.#producing(from)) if (cause.position > after) add(cause.change, { kind: 'inherited', from });
    };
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
          if (delivery.scope.kind === 'nodes-by-tag') {
            const tag = delivery.scope.tag;
            for (const object of ledger.bookObjects()) {
              if (object.kind !== 'page-node' && object.kind !== 'account-node') continue;
              for (const entry of ledger.associations({ kind: 'book-object', object: object.id, role: 'tag-assignment' }, 'all')) {
                if (entry.owner.position > delivery.coverage.capturedAt && entry.declaration.members.some(member => member.kind === 'item' && (ledger.item(member.item).body as { tag: string }).tag === tag)) add(entry.address, { kind: 'discovery-scope', scope: delivery.scope, effect: 'addition' });
              }
            }
            for (const association of delivery.assignments) for (const displacement of ledger.displacements(association)) if (displacement.position > delivery.coverage.capturedAt) add(displacement.change, { kind: 'discovery-scope', scope: delivery.scope, effect: 'removal' });
          }
          break;
        }
        case 'association':
          exact(delivery.association, delivery.position);
          this.#membership(delivery.association, delivery.position, add);
          inherit(delivery.association.investigram, delivery.position);
          break;
        case 'item':
          if (delivery.route) exact(delivery.route, delivery.position);
          inherit(delivery.item.investigram, delivery.position);
          break;
        case 'declaration': inherit(delivery.declaration.investigram, delivery.position); break;
        case 'metadata': inherit(delivery.address.investigram, delivery.position); break;
        case 'scope': {
          const capturedAt = delivery.coverage?.capturedAt ?? delivery.position;
          if (delivery.inventory === 'current-only' && delivery.scope.kind === 'entity' && delivery.scope.role === 'any') catalogue(delivery.scope.entity, delivery);
          for (const entry of ledger.associations(delivery.scope, 'all')) {
            if (entry.owner.position > capturedAt && (delivery.domain === 'book' || entry.declaration.domain === 'architecture')) add(entry.address, { kind: 'scope', scope: delivery.scope, effect: 'addition', association: entry.address });
          }
          // Membership of an all-history address inventory is unchanged by withdrawal.
          if (delivery.inventory === 'current-only') for (const selected of ledger.associations(delivery.scope, 'all')) {
            if (selected.owner.position > capturedAt || delivery.domain !== 'book' && selected.declaration.domain !== 'architecture') continue;
            const association = selected.address;
            const displacements = ledger.displacements(association);
            if (displacements.some(value => value.position <= capturedAt)) continue;
            for (const displacement of displacements) {
              if (displacement.position > capturedAt) add(displacement.change, { kind: 'scope', scope: delivery.scope, effect: 'removal', association });
            }
          }
          break;
        }
        // A notice or a discovery-only handle is not content exposure.
        case 'notice': case 'registration-notice': case 'restricted-concern-notice': case 'discovery': break;
      }
    }
    return this.#finish(pending);
  }

  /** Causes for the production's latest knowledge; earlier submissions have their own knowledge boundary. */
  production(id: ProductionId): readonly Cause[] {
    return this.#causes(id);
  }

  #producing(id: InvestigramId): readonly Cause[] {
    const owner = this.#ledger.investigram(id), production = this.#ledger.production(owner.production);
    const submission = production.submissions?.find(submission => submission.investigrams.includes(id));
    const partial = production.partial?.retained.some(item => item.investigram === id) ? production.partial : undefined;
    return this.#causes(production.id, partial?.deliveries ?? submission?.deliveries, owner.position);
  }

  #causes(id: ProductionId, knownThrough?: number, publishedAt = Infinity): readonly Cause[] {
    if (this.#memoPosition !== this.#ledger.position) { this.#memo.clear(); this.#memoPosition = this.#ledger.position; }
    const key = `${id}:${knownThrough ?? 'current'}:${publishedAt}`;
    let causes = this.#memo.get(key);
    if (!causes) { causes = this.#derive(id, this.#ledger.production(id).deliveries.slice(0, knownThrough), publishedAt); this.#memo.set(key, causes); }
    return causes;
  }

  /** For an open production: changes not yet known to it that would be causes if it submitted now. */
  pending(production: { readonly id: ProductionId; readonly deliveries: readonly Delivery[] }): readonly Cause[] {
    return this.#derive(production.id, production.deliveries);
  }

  investigram(id: InvestigramId): InvestigramStatus {
    const owner = this.#ledger.investigram(id);
    return freezeOwned({ investigram: id, method: methods.contributionStatus, position: this.#ledger.position,
      producing: this.#producing(owner.id), inconsistencies: [...this.#ledger.inconsistenciesWithin(id)] });
  }

  association(address: AssociationAddress): AssociationStatus {
    const ledger = this.#ledger, entry = ledger.association(address), pending: Pending = new Map();
    this.#membership(address, entry.owner.position, (change, route) => {
      const item = pending.get(addressKey(change)) ?? { change, routes: new Map() };
      item.routes.set(JSON.stringify(route), route); pending.set(addressKey(change), item);
    });
    const owners = [...new Set(entry.declaration.members.flatMap(member => member.kind === 'item' ? [member.item.investigram] : []))]
      .filter(owner => owner !== address.investigram);
    return freezeOwned({ address, method: methods.contributionStatus, position: ledger.position, standing: ledger.standing(address),
      membership: this.#finish(pending), producing: this.#producing(entry.owner.id),
      content: owners.map(investigram => ({ investigram, producing: this.#producing(investigram) })),
      inconsistencies: [...ledger.inconsistencies({ kind: 'association', association: address })] });
  }
}
