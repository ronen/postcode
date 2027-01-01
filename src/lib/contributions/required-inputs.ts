import type { ContributionLedger } from './ledger.js';
import type { AssessmentInput, Invocation, QueryResultId } from './model.js';
import { permitsSupport } from './settlement.js';

export interface InputFailure {
  readonly reason: 'automatic-settlement-not-implemented' | 'ineligible' | 'input-unavailable';
  readonly input: AssessmentInput;
  readonly path: readonly QueryResultId[];
  readonly restricted: boolean;
  readonly explanation: string;
}

/** A refusal during preparation belongs to the request. There was no
 * investigator execution to retain or reuse. */
export class InputUnavailable extends Error {
  constructor(readonly failure: InputFailure) { super(failure.explanation); }
}

export function blockedInput(ledger: ContributionLedger, invocation: Invocation): InputFailure | undefined {
  for (const input of invocation.request.inputs ?? []) {
    if (input.kind === 'fixed') continue;
    const source = ledger.attribute(input.target.informand, input.target.attribute).maintainer!;
    const judgment = ledger.settlement(source);
    if (!permitsSupport(ledger, invocation.result, source) || judgment.basis.some(node => node.inquiry === invocation.result)) {
      return { reason: 'ineligible', input, path: [source], restricted: false,
        explanation: 'The required judgment cannot supply independent evidence to this inquiry.' };
    }
    if (judgment.status === 'settled') continue;
    const route = judgment.routes[0]!.path;
    const path = route.filter(id => invocation.domain === 'book' || ledger.invocation(ledger.result(id).origin).domain === 'architecture');
    return { reason: 'automatic-settlement-not-implemented', input, path, restricted: path.length < route.length,
      explanation: 'Required current support is unsettled. Automatic settlement is unavailable.' };
  }
}
