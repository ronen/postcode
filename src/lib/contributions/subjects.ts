import { nativeRecordCandidate, nativeRecordEntity } from './native-identity.js';
import type { ProgramRecordStore, RecordId } from '../records.js';
import type { ContributionLedger } from './ledger.js';
import { UnknownReference } from './model.js';
import type { EntityId, InvestigramId, QueryResultId, SubjectRef } from './model.js';

export function contributionReference(ledger: ContributionLedger, reference: string): InvestigramId | undefined {
  const id = reference as InvestigramId;
  try { return ledger.investigram(id).id; } catch (error) { if (error instanceof UnknownReference) return undefined; throw error; }
}

export type ExactSubject = Exclude<SubjectRef, { kind: 'scope' }> | { readonly kind: 'result'; readonly result: QueryResultId };
/** Runtime shape validation before any ledger lookup or invocation. */
export function exactSubjectShape(value: unknown): value is ExactSubject {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const subject = value as Record<string, unknown>;
  const keys = (...allowed: string[]) => Object.keys(subject).every(key => allowed.includes(key));
  const address = (value: unknown, key: string) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const item = value as Record<string, unknown>;
    return Object.keys(item).length === 2 && typeof item.investigram === 'string' && typeof item[key] === 'string' && item[key] !== '';
  };
  switch (subject.kind) {
    case 'result': return keys('kind', 'result') && typeof subject.result === 'string';
    case 'book-object': return keys('kind', 'object') && typeof subject.object === 'string';
    case 'entity': return keys('kind', 'entity') && typeof subject.entity === 'string';
    case 'investigram': return keys('kind', 'investigram') && typeof subject.investigram === 'string';
    case 'content': return keys('kind', 'item', 'component') && address(subject.item, 'item')
      && (subject.component === null || typeof subject.component === 'string');
    case 'designation': return keys('kind', 'association', 'interpretation') && (subject.interpretation === undefined || typeof subject.interpretation === 'string') && address(subject.association, 'declaration');
    default: return false;
  }
}
/** Exact validation never selects a successor or creates an invocation/exposure. */
export function availableSubject(ledger: ContributionLedger, subject: ExactSubject): boolean {
  try {
    switch (subject.kind) {
      case 'result': return ledger.hasResult(subject.result);
      case 'book-object': ledger.bookObject(subject.object); return true;
      case 'entity': ledger.entity(subject.entity); return true;
      case 'investigram': ledger.investigram(subject.investigram); return true;
      case 'content': { const item = ledger.item(subject.item); return subject.component === null || item.components.includes(subject.component); }
      case 'designation': {
        const entry = ledger.association(subject.association).declaration;
        return entry.target.kind === 'result' && (subject.interpretation === undefined || !!entry.interpretations?.some(value => value.key === subject.interpretation));
      }
    }
  } catch (error) { if (error instanceof UnknownReference) return false; throw error; }
}
export function subjectOwner(subject: ExactSubject): RecordId {
  switch (subject.kind) {
    case 'result': return subject.result;
    case 'book-object': return subject.object;
    case 'entity': return subject.entity;
    case 'investigram': return subject.investigram;
    case 'content': return subject.item.investigram;
    case 'designation': return subject.association.investigram;
  }
}
/** The key locates a candidate; only the complete native identity, kind and modality establish correspondence. */
export function entityRecord(store: ProgramRecordStore, ledger: ContributionLedger, entity: EntityId): RecordId | undefined {
  const retained = ledger.entity(entity), native = retained.native;
  if (retained.modality !== 'implemented' || !native || !/^session:(module|symbol|group):/.test(native.key)) return undefined;
  const value = nativeRecordCandidate(store, ledger.session, native.key);
  return value && nativeRecordEntity(ledger, value) === entity ? value.id : undefined;
}
