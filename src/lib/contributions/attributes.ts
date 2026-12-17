import { digest, identityReference, methods } from '../identity.js';
import type { SessionId } from '../records.js';
import { record, text } from './catalog.js';
import { InvalidContribution, UnauthorizedContribution } from './model.js';
import type { AssociationTarget, BookObject, BookObjectId, Entity, EntityId, InvestigationDomain, InvestigramId, ProductionId, QueryResultId } from './model.js';

export type Informand = EntityId | BookObjectId | QueryResultId;
export interface Attribute {
  readonly informand: Informand;
  readonly key: string;
  readonly type: 'concern' | 'collection';
  readonly label: string;
  readonly meaning: string;
  /** Single items and ordered groups can both constrain content type. Answers use the inquiry's result contract. */
  readonly data: { readonly kind: 'items'; readonly type?: string; readonly requiresIdentification?: true } | { readonly kind: 'item'; readonly type: string }
    | { readonly kind: 'answer'; readonly contract: string | null };
  readonly domain: InvestigationDomain;
  readonly position: number;
  readonly production: ProductionId | null;
  readonly origin: { readonly kind: 'dynamic'; readonly owner: InvestigramId; readonly local: string; readonly acceptanceContract: string | null; readonly legacyTopic?: true }
    | { readonly kind: 'predefined'; readonly contract: string; readonly policy: string | null };
}

type Schema = Pick<Attribute, 'key' | 'type' | 'label' | 'meaning' | 'data'>;
function item(key: string, label: string, meaning: string, type: Attribute['type'], content: string): Schema {
  return { key, label, meaning, type, data: { kind: 'item', type: content } };
}

export function bookSchema(object: BookObject): Schema[] {
  const label: Schema = { key: 'label', label: 'Map label', meaning: 'Display wording on the map', type: 'concern', data: { kind: 'items' } };
  if (object.kind === 'book-relationship') return [label,
    item('description', 'Description', 'Organizing description of the relationship', 'concern', 'book-description'),
    item('relationship', 'Assertion', 'Operative relationship between the fixed endpoints', 'concern', 'book-relationship-assertion')];
  if (object.kind === 'book-tag') return [label, item('description', 'Definition', 'Name and meaning of the tag', 'concern', 'book-description')];
  return [label, item('description', 'Description', 'Organizing description of the node', 'concern', 'book-description'),
    item('tag-assignment', 'Tag assignments', 'Independent assignments to the node', 'collection', 'book-tag-assignment')];
}

export function answersSchema(contract: string | null): Schema[] {
  return [{ key: 'answers', type: 'concern', label: 'Answers', meaning: 'Exact selections answering this inquiry', data: { kind: 'answer', contract } }];
}

export interface MethodSchema extends Schema { readonly policy: string }
export function providerSchema(entity: Entity): MethodSchema[] {
  if (!entity.native) return [];
  const module = entity.entityKind === 'module';
  const native = (key: string, meaning: string, type: Attribute['type'] = 'collection'): MethodSchema =>
    ({ ...item(key, key, meaning, type, 'native-finding'), policy: methods.nativeFindingPolicy });
  const name = { ...item('name', 'name', 'Provider identification including explicit anonymity', 'concern', module ? 'module-identification' : 'native-finding'),
    policy: module ? methods.moduleIdentificationPolicy : methods.nativeFindingPolicy };
  const documentation = native('documentation-association', 'Documentation associated with this subject by the compiler');
  switch (entity.entityKind) {
    case 'module': return [name, documentation,
      { ...item('exports', 'Exports', 'Effective module exports on the evaluation basis', 'concern', 'module-exports'), policy: methods.moduleExportsPolicy },
      native('export', 'Individual effective export claims'),
      native('module-composition', 'Recognition of re-exports-only composition', 'concern'),
      native('module-placement', 'Placement of the module in the captured repository', 'concern'),
      native('dependency', 'Dependencies from this module'),
      native('dependency-occurrence', 'Individual dependency requests owned by this module'),
      { ...native('dependency-coverage', 'All recognition coverage records for this module on the dependency evaluation basis', 'concern'),
        data: { kind: 'items', type: 'native-finding' } }];
    case 'group': return [name, native('group-properties', 'Group properties on the evaluated population', 'concern'),
      native('group-containment', 'Directly contained groups'), native('artifact-placement', 'Direct artifact placements'),
      native('group-documentation', 'Direct repository documentation associations')];
    case 'symbol': return [name, documentation];
    default: return [];
  }
}

export function predefined(informand: Informand, position: number, production: ProductionId | null, domain: InvestigationDomain,
  schemas: readonly (Schema & { policy?: string })[]): Attribute[] {
  return schemas.map(({ policy, ...schema }) => ({ ...schema, informand, position, production, domain,
    origin: { kind: 'predefined', contract: methods.contributions, policy: policy ?? null } }));
}

export function dynamic(session: SessionId, owner: InvestigramId, production: ProductionId, position: number, entity: EntityId,
  local: string, raw: Record<string, unknown>, classification: { domain: InvestigationDomain; acceptanceContract: string | null },
  legacy?: 'identification' | 'topic'): Attribute {
  if (raw.type !== 'concern' && raw.type !== 'collection') throw new InvalidContribution('Expected a concern or collection attribute');
  const key = 'dynamic-' + digest([identityReference(session, owner), legacy !== undefined, local]);
  return { informand: entity, key, type: raw.type, label: text(raw.label, 'attribute label'), meaning: text(raw.meaning, 'attribute meaning'),
    data: legacy === 'identification' ? { kind: 'items', requiresIdentification: true }
      : raw.itemType === undefined ? { kind: 'items' } : { kind: 'item', type: text(raw.itemType, 'attribute item type') },
    domain: classification.domain, position, production, origin: { kind: 'dynamic', owner, local, acceptanceContract: classification.acceptanceContract,
      ...(legacy === 'topic' ? { legacyTopic: true } : {}) } };
}

/** Resolve against this submission and committed state without exposing staged events to readers. */
export class AttributePool {
  readonly events = new Map<Informand, Map<string, Attribute>>();
  readonly locals = new Map<string, Attribute>();
  constructor(private readonly retained: (id: Informand, key: string) => Attribute | undefined) {}
  establish(definition: Attribute, local?: string) {
    const { informand, key } = definition;
    const entries = this.events.get(informand) ?? new Map<string, Attribute>();
    if (entries.has(key) || this.retained(informand, key)) throw new InvalidContribution('Duplicate attribute key');
    if (local !== undefined) {
      if (this.locals.has(local)) throw new InvalidContribution('Duplicate local attribute key');
      this.locals.set(local, definition);
    }
    entries.set(key, definition);
    this.events.set(informand, entries);
    return definition;
  }
  resolve(entity: EntityId, ref: unknown): Attribute {
    const definition = typeof ref === 'string' ? this.events.get(entity)?.get(ref) ?? this.retained(entity, ref)
      : this.locals.get(text(record(ref, ['local'], 'attribute reference').local, 'local attribute'));
    if (!definition || definition.informand !== entity) throw new InvalidContribution('Unknown attribute on this Entity');
    return definition;
  }
}

export function attributeTarget(entity: EntityId, definition: Attribute): AssociationTarget {
  if (entity !== definition.informand) throw new UnauthorizedContribution('Wrong Entity for attribute');
  // Compatibility projections for the pre-catalogue dialog and inventory selectors.
  const { data } = definition;
  return definition.label === 'name' && (definition.origin.kind === 'predefined'
    || data.kind === 'item' && data.type === 'identification' || data.kind === 'items' && data.requiresIdentification)
    ? { kind: 'entity', entity, attribute: definition.key, role: 'identification' }
    : { kind: 'entity', entity, attribute: definition.key, role: 'topic', topic: definition.origin.kind === 'dynamic' && definition.origin.legacyTopic ? definition.label : definition.key };
}

export function compatibleAttributes(next: Attribute, old: Attribute): boolean {
  return next.informand === old.informand && (next.key === old.key || next.origin.kind === 'dynamic' && old.origin.kind === 'dynamic'
    && next.type === 'concern' && old.type === 'concern');
}
