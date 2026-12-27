import { addressKey } from './model.js';
import type { BookObject, Invocation, InvocationRequest, Investigram, QueryResultId, SubmissionProblem } from './model.js';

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
