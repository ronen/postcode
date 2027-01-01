import { pageCharacters } from './acquisition.js';
import { canonical, recordId } from '../identity.js';
import type { RecordId } from '../records.js';
import type { ContributionLedger } from './ledger.js';
import { InvalidAcquisition } from './model.js';
import type { AssociationAddress, BookNodeId, BookObjectId, BookTagId, InvestigationDomain, Invocation, ProductionId, QueryResultId } from './model.js';

export type DiscoveryScope =
  | { readonly kind: 'tag-families' }
  | { readonly kind: 'family-tags'; readonly focus: QueryResultId }
  | { readonly kind: 'questions'; readonly investigation: string }
  | { readonly kind: 'book-objects'; readonly objectKind: 'nodes' | 'tags' }
  | { readonly kind: 'relationships'; readonly endpoint: BookNodeId }
  | { readonly kind: 'nodes-by-tag'; readonly tag: BookTagId };
export const bookDiscoveryScopes = [
  '{kind:"book-objects",objectKind:"nodes"|"tags"}', '{kind:"relationships",endpoint}', '{kind:"nodes-by-tag",tag}',
  '{kind:"tag-families"}', '{kind:"family-tags",focus}', '{kind:"questions",investigation}',
  'Use a node handle for endpoint, a tag handle for tag, an organizing-focus result handle for focus and an operation name for investigation.',
].join(' ');

export interface RegistrationAddress { readonly registration: RecordId }
export interface RegistrationEvent {
  readonly address: RegistrationAddress;
  readonly position: number;
  readonly production: ProductionId | null;
  readonly domain: InvestigationDomain;
  readonly subject: { readonly kind: 'question'; readonly result: QueryResultId; readonly investigation: string }
    | { readonly kind: 'book-object'; readonly object: BookObjectId };
}
interface Placement {
  readonly address: AssociationAddress;
  readonly maintainer: QueryResultId;
  readonly assessment: RecordId;
  readonly status: ReturnType<ContributionLedger['settlement']>['status'];
  readonly production: ProductionId;
  readonly qualification: import('./model.js').Qualification | null;
  readonly entryQualification: import('./model.js').Qualification | null;
  readonly itemQualification: import('./model.js').Qualification | null;
}
interface PlacementCoverage {
  readonly nodes: number;
  readonly unassessedCount: number;
  readonly unassessedOffset: number;
  readonly unassessed: readonly BookNodeId[];
}
export interface DiscoveryEntry {
  readonly identity: QueryResultId | BookObjectId;
  readonly question: Invocation | null;
  /** Exact qualified tag assignments establishing a match; their content is acquired separately. */
  readonly assignments: readonly AssociationAddress[];
  readonly assignmentDetails?: readonly Placement[];
  /** The identity is the maintaining endpoint. Direction is independent of ownership. */
  readonly relationship?: Placement & {
    readonly broader: BookNodeId;
    readonly narrower: BookNodeId;
    readonly broaderAssessment: RecordId | null;
    readonly narrowerAssessment: RecordId | null;
  };
}
export interface DiscoveryPage {
  /** Matches and unassessed nodes are separate lists in the same captured population. */
  readonly placementCoverage?: PlacementCoverage;
  readonly population: RecordId;
  readonly scope: DiscoveryScope;
  readonly domain: InvestigationDomain;
  readonly withheld: number;
  readonly capturedAt: number;
  readonly entries: readonly DiscoveryEntry[];
  readonly total: number;
  readonly offset: number;
  readonly next: string | null;
  readonly complete: boolean;
}
interface Population { readonly placements?: { readonly nodes: number; readonly unassessed: readonly BookNodeId[] }; readonly role?: string; readonly scope: DiscoveryScope; readonly position: number; readonly entries: readonly DiscoveryEntry[]; readonly domain: InvestigationDomain; readonly withheld: number }

export function relationship(ledger: ContributionLedger, address: AssociationAddress) {
  const member = ledger.association(address).declaration.members[0]!;
  if (member.kind !== 'item') throw new Error('Expected whole relationship content');
  return ledger.item(member.item).body as { broader: BookNodeId; narrower: BookNodeId; perspectives: readonly { tag: BookTagId }[] };
}

/** Session-local immutable population capture. Continuations never reselect a changing map. */
export class DiscoveryIndex {
  readonly #populations = new Map<string, Population>();
  constructor(readonly ledger: ContributionLedger) {}
  scope(scope: DiscoveryScope, domain: InvestigationDomain): DiscoveryScope {
    const invalid = domain === 'book' && this.ledger.maintained ? `Invalid discovery scope. Use ${bookDiscoveryScopes}` : 'Invalid discovery scope';
    if (!scope || typeof scope !== 'object') throw new InvalidAcquisition(invalid);
    if (scope.kind === 'questions') {
      const contract = this.ledger.investigation(scope.investigation);
      if (!contract) throw new InvalidAcquisition('Unknown registered investigation');
      if (domain === 'architecture' && contract.domain === 'book') throw new InvalidAcquisition('Book inquiry discovery is unavailable to architecture investigations');
      return { kind: 'questions', investigation: scope.investigation };
    }
    if (domain !== 'book') throw new InvalidAcquisition('Book discovery is unavailable to architecture investigations');
    if (this.ledger.maintained && scope.kind === 'tag-families') return { kind: 'tag-families' };
    if (this.ledger.maintained && scope.kind === 'family-tags'
      && this.ledger.questions('organizing-focus').some(question => question.result === scope.focus)) {
      return { kind: 'family-tags', focus: scope.focus };
    }
    if (scope.kind === 'book-objects' && ['nodes', 'tags'].includes(scope.objectKind)) return { kind: 'book-objects', objectKind: scope.objectKind };
    if (scope.kind === 'nodes-by-tag' && this.ledger.bookObject(scope.tag).kind === 'book-tag') return { kind: 'nodes-by-tag', tag: scope.tag };
    if (scope.kind === 'relationships') {
      if ('other' in scope) throw new InvalidAcquisition('Inspect relationships by one endpoint');
      if (!['page-node', 'account-node'].includes(this.ledger.bookObject(scope.endpoint).kind)) throw new InvalidAcquisition('Relationship discovery requires a node endpoint');
      return { kind: 'relationships', endpoint: scope.endpoint };
    }
    throw new InvalidAcquisition(invalid);
  }
  matches(scope: DiscoveryScope, event: RegistrationEvent): boolean {
    if (scope.kind === 'questions') return event.subject.kind === 'question' && event.subject.investigation === scope.investigation;
    if (event.subject.kind !== 'book-object' || scope.kind === 'nodes-by-tag') return false;
    const object = this.ledger.bookObject(event.subject.object);
    if (scope.kind === 'family-tags') return false; // Membership follows standing definitions.
    if (scope.kind === 'tag-families') {
      if (object.kind !== 'book-tag') return false;
      const focus = this.ledger.attribute(object.id, 'description').maintainer;
      return this.ledger.bookObjects().find(value => value.kind === 'book-tag'
        && this.ledger.attribute(value.id, 'description').maintainer === focus)?.id === object.id;
    }
    if (scope.kind === 'book-objects') return scope.objectKind === 'tags' ? object.kind === 'book-tag' : object.kind === 'page-node' || object.kind === 'account-node';
    return false; // Relationships are judgments, never registrations.
  }
  #assessment(node: BookNodeId, key: 'relationship' | 'tag-assignment') {
    return this.ledger.assessment(this.ledger.attribute(node, key).maintainer!)?.id ?? null;
  }

  #placement(address: AssociationAddress): Placement {
    const { owner, declaration } = this.ledger.association(address);
    const member = declaration.members[0]!;
    if (member.kind !== 'item') throw new Error('Expected a placement item');
    const maintainer = this.ledger.entryAttribute(address).maintainer!;
    return { address, maintainer, assessment: this.ledger.assessment(maintainer)!.id,
      status: this.ledger.settlement(maintainer).status, production: owner.production, qualification: owner.qualification,
      entryQualification: declaration.qualification, itemQualification: this.ledger.item(member.item).qualification };
  }

  #placements(scope: DiscoveryScope) {
    if (!this.ledger.maintained || (scope.kind !== 'relationships' && scope.kind !== 'nodes-by-tag')) return;
    const key = scope.kind === 'relationships' ? 'relationship' : 'tag-assignment';
    const nodes = this.ledger.bookObjects().flatMap(node => node.kind === 'page-node' || node.kind === 'account-node' ? [node.id] : []);
    return { nodes: nodes.length, unassessed: nodes.filter(id => !this.#assessment(id, key)) };
  }

  entries(scope: DiscoveryScope, domain: InvestigationDomain): readonly DiscoveryEntry[] {
    if (scope.kind === 'questions') return this.ledger.questions(scope.investigation).filter(question => domain === 'book' || question.domain === 'architecture')
      .map(question => ({ identity: question.result, question, assignments: [] }));
    if (scope.kind === 'tag-families') {
      const families = new Set(this.ledger.bookObjects().flatMap(value => value.kind === 'book-tag'
        ? [this.ledger.attribute(value.id, 'description').maintainer!] : []));
      return [...families].map(identity => ({ identity, question: this.ledger.invocation(this.ledger.result(identity).origin), assignments: [] }));
    }
    if (scope.kind === 'family-tags') return this.ledger.bookObjects().flatMap(value => value.kind === 'book-tag'
      && this.ledger.attribute(value.id, 'description').maintainer === scope.focus
      && this.ledger.associations({ kind: 'book-object', object: value.id, role: 'description' }, 'current').length
      ? [{ identity: value.id, question: null, assignments: [] }] : []);
    if (this.ledger.maintained && scope.kind === 'relationships') return this.ledger.bookObjects().flatMap(node => {
      if (node.kind !== 'page-node' && node.kind !== 'account-node') return [];
      return this.ledger.associations({ kind: 'book-object', object: node.id, role: 'relationship' }, 'current').flatMap(entry => {
        const { broader, narrower } = relationship(this.ledger, entry.address);
        if (broader !== scope.endpoint && narrower !== scope.endpoint) return [];
        return [{ identity: node.id, question: null, assignments: [], relationship: { ...this.#placement(entry.address),
          broader, narrower, broaderAssessment: this.#assessment(broader, 'relationship'),
          narrowerAssessment: this.#assessment(narrower, 'relationship') } }];
      });
    });
    if (scope.kind === 'nodes-by-tag') return this.ledger.bookObjects().flatMap(object => {
      if (object.kind !== 'page-node' && object.kind !== 'account-node') return [];
      const assignments = this.ledger.associations({ kind: 'book-object', object: object.id, role: 'tag-assignment' }, 'current')
        .filter(entry => entry.declaration.members.some(member => member.kind === 'item' && (this.ledger.item(member.item).body as { tag: BookTagId }).tag === scope.tag)).map(entry => entry.address);
      return assignments.length ? [{ identity: object.id, question: null, assignments,
        ...(this.ledger.maintained ? { assignmentDetails: assignments.map(address => this.#placement(address)) } : {}) }] : [];
    });
    return this.ledger.registrations().filter(event => this.matches(scope, event)).map(event => ({ identity: (event.subject as { object: BookObjectId }).object, question: null, assignments: [] }));
  }
  page(scope: DiscoveryScope, domain: InvestigationDomain, options: { readonly limit?: number; readonly continuation?: string } = {}, role?: string): DiscoveryPage {
    scope = this.scope(scope, domain);
    const limit = options.limit ?? 100;
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 1000) throw new InvalidAcquisition('Discovery page size must be an integer between 1 and 1000');
    let population: string, offset = 0, selected: Population;
    if (options.continuation !== undefined) {
      const match = /^(.*)@(\d+)$/.exec(options.continuation);
      if (!match) throw new InvalidAcquisition('Invalid discovery continuation');
      population = match[1]!; offset = Number(match[2]);
      selected = this.#populations.get(population) ?? (() => { throw new InvalidAcquisition('Unknown captured discovery population'); })();
      if (selected.role !== role || selected.domain !== domain || canonical(selected.scope) !== canonical(scope) || !Number.isSafeInteger(offset) || offset >= Math.max(selected.entries.length, selected.placements?.unassessed.length ?? 0)) throw new InvalidAcquisition('Continuation does not match the requested captured scope');
    } else {
      const entries = this.entries(scope, domain);
      const withheld = scope.kind === 'questions' && domain === 'architecture' ? this.ledger.questions(scope.investigation).length - entries.length : 0;
      const placements = this.#placements(scope);
      selected = this.ledger.capture({ ...(placements ? { placements } : {}), ...(role ? { role } : {}), scope, position: this.ledger.position, entries, domain, withheld });
      population = recordId(this.ledger.session, 'discovery-population', [selected]);
      this.#populations.set(population, selected);
    }
    // Page the two lists together, including when no entries matched. A
    // continuation never recomputes missing assessments from today's map.
    const { placements } = selected;
    const unassessed = placements?.unassessed ?? [];
    const length = Math.max(selected.entries.length, unassessed.length);
    let end = Math.min(length, offset + limit);
    if (role === 'support' || placements) {
      // A question includes its full request. Bound the first page and
      // recaptures by size too, keeping the same population for continuation.
      let size = 0;
      for (let i = offset; i < end; i++) {
        if (selected.entries[i]) size += JSON.stringify(selected.entries[i]).length + 1;
        if (unassessed[i]) size += JSON.stringify(unassessed[i]).length + 1;
        if (size > pageCharacters && i > offset) { end = i; break; }
      }
    }
    return this.ledger.capture({ population: population as RecordId, scope, domain, withheld: selected.withheld, capturedAt: selected.position, entries: selected.entries.slice(offset, end),
      ...(placements ? { placementCoverage: { nodes: placements.nodes, unassessedCount: unassessed.length,
        unassessedOffset: Math.min(offset, unassessed.length), unassessed: unassessed.slice(offset, end) } } : {}),
      total: selected.entries.length, offset: Math.min(offset, selected.entries.length), next: end < length ? `${population}@${end}` : null,
      complete: !unassessed.length && end === selected.entries.length && offset === 0 });
  }
}
