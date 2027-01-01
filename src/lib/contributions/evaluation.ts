import { blockedInput, InputUnavailable, type InputFailure } from './required-inputs.js';
import { captureCeiling, RequestBudget, sharedCeiling, type RequestCeiling } from '../investigation/request-budget.js';
import { nestedEvaluation, type Parent } from './nested.js';
import { subjectOwner } from './subjects.js';
import { operationBounds } from '../investigation/bounds.js';
import { stubInvestigation } from './stub.js';
import { untilAborted } from '../execution-wait.js';
import type { RequestWork } from '../work-attribution.js';
import type { AgentFailure, AttemptReport } from '../investigation/contracts.js';
import type { InvestigationBounds } from '../investigation/bounds.js';
import type { InvestigationUsage } from '../investigation/usage.js';
import type { ProgramRecordStore, RecordId } from '../records.js';
import { conductDialog } from './dialog.js';
import type { DialogAgent, DialogEvidence, DialogExecution, DialogOutcome } from './dialog.js';
import type { ContributionLedger } from './ledger.js';
import type { Invocation, InvocationRequest, MetadataAddress, Production, ProducerReport, QueryResultId } from './model.js';
import type { ContributionOperation, ContributionOperationCatalog } from './operations.js';
import { contributionOperationMethod, resultContract } from './operations.js';
import type { AnswerStanding, ResultContract } from './outcomes.js';
import { answerStanding, assessFulfillment, attemptAnswers, isReusableOutcome } from './outcomes.js';

export interface ContributionAttemptResult {
  readonly outcome: Exclude<DialogOutcome, { readonly kind: 'accepted' }> | { readonly kind: 'accepted' };
  /** Exact designations and standing captured for this report, even without a result contract.
   * A failed attempt leaves any earlier assessment intact. */
  readonly answers: readonly AnswerStanding[];
  readonly fulfillment: import('./outcomes.js').Fulfillment | null;
  readonly report: ProducerReport | null;
  readonly partial?: NonNullable<Production['partial']>;
}
export interface ContributionEvaluated {
  readonly blocked?: InputFailure;
  readonly attemptResult: ContributionAttemptResult | null;
  readonly invocation: Invocation;
  readonly result: QueryResultId;
  /** True when a compatible retained outcome answered the request and no dialog ran. */
  readonly reused: boolean;
  readonly execution: DialogExecution | null;
  /** The retained attempt selected without a dialog execution, including configuration failure. */
  readonly attempt: Production | null;
  readonly unavailable: AgentFailure | null;
}
export interface ContributionDependencies {
  readonly dialogAgent?: DialogAgent;
  readonly agent?: DialogAgent;
  readonly selectDialogAgent?: (request: InvocationRequest) => Promise<DialogAgent>;
  readonly operations?: ContributionOperationCatalog;
  readonly bounds?: InvestigationBounds;
  readonly sharedCeiling?: RequestCeiling;
  readonly onProgress?: ((report: AttemptReport) => void) | undefined;
  readonly onReport?: ((report: AttemptReport) => void) | undefined;
}

/**
 * Evaluation of contribution operations: select a compatible retained outcome or obtain the
 * missing work through a dialog. An ordinary request reuses completed work for the same
 * question, including after fresh attempts or later declarations. An explicit fresh request
 * always runs a new producing attempt and never displaces anything by itself.
 */
export function contributionEvaluation(store: ProgramRecordStore, ledger: ContributionLedger, evidence: DialogEvidence, usage: InvestigationUsage,
  dependencies: ContributionDependencies, check: () => Promise<void>, signal: AbortSignal) {
  const completed = new Map<Production['id'], ContributionAttemptResult>();
  type Options = { readonly fresh?: boolean; readonly result?: QueryResultId; readonly context?: readonly MetadataAddress[]; readonly subject: RecordId; readonly work?: RequestWork };
  const reusable = (method: string, result: QueryResultId) => ledger.productions().findLast(production =>
    production.producer.method === method && production.invocation !== null && ledger.invocation(production.invocation).result === result
      && isReusableOutcome(production.outcome));
  async function run(request: InvocationRequest, operation: ContributionOperation, contract: ResultContract | null,
    options: Options, budget?: RequestBudget, parent?: Parent): Promise<ContributionEvaluated> {
    await check();
    signal.throwIfAborted();
    budget?.check();
    if (operation.evaluations?.length && !budget) throw new Error('Evaluation repertoire requires a shared ceiling');
    const method = contributionOperationMethod(operation, dependencies.operations);
    if (operation.id !== request.operation || (contract?.id ?? null) !== request.resultContract) throw new Error('Execution must match the requested operation and result contract');
    const position = ledger.position, fresh = options.fresh === true;
    const { invocation, result } = ledger.invoke(request, { fresh, ...(parent ? { producer: parent.caller } : {}), ...(options.result === undefined ? {} : { result: options.result }) });
    if (parent) {
      parent.progress.invocation = invocation.id;
      parent.progress.result = result.id;
      parent.progress.registered = position !== ledger.position;
      if (parent.progress.registered) parent.scope?.record('interpretation', 'established', { records: [result.id, invocation.id] });
    }
    if (!fresh) {
      // Concluded productions are recorded in completion order. The attempt report
      // follows the latest reusable execution; the projection selects standing answers.
      const attempt = parent ? parent.reusable : reusable(method, result.id);
      if (attempt && (attempt.outcome.kind === 'accepted' || attempt.outcome.kind === 'no-contribution' || attempt.outcome.kind === 'incomplete')) {
        let attemptResult = completed.get(attempt.id);
        if (!attemptResult) {
          const supplied = attemptAnswers(ledger, attempt, result.id);
          attemptResult = { outcome: attempt.outcome.kind === 'accepted' ? { kind: 'accepted' } : attempt.outcome.failure,
            answers: supplied.map(address => answerStanding(ledger, address)),
            fulfillment: contract && attempt.outcome.kind === 'accepted' ? assessFulfillment(ledger, contract, result.id, supplied) : null,
            report: attempt.report, ...(attempt.partial ? { partial: attempt.partial } : {}) };
          completed.set(attempt.id, attemptResult);
        }
        (parent?.scope ?? options.work?.scope('Reuse a retained producing outcome.', attempt.id))?.record('interpretation', 'reused', {
          records: [attempt.id, ...attempt.investigrams], ...(parent ? { execution: attemptResult } : {}) });
        return { invocation, result: result.id, reused: true, execution: null, attempt, unavailable: null, attemptResult };
      }
    }
    const blocked = (failure: InputFailure): ContributionEvaluated => {
      (parent?.scope ?? options.work?.scope('Prepare the required assessment inputs.', result.id))?.record('interpretation', 'unavailable',
        { records: [result.id, ...failure.path], limitations: [failure.reason, failure.explanation] });
      return { invocation, result: result.id, reused: false, execution: null, attempt: null, unavailable: null, attemptResult: null, blocked: failure };
    };
    const prerequisite = blockedInput(ledger, invocation);
    if (prerequisite) return blocked(prerequisite);
    const select = () => dependencies.selectDialogAgent!(invocation.request);
    const agent = operation.implementation === 'stub' ? stubInvestigation : dependencies.selectDialogAgent
      ? await (budget ? budget.wait(select, signal) : untilAborted(select, signal)) : dependencies.dialogAgent ?? dependencies.agent;
    signal.throwIfAborted();
    budget?.check();
    if (!agent) {
      const unavailable: AgentFailure = { kind: 'configuration-unavailable', code: 'investigating-agent-not-configured',
        diagnostic: 'No investigating agent is configured for contribution investigations.' };
      const attempt = ledger.abandon(ledger.begin({ producer: { mechanism: 'agentic', method, agent: null }, invocation: invocation.id }), unavailable.kind, unavailable);
      const attemptResult = { outcome: unavailable, answers: [], fulfillment: null, report: null };
      completed.set(attempt.id, attemptResult);
      (parent?.scope ?? options.work?.scope('Retain the unavailable investigation attempt; no agent was opened.', attempt.id))?.record('interpretation', 'established', {
        records: [attempt.id], execution: attemptResult, limitations: [unavailable.diagnostic] });
      return { invocation, result: result.id, reused: false, execution: null, attempt, attemptResult, unavailable };
    }
    const report = (value: Omit<AttemptReport, 'session' | 'request'>): AttemptReport => ({ ...value, session: ledger.session,
        inquiry: result.id, invocation: invocation.id, ...(parent ? { caller: parent.caller.id } : {}),
        ...(options.work ? { parent: options.work.context } : {}),
        request: { operation: operation.id, subject: options.subject, parameters: {} },
        ...(request.option ? { followUp: { owner: request.option.investigram, key: request.option.key,
          meaning: ledger.investigram(request.option.investigram).options.find(option => option.key === request.option!.key)!.meaning } } : {}) });
    const operations = dependencies.operations;
    const evaluate = budget && operations ? nestedEvaluation(ledger, operations, [...(parent?.chain ?? []), invocation], budget, options.work,
      (target, id) => reusable(contributionOperationMethod(target, operations), id),
      (child, target, fresh, parent) => {
        const contract = resultContract(child.resultContract);
        if (contract === undefined) throw new Error('Unknown nested result contract');
        const subject = child.subjects[0]?.subject;
        return run(child, target, contract, { fresh, ...(parent.selected ? { result: parent.selected } : {}),
          subject: !subject ? parent.selected! : subject.kind === 'scope' ? ledger.session : subjectOwner(subject),
          ...(options.work ? { work: options.work } : {}) }, budget, parent);
      }) : undefined;
    let execution: DialogExecution;
    try { execution = await conductDialog({ ledger, store, evidence, operation: { ...operation, method, contract }, invocation: invocation.id, fresh, agent, ...(options.work ? { work: options.work } : {}), ...(dependencies.operations ? { operations: dependencies.operations } : {}), usage, check, signal,
      ...(budget ? { budget } : {}), ...(evaluate ? { evaluate } : {}),
      onReport: value => {
        if (parent) parent.progress.attempt = value.attempt;
        dependencies.onReport?.(report(value));
      }, onProgress: value => dependencies.onProgress?.(report(value)),
      bounds: operationBounds(operation.id, dependencies.bounds), ...(options.context ? { context: options.context } : {}) }); }
    catch (error) {
      if (error instanceof InputUnavailable) return blocked(error.failure);
      throw error;
    }
    if (signal.aborted) throw signal.reason;
    const { outcome } = execution;
    const attemptResult: ContributionAttemptResult = { outcome: outcome.kind === 'accepted' ? { kind: 'accepted' } : outcome,
      answers: attemptAnswers(ledger, execution.production, result.id).map(address => answerStanding(ledger, address)),
      fulfillment: outcome.kind === 'accepted' ? outcome.fulfillment : null, report: execution.production.report, ...(execution.production.partial ? { partial: execution.production.partial } : {}) };
    completed.set(execution.production.id, attemptResult);
    (parent?.scope ?? options.work?.scope('Retain the producing outcome and its accepted contributions.', execution.production.id))?.record('interpretation', 'established', {
      records: [execution.production.id, ...execution.production.investigrams], ...(parent ? { execution: attemptResult } : {}),
      limitations: [`Producing outcome: ${outcome.kind}.`] });
    return { invocation, result: result.id, reused: false, execution, attempt: null, attemptResult,
      unavailable: outcome.kind === 'communication-failure' || outcome.kind === 'configuration-unavailable' ? outcome : null };
  }
  return { evaluate(request: InvocationRequest, operation: ContributionOperation, contract: ResultContract | null, options: Options) {
    const budget = options.work?.budget ?? (!options.work && operation.evaluations?.length
      ? new RequestBudget(captureCeiling(dependencies.sharedCeiling ?? sharedCeiling)) : undefined);
    budget?.step();
    return run(request, operation, contract, options, budget);
  } };
}
