import type { RecordId } from '../records.js';
import type { LookupSupport, SubjectResolution } from '../subject-resolution.js';

export interface ResolutionInformation {
  readonly blocked?: import('../contributions/required-inputs.js').InputFailure;
  readonly reason: 'shared-stop' | 'prerequisite-not-met' | 'unknown-answer' | 'foreign-answer' | 'unsupported-answer' | 'presentation-unavailable' | 'invalid-parameters' | 'invalid-designation' | 'invalid-request' | Exclude<SubjectResolution['status'], 'resolved'>;
  readonly explanation: string;
  readonly guidance?: string;
  readonly candidates: readonly { readonly id: RecordId; readonly kind: import('../subject-resolution.js').EntityKind; readonly reference: string }[];
  readonly criteria: readonly string[];
  readonly qualifications: readonly string[];
  readonly prerequisites: readonly RecordId[];
  readonly retainedAnswers: readonly { readonly id: RecordId }[];
  readonly support?: readonly LookupSupport[];
  readonly representationLimits?: readonly string[];
}
