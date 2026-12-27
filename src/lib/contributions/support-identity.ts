import { identityReference } from '../identity.js';
import type { SessionId, RecordId } from '../records.js';
import type { AnswerSupport } from './answer-support.js';
import type { InvestigramId } from './model.js';
import type { Cause, Standing } from './status.js';

/** Normalize exact support references and captured status, never source text. */
export function answerSupportIdentity(session: SessionId, support: AnswerSupport) {
  const ref = (id: RecordId) => identityReference(session, id);
  const address = <T extends { readonly investigram: InvestigramId }>(value: T) => ({ ...value, investigram: ref(value.investigram) });
  const standing = (value: Standing | null) => value && ({ ...value, displacedBy: value.displacedBy.map(address) });
  const scope = (value: import('./discovery.js').DiscoveryScope) => value.kind === 'relationships' ? { ...value, endpoint: ref(value.endpoint), other: value.other && ref(value.other) }
    : value.kind === 'family-tags' ? { ...value, focus: ref(value.focus) }
    : value.kind === 'nodes-by-tag' ? { ...value, tag: ref(value.tag) } : value;
  const event = (value: import('./discovery.js').RegistrationEvent) => ({ ...value, address: { registration: ref(value.address.registration) }, production: value.production && ref(value.production),
    subject: value.subject.kind === 'question' ? { ...value.subject, result: ref(value.subject.result) } : { ...value.subject, object: ref(value.subject.object) } });
  const cause = (value: Cause) => ({ ...value, ...(value.operation === 'register' ? { event: event(value.event) } : {}), change: value.operation === 'establish' ? { ...value.change, informand: ref(value.change.informand) } : value.operation === 'register' ? { registration: ref(value.change.registration) } : address(value.change), standing: standing(value.standing), routes: value.routes.map(route =>
    route.kind === 'attribute-catalogue' ? { ...route, informand: ref(route.informand) } : route.kind === 'discovery-scope' ? { ...route, scope: scope(route.scope) } : route.kind === 'inherited' ? { ...route, from: ref(route.from) } : { ...route, association: address(route.association),
      ...('via' in route && route.via ? { via: address(route.via) } : {}),
      ...(route.kind === 'declared-dependency' ? { item: address(route.item) } : {}),
      ...(route.kind === 'scope' || route.kind === 'value' ? { scope: { ...route.scope, ...(route.scope.kind === 'book-object' ? { object: ref(route.scope.object) } : route.scope.kind === 'entity' ? { entity: ref(route.scope.entity) } : { result: ref(route.scope.result) }) } } : {}) }) });
  // Exact immutable references identify source content and provenance. Only captured derived
  // status needs a value key; normalize its reference positions without rewriting ordinary text.
  return {
    establishments: support.establishments.map(value => value.maintainer ? [ref(value.informand), value.key, ref(value.maintainer)] : [ref(value.informand), value.key]),
    registrations: support.registrations.map(event),
    owners: support.owners.map(owner => ({ investigram: ref(owner.investigram), producing: owner.producing.map(cause) })),
    items: support.items.map(item => ({ address: address(item.address), identifyingNames: item.identifyingNames, inconsistencies: item.inconsistencies.map(address) })),
    uses: support.uses.map(use => ({ address: address(use.address),
      ...(use.attribution ? { assessment: ref(use.attribution.assessment) } : {}), status: { ...use.status, address: address(use.status.address),
      standing: standing(use.status.standing), membership: use.status.membership.map(cause), producing: use.status.producing.map(cause),
      inconsistencies: use.status.inconsistencies.map(address) } })),
    changes: support.changes.map(change => ({ address: address(change.address), standing: standing(change.standing) })),
    metadata: support.metadata.map(value => address(value.address)),
    bearers: support.bearers.map(value => ({ entity: ref(value.entity), identifications: value.identifications.map(address) })),
    // Resolved evidence is immutable support reachable through the exact item/declaration
    // owners above. Its capture may include operational exclusion metadata that does not
    // change the provider finding; it is retained in the payload, not a second answer key.
  };
}
