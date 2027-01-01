import { CommandInterrupted, SessionInvalidated, TerminalFinalizationError } from '../execution-errors.js';
import type { RecordId } from '../records.js';
import { SharedStop, type RequestBudget } from '../investigation/request-budget.js';
import type { WorkScope, RequestWork } from '../work-attribution.js';
import { hasQualifyingSurvey } from './book-organizing.js';
import { canonical } from '../identity.js';
import { record } from './catalog.js';
import { dialogInstructions } from './dialog.js';
import type { ContributionEvaluated } from './evaluation.js';
import { parseInquiry } from './investigations.js';
import type { ContributionLedger } from './ledger.js';
import { InvalidContribution, UnknownReference } from './model.js';
import type { Invocation, InvocationId, InvocationRequest, Production, ProductionId, QueryResultId } from './model.js';
import type { ContributionOperation, ContributionOperationCatalog } from './operations.js';
import type { ProductionHandle } from './production.js';

export interface EvaluationTool {
  readonly kind: 'evaluate';
  readonly request: unknown;
  readonly fresh?: boolean;
  readonly advice?: import('./execution-journal.js').Advice;
}

export type NestedReport =
  | { readonly disposition: 'declined'; readonly reason: 'invalid-request' | 'outside-repertoire' | 'domain' | 'active-chain' | 'prerequisite' | 'mandatory-input';
      readonly failure?: import('./required-inputs.js').InputFailure; readonly result?: QueryResultId; readonly path?: readonly QueryResultId[]; readonly restricted?: boolean }
  | { readonly disposition: 'reused' | 'executed' | 'unavailable'; readonly result: QueryResultId; readonly production: ProductionId;
      readonly outcome: NonNullable<ContributionEvaluated['attemptResult']>['outcome']['kind'];
      readonly fulfillment: 'fulfilled' | 'unfulfilled' | 'no-answer-supplied' | null;
      readonly reportedInability: boolean;
      /** This execution retained visible items but supplied no answer, including accepted undesignated work. */
      readonly partialRetention: boolean;
      readonly acquisition: string };

export interface NestedResponse {
  readonly report: NestedReport;
  delivered(): void;
}

interface NestedProgress {
  registered: boolean;
  invocation?: InvocationId;
  result?: QueryResultId;
  attempt?: RecordId;
}

/** Request attribution only. No report is available for dispatch to the caller. */
export interface NestedStop extends Readonly<NestedProgress> {
  readonly reason: 'shared-stop' | 'interrupted' | 'invalidated' | 'defect';
}

export interface Parent {
  readonly selected?: QueryResultId;
  readonly progress: NestedProgress;
  readonly caller: ProductionHandle;
  readonly reusable: Production | undefined;
  readonly chain: readonly Invocation[];
  readonly scope?: WorkScope;
}

/** Only fixed host vocabulary and opaque identities cross this boundary. Never project current standing here. */
function operationalReport(evaluation: ContributionEvaluated, caller: ProductionHandle): NestedReport {
  if (evaluation.blocked) return { disposition: 'declined', reason: 'mandatory-input', result: evaluation.result,
    failure: evaluation.blocked, path: evaluation.blocked.path, restricted: evaluation.blocked.restricted };
  const attempt = evaluation.attemptResult!;
  const production = evaluation.execution?.production ?? evaluation.attempt!;
  const fulfillment = attempt.fulfillment?.status;
  return {
    disposition: evaluation.reused ? 'reused' : evaluation.execution ? 'executed' : 'unavailable',
    result: evaluation.result, production: production.id,
    outcome: attempt.outcome.kind,
    fulfillment: fulfillment === 'fulfilled' || fulfillment === 'unfulfilled' || fulfillment === 'no-answer-supplied' ? fulfillment : null,
    reportedInability: attempt.report?.inability != null,
    // An accepted submission can supply findings without designating an answer.
    partialRetention: !attempt.answers.length && caller.retainedItems(production.id, 0, 1).listed.length > 0,
    acquisition: 'Use inventory on the result for current answers, then entry and member. For retained partial findings use partial-items with production, then item.',
  };
}

/** The host owns the chain and supplies the bound caller. No agent field can select either. */
export function nestedEvaluation(ledger: ContributionLedger, operations: ContributionOperationCatalog, chain: readonly Invocation[],
  budget: RequestBudget, work: RequestWork | undefined,
  reusable: (operation: ContributionOperation, result: QueryResultId) => Production | undefined,
  run: (request: InvocationRequest, operation: ContributionOperation, fresh: boolean, parent: Parent) => Promise<ContributionEvaluated>) {
  const origin = chain.at(-1)!;
  const targets = operations[origin.request.operation]!.evaluations ?? [];
  return async (caller: ProductionHandle, tool: EvaluationTool, sequence: number, recipient?: QueryResultId): Promise<NestedResponse> => {
    if (caller.closed || caller.invocation !== origin.id) throw new Error('Nested work requires its active calling execution');
    const fresh = tool.fresh === true;
    const scope = work?.scope('Evaluate an optional inquiry for the waiting investigator.', caller.id, 'nested-evaluation',
      { kind: 'evaluate', request: tool.request, fresh }, sequence);
    scope?.record('interpretation', 'started', { records: [], spending: budget.snapshot() });
    const progress: NestedProgress = { registered: false };
    try {
      scope?.check();
      budget.step();
      const finish = (report: NestedReport): NestedResponse => {
        const records = report.disposition === 'declined' ? [] : [report.production];
        scope?.record('interpretation', report.disposition === 'declined' ? 'unavailable' : 'finished',
          { records, nested: report, spending: budget.snapshot() });
        return { report, delivered: () => scope?.record('interpretation', 'consumed', { records, nested: report }) };
      };
      let resolved;
      try {
        record(tool, ['kind', 'request', 'fresh'], 'evaluation');
        if (tool.fresh !== undefined && typeof tool.fresh !== 'boolean') throw new InvalidContribution('Expected boolean fresh');
        const input = record(tool.request, ledger.maintained ? ['operation', 'subjects', 'parameters', 'resultContract', 'result']
          : ['operation', 'subjects', 'parameters', 'resultContract'], 'evaluation request');
        if (typeof input.operation !== 'string' || !targets.includes(input.operation)) return finish({ disposition: 'declined', reason: 'outside-repertoire' });
        const { result, ...request } = input;
        if (ledger.maintained && operations[input.operation]?.identity === 'explicit') {
          if (typeof result !== 'string') throw new InvalidContribution('Select the established inquiry');
          const existing = ledger.invocation(ledger.result(result as QueryResultId).origin);
          const selected = ledger.resolveInquiry(parseInquiry(ledger, request));
          if (canonical(existing.request) !== canonical(selected.request)) throw new InvalidContribution('Inquiry selection mismatch');
          resolved = { ...selected, existing };
        } else {
          if (result !== undefined) throw new InvalidContribution('Unexpected explicit selection');
          resolved = ledger.resolveInquiry(parseInquiry(ledger, request));
        }
      } catch (error) {
        if (!(error instanceof InvalidContribution || error instanceof UnknownReference)) throw error;
        return finish({ disposition: 'declined', reason: 'invalid-request' });
      }
      const { domain, request, existing } = resolved;
      if (recipient && existing?.result !== recipient) return finish({ disposition: 'declined', reason: 'invalid-request' });
      const target = operations[request.operation]!;
      if (caller.domain === 'architecture' && domain !== 'architecture') return finish({ disposition: 'declined', reason: 'domain' });
      if (existing && chain.some(active => active.result === existing.result)) {
        const visible = chain.filter(active => caller.domain === 'book' || active.domain === 'architecture');
        return finish({ disposition: 'declined', reason: 'active-chain', result: existing.result,
          path: [...visible.slice(-64).map(active => active.result), existing.result],
          restricted: visible.length !== chain.length || visible.length > 64 });
      }
      if (target.id === 'page-situation' && !hasQualifyingSurvey(ledger)) return finish({ disposition: 'declined', reason: 'prerequisite' });
      const selected = !fresh && existing ? reusable(target, existing.result) : undefined;
      if (!selected) {
        budget.check();
        const left = budget.remaining;
        if (!left.calls) budget.exhaust('calls');
        if (!left.characters) budget.exhaust('characters');
        // This is a lower bound: the entire instruction string is mandatory on the first exchange.
        if (JSON.stringify(dialogInstructions(target, domain, operations)).length > left.characters) {
          return finish({ disposition: 'declined', reason: 'mandatory-input', ...(existing ? { result: existing.result } : {}) });
        }
      }
      const evaluated = await run(request, target, fresh, { caller, chain, progress, ...(ledger.maintained && existing ? { selected: existing.result } : {}), reusable: selected, ...(scope ? { scope } : {}) });
      return finish(operationalReport(evaluated, caller));
    } catch (error) {
      const cause = error instanceof TerminalFinalizationError ? error.terminal : error;
      const reason = cause instanceof SharedStop ? 'shared-stop' : cause instanceof CommandInterrupted ? 'interrupted'
        : cause instanceof SessionInvalidated ? 'invalidated' : 'defect';
      scope?.record('interpretation', 'unavailable', { records: [], nestedStop: { ...progress, reason }, spending: budget.snapshot() });
      throw error;
    }
  };
}
