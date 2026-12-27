import { canonical, recordId } from '../identity.js';
import type { RecordId, ProgramRecordStore } from '../records.js';
import { answerSupport } from '../contributions/answer-support.js';
import type { AnswerSupport, AnswerUse } from '../contributions/answer-support.js';
import type { ContributionLedger } from '../contributions/ledger.js';
import type { BookObject, BookObjectId, BookNodeId, BookTagId, Invocation, InvocationRequest, QueryResultId, ItemAddress, AssociationAddress, SelectionScope } from '../contributions/model.js';
import { relationship } from '../contributions/discovery.js';
import type { DiscoveryPage, DiscoveryScope } from '../contributions/discovery.js';

export const bookMapLens = Object.freeze({ id: 'book-map', question: 'What is the current qualified organization of this book’s pages?', subject: 'configured-project', parameters: {} });
export interface BookObjectInspection {
  readonly identity: BookObject;
  readonly inquiry: Invocation | null;
  readonly associations: readonly AnswerUse[];
  readonly maintenance?: readonly { readonly attribute: string; readonly inquiry: QueryResultId;
    readonly assessment: RecordId | null; readonly status: ReturnType<ContributionLedger['settlement']>['status'] }[];
  readonly support: AnswerSupport;
}
export interface BookMapProjection {
  readonly kind: 'book-map-projection';
  readonly id: RecordId;
  readonly session: ContributionLedger['session'];
  readonly method: 'postcode/book-map@3' | 'postcode/book-map@4';
  readonly lens: 'book-map';
  readonly subject: 'configured-project';
  readonly parameters: Readonly<Record<string, never>>;
  readonly pages: readonly {
    readonly node: BookObjectInspection;
    readonly answers: readonly AssociationAddress[];
    readonly assignments: readonly AssociationAddress[];
  }[];
  readonly tags: readonly (BookObjectInspection & { readonly hasCurrentDefinition: boolean })[];
  readonly relationships: readonly BookObjectInspection[];
  readonly coverage: { readonly complete: true; readonly population: 'all-page-nodes'; readonly omitted: readonly string[] };
}
function inquiryHistory(ledger: ContributionLedger, inquiry: QueryResultId, after: number | RecordId = 0) {
  const attempts = ledger.productions().filter(value => value.invocation && ledger.invocation(value.invocation).result === inquiry);
  return ledger.capture({ settlement: ledger.settlement(inquiry), assessments: ledger.assessments(inquiry),
    executions: ledger.executionsOf(inquiry), attempts, reports: ledger.reports('book', { inquiry, ...(typeof after === 'number' ? { after } : {}) }),
    advice: ledger.advisoryHistory(inquiry, 'book', after) });
}

export interface BookAccess {
  inquiry(result: QueryResultId, after?: number | RecordId): Promise<ReturnType<typeof inquiryHistory>>;
  /** Mechanical identity operations. Neither performs inference nor contributes an organizing assertion. */
  registerPage(request: InvocationRequest, selected?: QueryResultId): Promise<BookObject>;
  establishRelationship(endpoints: readonly [BookNodeId, BookNodeId]): Promise<BookObject>;
  /** Explicit current lookup. Returned data and support are immutable captures. */
  inspect(object: BookObjectId, history?: boolean): Promise<BookObjectInspection>;
  inventory(scope: Extract<SelectionScope, { kind: 'book-object' }>, history?: boolean): Promise<readonly AssociationAddress[]>;
  acquire(selection: { readonly item: ItemAddress } | { readonly association: AssociationAddress }): Promise<AnswerSupport>;
  discover(scope: DiscoveryScope, options?: { readonly limit?: number; readonly continuation?: string }): Promise<DiscoveryPage>;
  /** Apply the book-map Lens to the configured project. No producer exposure or inference. */
  map(): Promise<BookMapProjection>;
  exactMap(id: RecordId): Promise<BookMapProjection>;
}

/** Domain construction over the common qualified ledger. Clients receive no ledger or store handle. */
export function bookAccess(store: ProgramRecordStore, ledger: ContributionLedger) {
  const maps = new Map<RecordId, BookMapProjection>();
  const inspect = (object: BookObjectId, history = false, selected?: (entry: AssociationAddress) => boolean): BookObjectInspection => {
    const identity = ledger.bookObject(object), support = answerSupport(store, ledger);
    const associations = ledger.associations({ kind: 'book-object', object, role: 'any' }, history ? 'all' : 'current')
      .filter(entry => !selected || selected(entry.address));
    associations.forEach(entry => support.use(entry.address));
    const captured = support.finish();
    const maintenance = ledger.maintained ? ledger.attributes(object, 'book').map(definition => {
      const inquiry = definition.maintainer!;
      return { attribute: definition.key, inquiry, assessment: ledger.assessment(inquiry)?.id ?? null, status: ledger.settlement(inquiry).status };
    }) : undefined;
    return ledger.capture({ identity, ...(maintenance ? { maintenance } : {}), inquiry: identity.kind === 'page-node' || identity.kind === 'account-node' ? ledger.invocation(ledger.result(identity.result).origin) : null,
      associations: associations.map(entry => captured.uses.find(use => canonical(use.address) === canonical(entry.address))!), support: captured });
  };
  return {
    registerPage: (request: InvocationRequest, selected?: QueryResultId) => ledger.registerPage(request, undefined, selected),
    establishRelationship: (endpoints: readonly [BookNodeId, BookNodeId]) => ledger.establishRelationship(endpoints),
    inquiry: (result: QueryResultId, after?: number | RecordId) => inquiryHistory(ledger, result, after),
    inspect: (object: BookObjectId, history = false) => inspect(object, history),
    inventory: (scope: Extract<SelectionScope, { kind: 'book-object' }>, history = false) => {
      // Discovery validation checks existence and kind; inventories do not silently treat unknown identities as empty.
      ledger.bookObject(scope.object);
      if (scope.kind !== 'book-object' || !['any', 'description', 'tag-assignment', 'relationship', 'label'].includes(scope.role)) throw new Error('Invalid book association scope');
      return ledger.capture(ledger.associations(scope, history ? 'all' : 'current').map(entry => entry.address));
    },
    acquire: (selection: { readonly item: ItemAddress } | { readonly association: AssociationAddress }) => {
      const support = answerSupport(store, ledger);
      if ('item' in selection) support.item(selection.item); else support.use(selection.association);
      return ledger.capture(support.finish());
    },
    discover: (scope: DiscoveryScope, options: { readonly limit?: number; readonly continuation?: string } = {}) => ledger.discovery.page(scope, 'book', options),
    map: (): BookMapProjection => {
      const objects = ledger.bookObjects(), pageNodes = objects.filter(object => object.kind === 'page-node');
      const pageIds = new Set<BookObjectId>(pageNodes.map(node => node.id)), tags = new Set<BookTagId>();
      const pages = pageNodes.map(node => {
        if (node.kind !== 'page-node') throw new Error('Expected PageNode');
        const assignments = ledger.associations({ kind: 'book-object', object: node.id, role: 'tag-assignment' }, 'current');
        assignments.forEach(entry => entry.declaration.members.forEach(member => { if (member.kind === 'item') tags.add((ledger.item(member.item).body as { tag: BookTagId }).tag); }));
        return { node: inspect(node.id, false, address => !ledger.maintained || ledger.entryAttribute(address).key !== 'relationship'), assignments: assignments.map(entry => entry.address), answers: ledger.designations(node.result).map(entry => entry.address) };
      });
      const relationships = ledger.maintained ? pageNodes.flatMap(node =>
        ledger.associations({ kind: 'book-object', object: node.id, role: 'relationship' }, 'current').flatMap(({ address }) => {
          const link = relationship(ledger, address);
          if (!pageIds.has(link.broader) || !pageIds.has(link.narrower)) return [];
          link.perspectives.forEach(entry => tags.add(entry.tag));
          return [inspect(node.id, false, candidate => canonical(candidate) === canonical(address))];
        })) : objects.filter(object => object.kind === 'book-relationship' && object.endpoints.every(endpoint => pageIds.has(endpoint)))
        .map(object => {
          for (const entry of ledger.associations({ kind: 'book-object', object: object.id, role: 'relationship' }, 'current')) {
            for (const member of entry.declaration.members) if (member.kind === 'item') (ledger.item(member.item).body as { perspectives: readonly { tag: BookTagId }[] }).perspectives.forEach(entry => tags.add(entry.tag));
          }
          return inspect(object.id);
        });
      const referencedTags = objects.filter(object => object.kind === 'book-tag' && tags.has(object.id)).map(object => {
        const tag = inspect(object.id);
        const hasCurrentDefinition = tag.associations.some(({ declaration }) => declaration.target.kind === 'book-object' && declaration.target.role === 'description');
        return { ...tag, hasCurrentDefinition };
      });
      const payload = { kind: 'book-map-projection' as const, session: ledger.session, method: ledger.maintained ? 'postcode/book-map@4' as const : 'postcode/book-map@3' as const, lens: 'book-map' as const,
        subject: 'configured-project' as const, parameters: {}, pages, tags: referencedTags, relationships,
        coverage: { complete: true as const, population: 'all-page-nodes' as const, omitted: ['AccountNodes and relationships involving them; tags unused by included assignments and relationship perspectives. No omitted path is interpreted as an edge.'] } };
      const captured = ledger.capture({ ...payload, id: recordId(ledger.session, 'book-map-projection', [payload]) });
      maps.set(captured.id, captured); return captured;
    },
    exactMap: (id: RecordId) => maps.get(id) ?? (() => { throw new Error('Unknown captured book-map Projection'); })(),
  };
}
