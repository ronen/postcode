import { addressKey } from './model.js';
import type { ContributionLedger } from './ledger.js';
import type { AssociationDeclaration, BookNodeId, BookObjectId, ContentItem, Declaration, ItemAddress, BookObject, Invocation, InvocationRequest, Investigram, QueryResultId, SubmissionProblem } from './model.js';

export function isBookSurvey(operation: string) {
  return operation === 'global-book-survey' || operation === 'local-book-survey';
}

export function isFocusedInvestigation(operation: string) {
  return operation === 'organizing-focus' || operation === 'node-characterization';
}

export function canPlaceAccount(operation: string) {
  return operation === 'architectural-survey' || operation === 'organizing-focus';
}

export function isSubjectNode(request: InvocationRequest, object: BookObject) {
  const subject = request.subjects[0]?.subject;
  return subject?.kind === 'book-object' && subject.object === object.id;
}

/** Scope shared by focused map writes and the arrangement selected in a focused answer. */
export function assessedObject(request: InvocationRequest, object: BookObject) {
  if (request.operation === 'organizing-focus') return object.kind === 'book' || object.kind === 'book-tag' || object.kind === 'book-relationship';
  const subject = request.subjects[0]?.subject;
  return isSubjectNode(request, object) || object.kind === 'book-relationship' && subject?.kind === 'book-object'
    && object.endpoints.some(id => id === subject.object);
}

/** A broad organizer submits each map judgment together with the answer assessing it.
 * The ledger validates the covering contract, member roles, node subject and endpoints.
 */
export function organizerCoverage(owners: readonly Investigram[], invocation: Invocation,
  focusedResult: (result: QueryResultId) => boolean): SubmissionProblem[] {
  const covered = new Set<string>();
  const changes = [];
  for (const owner of owners) for (const declaration of owner.declarations) {
    if (declaration.operation === 'withdraw') continue;
    const target = declaration.target;
    if (target.kind === 'book-object') {
      changes.push({ address: addressKey({ investigram: owner.id, declaration: declaration.key }), owner: owner.key, key: declaration.key, role: target.role });
    } else if (target.kind === 'result' && focusedResult(target.result)) {
      for (const member of declaration.members) if (member.kind === 'association') covered.add(addressKey(member.association));
    }
  }
  return changes.filter(change => !covered.has(change.address)).map(change => ({
    kind: 'coverage', result: invocation.result,
    reason: `Select the ${change.role} declaration "${change.key}" of investigram "${change.owner}" as an exact entry member of an eligible focused answer in this submission.`,
  }));
}

/** Only opted-in Book composers. One advisory for the entire change per page,
 * including pages losing their last inbound link. No registration until commit. */
export function placementRecipients(ledger: ContributionLedger, declaration: Declaration, resolve: (address: ItemAddress) => ContentItem) {
  const recipients = new Set<QueryResultId>();
  const consider = (id: BookObjectId) => {
    const node = ledger.bookObject(id);
    if (node.kind !== 'page-node') return;
    const page = ledger.invocation(ledger.result(node.result).origin);
    if (ledger.investigation(page.request.operation)?.placementAdvice) recipients.add(node.result);
  };
  const placement = (entry: AssociationDeclaration) => {
    if (entry.target.kind !== 'book-object') return;
    if (entry.target.role === 'tag-assignment') consider(entry.target.object);
    if (entry.target.role !== 'relationship') return;
    for (const member of entry.members) if (member.kind === 'item') {
      const item = resolve(member.item);
      if (item.type !== 'book-relationship-assertion') continue;
      const link = item.body as { broader: BookNodeId; narrower: BookNodeId };
      consider(link.broader);
      consider(link.narrower);
    }
  };
  if (declaration.operation !== 'withdraw') placement(declaration);
  if (declaration.operation !== 'add') for (const old of declaration.displaces) {
    if (ledger.standing(old).state === 'standing') placement(ledger.association(old).declaration);
  }
  return recipients;
}
