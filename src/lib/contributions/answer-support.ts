import type { Attribute } from './attributes.js';
import type { RegistrationEvent } from './discovery.js';
import { evidenceDelivery } from '../evidence-delivery.js';
import type { ProgramRecord, ProgramRecordStore } from '../records.js';
import type { ContributionLedger } from './ledger.js';
import type { IdentifyingName } from './catalog.js';
import { addressKey, itemKey } from './model.js';
import type { AssociationAddress, ContentItem, Declaration, DeclarationAddress, EntityId, FollowUpOption, Grounds, Illustration,
  InconsistencyReport, InvestigramId, ItemAddress, MetadataAddress, Producer, ProductionId, ProducerReport, Qualification } from './model.js';
import { originatingQuestion, publicationReport } from './production.js';
import type { OriginatingQuestion } from './production.js';
import type { AssociationStatus, Cause, Standing } from './status.js';

export interface AnswerOwner {
  readonly referents?: readonly import('./referents.js').Referent[];
  readonly investigram: InvestigramId;
  readonly producer: Producer;
  readonly production: ProductionId;
  readonly qualification: Qualification | null;
  readonly origin: OriginatingQuestion | null;
  readonly report: ProducerReport | null;
  readonly producing: readonly Cause[];
}
export interface AnswerUse {
  readonly attribution?: NonNullable<ReturnType<ContributionLedger['attribution']>>;
  readonly address: AssociationAddress;
  readonly declaration: Exclude<Declaration, { operation: 'withdraw' }>;
  readonly question: OriginatingQuestion | null;
  readonly status: Omit<AssociationStatus, 'position'>;
}
/** Fixed, resolved support. Links retain their exact meaning; inclusion is not selection or exposure. */
export interface AnswerSupport {
  readonly establishments: readonly Attribute[];
  readonly registrations: readonly RegistrationEvent[];
  readonly owners: readonly AnswerOwner[];
  readonly items: readonly { readonly address: ItemAddress; readonly item: ContentItem; readonly identifyingNames: readonly IdentifyingName[]; readonly inconsistencies: readonly MetadataAddress[] }[];
  readonly uses: readonly AnswerUse[];
  readonly changes: readonly { readonly address: DeclarationAddress; readonly declaration: Declaration; readonly standing: Standing | null }[];
  readonly metadata: readonly { readonly address: MetadataAddress; readonly value: FollowUpOption | Illustration | InconsistencyReport }[];
  readonly bearers: readonly { readonly entity: EntityId; readonly identifications: readonly AssociationAddress[] }[];
  readonly evidence: readonly ProgramRecord[];
}

/** Captures only selected paths and their necessary support, never the whole accumulating ledger. */
export function answerSupport(store: ProgramRecordStore, ledger: ContributionLedger) {
  const owners = new Map<InvestigramId, AnswerOwner>(), items = new Map<string, AnswerSupport['items'][number]>();
  const uses = new Map<string, AnswerUse>(), changes = new Map<string, AnswerSupport['changes'][number]>();
  const metadata = new Map<string, AnswerSupport['metadata'][number]>(), bearers = new Map<EntityId, AnswerSupport['bearers'][number]>();
  const establishments = new Map<string, Attribute>();
  const registrations = new Map<string, RegistrationEvent>();
  const evidence = new Set<ProgramRecord['id']>();
  const qualification = (value: Qualification | null) => value?.contexts.forEach(id => evidence.add(id));
  const grounds = (value: Grounds | null) => { value?.evidence.forEach(id => evidence.add(id)); value?.support.forEach(item); };
  const causes = (values: readonly Cause[]) => values.forEach(value => {
    if (value.operation === 'register') registrations.set(addressKey(value.change), value.event);
    else if (value.operation === 'establish') establishments.set(addressKey(value.change), ledger.attribute(value.change.informand, value.change.attribute));
    else change(value.change);
  });
  const assessed = new Set<InvestigramId>();
  function owner(id: InvestigramId, provenanceOnly = false): void {
    if (assessed.has(id) || provenanceOnly && owners.has(id)) return;
    if (!provenanceOnly) assessed.add(id);
    const source = ledger.investigram(id), production = ledger.production(source.production);
    const value: AnswerOwner = { investigram: id, ...(ledger.maintained ? { referents: source.referents } : {}), production: production.id, producer: production.producer, qualification: source.qualification,
      origin: production.invocation ? originatingQuestion(ledger, production.invocation) : null, report: publicationReport(production, id),
      producing: provenanceOnly ? [] : ledger.status.investigram(id).producing };
    owners.set(id, value);
    qualification(value.qualification); causes(value.producing);
  }
  function meta(address: MetadataAddress, provenanceOnly = false): void {
    owner(address.investigram, provenanceOnly);
    const key = JSON.stringify(address);
    if (metadata.has(key)) return;
    const value = ledger.metadata(address);
    metadata.set(key, { address, value }); qualification(value.qualification);
    if ('grounds' in value) {
      grounds(value.grounds);
      value.endpoints.forEach(endpoint => endpoint.kind === 'item' ? item(endpoint.item) : use(endpoint.association));
    }
    if ('inputs' in value) { value.inputs.forEach(item); value.evidence.forEach(id => evidence.add(id)); }
  }
  function change(address: DeclarationAddress): void {
    const key = addressKey(address);
    if (changes.has(key)) return;
    const declaration = ledger.declaration(address);
    const standing = declaration.operation === 'withdraw' ? null : ledger.standing(address);
    changes.set(key, { address, declaration, standing });
    owner(address.investigram); qualification(declaration.qualification); grounds(declaration.grounds);
    standing?.displacedBy.forEach(change);
    // The replacement's members remain references: grounds are not replacement content.
  }
  function item(address: ItemAddress): void {
    const key = itemKey(address);
    if (items.has(key)) return;
    const value = ledger.item(address), inconsistencies = ledger.inconsistencies({ kind: 'item', item: address });
    // Resolve the contract's identifying information now; arrangement has no catalog or ledger access.
    const identifyingNames = ledger.catalog.get(value.type)?.identifying?.(value.body) ?? [];
    items.set(key, { address, item: value, identifyingNames, inconsistencies }); owner(address.investigram, true);
    qualification(value.qualification); value.evidence.forEach(id => evidence.add(id));
    value.support.forEach(item); value.dependencies.forEach(item); value.associationDependencies.forEach(dependency => use(dependency.association)); inconsistencies.forEach(address => meta(address));
    if (value.type === 'state-model') {
      const model = value.body as import('./state-model.js').StateModel;
      if (model.bearer.kind === 'entity' && !bearers.has(model.bearer.entity)) {
        const entity = model.bearer.entity, identifications = ledger.identifications(entity).map(entry => entry.address);
        bearers.set(entity, { entity, identifications }); identifications.forEach(use);
      }
    }
  }
  function use(address: AssociationAddress): void {
    const key = addressKey(address);
    if (uses.has(key)) return;
    const { declaration } = ledger.association(address), { position: _position, ...status } = ledger.status.association(address);
    if (ledger.maintained) {
      const definition = ledger.entryAttribute(address);
      establishments.set(addressKey({ informand: definition.informand, attribute: definition.key }), definition);
    }
    const attribution = ledger.attribution(address);
    uses.set(key, { address, declaration, status, ...(attribution ? { attribution } : {}),
      question: declaration.target.kind === 'result' ? originatingQuestion(ledger, ledger.result(declaration.target.result).origin) : null });
    owner(address.investigram); qualification(declaration.qualification); grounds(declaration.grounds);
    for (const citation of attribution?.citations ?? []) {
      citation.evidence.forEach(id => evidence.add(id));
      citation.support.forEach(item);
    }
    declaration.members.forEach(member => member.kind === 'item' ? item(member.item) : use(member.association));
    status.standing.displacedBy.forEach(change); causes(status.membership); causes(status.producing);
    status.inconsistencies.forEach(address => meta(address));
  }
  return { owner, use, item, change, metadata: meta,
    binding(definition: Attribute) {
      establishments.set(addressKey({ informand: definition.informand, attribute: definition.key }), definition);
    },
    finish(): AnswerSupport {
      // Shared evidence traversal preserves record-specific support. Capture inputs and repository
      // bodies too: this is internal resolved support, not the agent's bounded evidence page.
      const composed = evidenceDelivery(store, ledger.session).compose([...evidence]);
      const records = new Map(composed.records.map(record => [record.id, record]));
      for (const record of [...records.values()]) if ('inputs' in record && typeof record.inputs === 'string') records.set(record.inputs, store.get(record.inputs));
      for (const repository of composed.repositories ?? []) records.set(repository.id, store.get(repository.id));
      return { establishments: [...establishments.values()], registrations: [...registrations.values()], owners: [...owners.values()], items: [...items.values()], uses: [...uses.values()], changes: [...changes.values()],
        metadata: [...metadata.values()], bearers: [...bearers.values()], evidence: [...records.values()] };
    } };
}
