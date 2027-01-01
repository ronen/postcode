import { untilAborted } from '../execution-wait.js';
import { SessionInvalidated } from '../execution-errors.js';
import { SubmissionRepairs } from './partial-retention.js';
import type { Acceptance, ContributionLedger } from './ledger.js';
import { InvalidContribution, addressKey, itemKey } from './model.js';
import type { AssociationAddress, AssociationDeclaration, ContentItem, Declaration, DeclarationAddress, InvocationId, ItemAddress, Producer, Production, ProductionFailure, QueryResultId } from './model.js';
import type { ProductionHandle } from './production.js';

export const nestedBookAcquisition = 'Use {kind:"assessment",target:{informand:result,attribute:"answers"}} with the returned result handle, then entry and member as needed. Check purposes. Guidance can inform advice. Only supporting acquisitions can justify publication. For retained partial findings use {kind:"partial-items",production,offset?} from the report, then item.';

export function isReusableOutcome(outcome: Production['outcome']): boolean {
  if (outcome.kind === 'accepted') return true;
  if (outcome.kind !== 'no-contribution' && outcome.kind !== 'incomplete') return false;
  if ('refresh' in outcome.failure && outcome.failure.refresh) return false;
  return outcome.failure.kind !== 'requires-reassessment-of-support' && outcome.failure.kind !== 'shared-stop' && outcome.failure.kind !== 'communication-failure' && outcome.failure.kind !== 'configuration-unavailable';
}

/** A requirement of a requested result contract, checked against the actual selected answer. */
export type Requirement =
  | { readonly kind: 'designated-answer'; readonly description: string }
  | { readonly kind: 'interpretation'; readonly description: string; readonly unmet: (items: readonly { type: string; body: unknown }[]) => string | null }
  /** Required specialized content. `unmet` explains a shortfall in an item of the type, or returns null when it satisfies the requirement. */
  | { readonly kind: 'content'; readonly description: string; readonly type: string; readonly unmet?: (body: unknown) => string | null };
export interface ResultContract { readonly id: string; readonly perInterpretation?: readonly string[]; readonly focusedAssessment?: true; readonly requirements: readonly Requirement[] }

export interface AnswerStanding {
  readonly designation: AssociationAddress;
  /** Standing captured when fulfillment is assessed; returning an old designation does not re-adopt it. */
  readonly standing: { readonly state: 'standing' | 'displaced';
    readonly displacedBy: readonly { readonly change: DeclarationAddress; readonly operation: 'supersede' | 'withdraw' }[] };
}
export interface AlternativeFulfillment extends AnswerStanding {
  /** Unmet requirements determined by PostCode's contract checks for this alternative's own selected content. */
  readonly unmet: readonly { readonly requirement: string; readonly reason: string }[];
}
/**
 * Request fulfillment, separate from contribution validity and from substantive
 * correctness. A met contract does not establish that the answer is true.
 */
export interface Fulfillment {
  readonly contract: string;
  readonly result: QueryResultId;
  /**
   * `fulfilled` only when every alternative in scope meets every requirement.
   * `no-current-answer` means every designation was displaced; `no-designated-answer`
   * means none was ever supplied. `no-answer-supplied` means an explicit selection, such as
   * one attempt's own answers, was empty; other answers of the Query result may still stand.
   * None of these establishes absence of findings.
   */
  readonly status: 'fulfilled' | 'unfulfilled' | 'no-current-answer' | 'no-designated-answer' | 'no-answer-supplied';
  readonly alternatives: readonly AlternativeFulfillment[];
  /** Exact historical designations and the changes that displaced them, for qualified historical access. */
  readonly history: readonly { readonly designation: AssociationAddress; readonly displacedBy: readonly DeclarationAddress[] }[];
}

/** Capture the exact designation's standing without changing it or recording exposure. */
export function answerStanding(ledger: ContributionLedger, designation: AssociationAddress): AnswerStanding {
  const standing = ledger.standing(designation);
  return { designation, standing: { state: standing.state, displacedBy: standing.displacedBy.map(change => {
    const declaration = ledger.declaration(change);
    if (declaration.operation === 'add') throw new Error('Expected a displacing declaration');
    return { change, operation: declaration.operation };
  }) } };
}

/** Items selected by a designation, directly and through declaration membership. */
export function designatedItems(ledger: Pick<ContributionLedger, 'association'>, designation: AssociationAddress, interpretation?: string): readonly ItemAddress[] {
  const items = new Map<string, ItemAddress>();
  const queue = [designation], seen = new Set<string>();
  for (const address of queue) {
    const key = addressKey(address);
    if (seen.has(key)) continue;
    seen.add(key);
    const use = ledger.association(address).declaration;
    const selected = address === designation && interpretation !== undefined
      ? use.interpretations?.find(value => value.key === interpretation) : use;
    if (!selected) throw new InvalidContribution('Unknown interpretation');
    for (const member of selected.members) {
      if (member.kind === 'item') items.set(itemKey(member.item), member.item);
      else queue.push(member.association);
    }
  }
  return [...items.values()];
}

export function unmetRequirements(contract: ResultContract, items: readonly { type: string; body: unknown }[]) {
  return contract.requirements.flatMap(requirement => {
    if (requirement.kind === 'designated-answer') return [];
    if (requirement.kind === 'interpretation') {
      const reason = requirement.unmet(items);
      return reason === null ? [] : [{ requirement: requirement.description, reason }];
    }
    const candidates = items.filter(item => item.type === requirement.type);
    if (!candidates.length) return [{ requirement: requirement.description, reason: `The selected answer contains no ${requirement.type} content.` }];
    const reasons = candidates.map(item => {
      try { return requirement.unmet?.(item.body) ?? null; }
      catch (cause) { throw new Error('Result requirement check failed: ' + requirement.description, { cause }); }
    });
    return reasons.some(reason => reason === null) ? [] : [{ requirement: requirement.description, reason: reasons[0]! }];
  });
}

/** Use exactly the same selection for staged acceptance and later inspection.
 * A nested answer with its own readings contributes each obligation separately.
 * Ungrouped membership supplies complementary material within the same reading. */
export function designationRequirements(contract: ResultContract, root: AssociationDeclaration,
  declaration: (address: AssociationAddress) => Declaration, item: (address: ItemAddress) => ContentItem) {
  const problems: { requirement: string; reason: string }[] = [];
  const pending = [root], grouped = new Set<string>();
  for (const use of pending) {
    const readings = (contract.perInterpretation ? use.interpretations : undefined) ?? [{ members: use.members, key: null }];
    for (const reading of readings) {
      const queue = [...reading.members], seen = new Set<string>(), items: ContentItem[] = [];
      let nested = false;
      for (const member of queue) {
        if (member.kind === 'item') { items.push(item(member.item)); continue; }
        const key = addressKey(member.association);
        if (contract.focusedAssessment || seen.has(key)) continue;
        seen.add(key);
        const child = declaration(member.association);
        if (child.operation === 'withdraw') throw new InvalidContribution('A withdrawal cannot be an answer member.');
        if (contract.perInterpretation && child.interpretations) {
          nested = true;
          if (!grouped.has(key)) { pending.push(child); grouped.add(key); }
        } else queue.push(...child.members);
      }
      // Prose beside a nested set of readings explains it. It does not
      // independently assert another model or a negative finding.
      if (nested && !items.some(value => contract.perInterpretation?.includes(value.type))) continue;
      for (const problem of unmetRequirements(contract, items)) problems.push(reading.key === null ? problem
        : { ...problem, reason: 'Interpretation ' + reading.key + ' — ' + problem.reason });
    }
  }
  return problems;
}

/**
 * Assess a contract against current designated answers, or against an explicit selection
 * of particular alternatives. Read-only: assessment records no producer exposure.
 */
export function assessFulfillment(ledger: ContributionLedger, contract: ResultContract, result: QueryResultId,
  selection?: readonly AssociationAddress[]): Fulfillment {
  const all = ledger.designations(result, 'all');
  const selected = selection ?? ledger.designations(result, 'current').map(entry => entry.address);
  const known = new Set(all.map(entry => addressKey(entry.address)));
  if (selected.some(address => !known.has(addressKey(address)))) throw new Error('Selected designation does not belong to this Query result');
  const alternatives = selected.map(designation => {
    const unmet = designationRequirements(contract, ledger.association(designation).declaration,
      address => ledger.declaration(address), address => ledger.item(address));
    return { ...answerStanding(ledger, designation), unmet };
  });
  const history = all.flatMap(entry => {
    const displacedBy = ledger.standing(entry.address).displacedBy;
    return displacedBy.length ? [{ designation: entry.address, displacedBy }] : [];
  });
  const needsAnswer = contract.requirements.length > 0;
  const status = alternatives.length ? alternatives.every(item => !item.unmet.length) ? 'fulfilled' : 'unfulfilled'
    : !needsAnswer ? 'fulfilled' : selection ? 'no-answer-supplied' : all.length ? 'no-current-answer' : 'no-designated-answer';
  return { contract: contract.id, result, status, alternatives, history };
}

/** Shared submission guidance for report-only returns and substantive investigrams. */
export const contributionSubmissionGuidance = 'investigrams may be empty when a producer report is supplied. For an answer-only return, use { investigrams: [], report: { answer: [address] } }; no placeholder investigram is needed. Every investigram must contribute at least one content item, organizing declaration or qualified metadata entry (option or illustration). A qualification alone is not a contribution. If you choose to retain an adequacy judgment as content, put it in a qualified prose item; that note does not require a new answer designation.';

/** Shared authoring guidance for the producer report's explicit answer selection. */
export const reportAnswerGuidance = 'report.answer is optional: this submission’s own answer designations already count as its answer, so you need not repeat them. Use report.answer to explicitly return existing answer designations for this invocation, for example when an earlier answer remains adequate and no new designation is needed. Each entry is { investigram: <retained investigram handle>, declaration: <declaration key> }, or { investigram: { local: <investigram key in this submission> }, declaration: <declaration key> } for a designation in this submission. The declaration must be an add or supersede designation of this invocation’s Query result. Reference the owning investigram and declaration key, not an invocation handle, Query result handle or arbitrary dialogue handle. Repeating an own designation here is allowed but unnecessary; do not list the same address twice. Returning an existing designation does not change its standing or clear its reconsideration causes. A withdrawn or superseded designation may be returned with its displaced standing; this is neither endorsement nor re-adoption. Making its content current again requires a new designation declaration.';

/**
 * The answers one concluded attempt supplied for a Query result: the designations its own
 * investigrams declared for it, and exact existing designations it reported as its answer.
 * Answers that merely stand for the same Query result from other attempts are not included.
 */
export function attemptAnswers(ledger: ContributionLedger, production: Production, result: QueryResultId): readonly AssociationAddress[] {
  const answers = new Map<string, AssociationAddress>();
  for (const id of production.investigrams) for (const declaration of ledger.investigram(id).declarations) {
    if (declaration.operation !== 'withdraw' && declaration.target.kind === 'result' && declaration.target.result === result) {
      const address = { investigram: id, declaration: declaration.key };
      answers.set(addressKey(address), address);
    }
  }
  for (const address of [...(production.submissions ?? []).flatMap(submission => submission.report?.answer ?? []), ...(production.report?.answer ?? [])]) {
    const target = ledger.association(address).declaration.target;
    if (target.kind === 'result' && target.result === result) answers.set(addressKey(address), address);
  }
  return [...answers.values()];
}

/** What a producing attempt returned, kept distinct from whether a retained contribution fulfills its request. */
export type ProductionOutcome =
  /** Nothing was submitted; no unaccepted partial work is retained. */
  | { readonly kind: 'no-contribution'; readonly reason: string; readonly production: Production }
  /** A terminal rejection, with any reference-closed content reported on the production. */
  | (Extract<ProductionFailure, { kind: 'invalid-submission' | 'contract-shortfall' }> & { readonly production: Production })
  /** A valid contribution whose declarations take effect. An attempt may supply content without designating an answer. */
  | { readonly kind: 'accepted'; readonly acceptance: Acceptance; readonly production: Production; readonly repairs: number;
    /**
     * Determined by PostCode's contract checks, for the answers this attempt itself supplied.
     * An earlier answer still standing for the same Query result does not fulfill this attempt
     * unless the attempt explicitly returned it. Assess the Query result as a whole separately.
     */
    readonly fulfillment: Fulfillment | null;
    /** Reported by the producer; a different observation from the contract checks. */
    readonly reportedInability: string | null };

export interface ProductionRequest {
  readonly producer: Producer;
  readonly invocation?: InvocationId | null;
  readonly contract?: ResultContract | null;
  readonly signal?: AbortSignal;
  readonly check?: () => Promise<void>;
  /** Bounded submission repair attempts within the same execution. */
  readonly repairs?: number;
}
/** Returns a contribution to submit, or undefined to end without submitting. */
export type Produce = (production: ProductionHandle, repair: { readonly problem: string } | null) => unknown | Promise<unknown>;

/**
 * The common producer boundary: one producing execution acquires its inputs through its
 * production, submits explicitly, and is accepted or concluded. Mechanical wrappers and
 * agentic dialog coordination share this acceptance and outcome contract, not an execution protocol.
 * Unexpected defects propagate.
 */
export async function produce(ledger: ContributionLedger, request: ProductionRequest, producer: Produce): Promise<ProductionOutcome> {
  const history = new SubmissionRepairs(request.repairs ?? 0), problems = history.problems;
  const handle = ledger.begin({ producer: request.producer, invocation: request.invocation ?? null });
  for (let attempt = 0; ; attempt++) {
    let contribution: unknown;
    try {
      const submit = async () => {
        const value = await producer(handle, attempt ? { problem: problems.at(-1)! } : null);
        await request.check?.();
        return value;
      };
      contribution = request.signal ? await untilAborted(submit, request.signal) : await submit();
      request.signal?.throwIfAborted();
    } catch (error) {
      // A producer defect propagates unchanged. Its production is discarded so nothing can be submitted late.
      handle.close(error instanceof SessionInvalidated ? 'invalidated' : request.signal?.aborted ? 'interrupted' : 'defect');
      throw error;
    }
    if (contribution === undefined) {
      if (problems.length) {
        const failure = { kind: 'invalid-submission' as const, problems: [...problems, 'The producer ended repair without a submission.'] };
        return { ...failure, production: history.finish(ledger, handle, failure) };
      }
      return { kind: 'no-contribution', reason: 'not-submitted', production: ledger.abandon(handle, 'not-submitted') };
    }
    let acceptance: Acceptance;
    try {
      acceptance = ledger.accept([{ production: handle, contribution }]);
    } catch (error) {
      // Only a structural rejection keeps the production open, and only while a permitted repair continues.
      // Any other failure of acceptance, such as a defect in a content contract, ends the execution:
      // it propagates unchanged and its production is discarded so nothing can be submitted late.
      if (!(error instanceof InvalidContribution)) { handle.close(); throw error; }
      const failure = history.reject(error);
      if (history.exhausted) return { ...failure, production: history.finish(ledger, handle, failure) };
      continue;
    }
    const production = ledger.production(handle.id);
    const result = request.contract && request.invocation ? ledger.invocation(request.invocation).result : null;
    const fulfillment = request.contract && result ? assessFulfillment(ledger, request.contract, result, attemptAnswers(ledger, production, result)) : null;
    return { kind: 'accepted', acceptance, production, repairs: attempt, fulfillment, reportedInability: production.report?.inability ?? null };
  }
}
