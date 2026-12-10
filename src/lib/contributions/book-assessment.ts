import type { BookObject, InvocationRequest } from './model.js';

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
  if (request.operation === 'organizing-focus') return object.kind === 'book-tag' || object.kind === 'book-relationship';
  const subject = request.subjects[0]?.subject;
  return isSubjectNode(request, object) || object.kind === 'book-relationship' && subject?.kind === 'book-object'
    && object.endpoints.some(id => id === subject.object);
}
