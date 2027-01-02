Record type: handoff
Prepared: 2027-01-02
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Slice 5 evaluation, before final Copilot review
Review target: `7440739c10ed279ee6687f91909cfc2eb61f5e05`
Baseline or diff range: `ac58de1737ce46b8664910bda6c022eb80417f68..7440739c10ed279ee6687f91909cfc2eb61f5e05`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Slice 5 evaluation

## Review assignment and boundaries

Claude, assess whether the evidence supports the slice 5 conclusions
and whether the evaluation meets the approved plan. Recommend whether
to proceed to the final Copilot review. Identify any missing verification,
correction or human decision needed first.

Start at the [slice 4 disposition](2027-01-02-integrated-switch-disposition.md).
Inspect the implementation, trial drivers, tests and underlying records
directly. Follow earlier code where a conclusion depends on it. Treat
the summaries, previous reviews and model assessments as claims to
check. The later task follow-up and this handoff describe the assignment
and fall outside the implementation range. Leave all existing files
unchanged. **Make no live inference requests for this review.**

## Governing context

Read the [task and follow-ups](../../tasks/2026-12-26-retained-judgments.md#follow-ups)
and the plan's [success criteria](../../../docs/plans/retained-judgments.md#success),
[delivery commitments](../../../docs/plans/retained-judgments.md#delivery),
[Book evaluation contracts](../../../docs/plans/retained-judgments.md#book-evaluation-contracts),
[nested comparisons](../../../docs/plans/retained-judgments.md#comparisons-with-nested-investigation-trials)
and [live evaluation](../../../docs/plans/retained-judgments.md#live-book).
Apply the [specification](../../../docs/app-specification.md),
[core concepts](../../../docs/core-concepts.md),
[architectural constraints](../../../docs/architectural-constraints.md)
and accepted decisions on [maintenance](../../../docs/decisions/retained-attribute-maintenance.md),
[advisories](../../../docs/decisions/reassessment-advisories.md),
[evidence](../../../docs/decisions/evidence-and-guidance.md),
[settlement](../../../docs/decisions/inquiry-settlement.md),
[assessment execution](../../../docs/decisions/assessment-execution.md)
and [Book organization](../../../docs/decisions/book-organization-maintenance.md).

## Result under review

Compare the [questions](../../validation/retained-judgments/evaluation-questions.md),
[method](../../validation/retained-judgments/integrated-method.md),
[controls](../../validation/retained-judgments/integrated-controls.md)
and [conclusions](../../validation/retained-judgments/integrated-evaluation.md)
with the [captures](../../validation/retained-judgments/integration/)
and [drivers](../../../scripts/retained-judgments/). The work includes
changes to focus instructions and shared citation guidance and repair
feedback, plus revisions to the capability and hosted investigation
references. Automatic settlement, production page notifications and
adoption of a new repertoire remain outside this checkpoint.

## Verification already performed

The implementer ran type checking and all 815 offline tests without
skips on Node 26.13.0 at `5791e5b2`. The earlier control record reports
813 tests before the instruction regressions. Later work added evidence
extraction and packet checks. The implementer reconstructed eight
assessment packets, checked both readings per packet and reconciled
468 reservations against 452 investigator calls and 16 readings.
The 480-request allowance includes repairs and repeats. No remaining
allowance is assigned to the reviewer.

## Review focus and reproduction

1. **Evidence and independence.** Compare the questions frozen at
   `a4f54425` and the queued contrast added at `8bdb6cd6` with the
   dispatch order. Look for answer leakage, selection bias, missing
   attempts and unjustified comparisons. Trace `extract.mjs` and
   `assess.mjs` from receipts through packet selection. Separate
   investigator deliveries from additional assessor source. Check
   the two readings per packet, disagreements and uncertainty against
   the actual judgments. Evaluate the limits of using the same model.
2. **Guide and usefulness.** In `guide1.json` trace a nested request
   through its report, assessed result and subsequent use. Compare
   the initial, local and fresh surveys, reader-visible answers,
   unanswered destinations, progress recovery, supporting bases and
   repeated source reads. Test whether the judgments warrant the
   coverage claims. Check the cancellation language against
   `src/RetryPolicy.ts` lines 101–130 in Cockatiel, including the
   joint survey and cooperation comparison at 235–242.
3. **Reciprocal revision and discovery.** Compare `reciprocal1`,
   `queue1`, `repeat1` and the matched placement control. Identify who
   registered each objection, what they acquired, who stopped and
   which subsequent executions were explicit. Trace the missing timing
   placement, the interruption after 366 and the different definitions
   adopted on repeat. Which conclusions about discovery or renewal
   survive without the scripted sender? Check repeated survey advice
   at 444 and 460 against history inspection and outstanding work.
4. **Disagreement and limits.** In `dispute1.json` check what the
   excerpt authorized, which claims fresh work actually corrected and
   whether the unaided reader recognized the remaining conflict.
   Distinguish directed lookup, changed index contents, exact misses
   and Domain restrictions. Compare `routes.json` with the historical
   sequences. Recheck the full-review limits in `maintained-book.test.ts`,
   including failed retries, guidance access and the distinction between
   synthetic size and a useful family.
5. **Production changes and cost.** Inspect `5a5ed8b4` and `70518ae1`
   with their tests. Compare the four rejected citation proposals in
   `revision-targets.json` with the published assessments and the
   `queue2` and `reciprocal2` repeats. Check shared surviving targets,
   repair diagnostics, version attribution and the limits of comparing
   different outcomes. Reconcile `costs.json` with nested work, repairs,
   the local stop and independent readings. Identify remaining evidence
   gaps, including live Entity naming, and assess the proposed follow-up
   for automatic settlement under the current fresh-support rule.

Use `npm run check` and `npm test` as appropriate. Authentication tests
need local loopback access. For offline reproduction follow the
[method](../../validation/retained-judgments/integrated-method.md#reproduction)
in a separate scratch directory. With the pinned Cockatiel checkout,
build and run the offline route, placement and dispute controls and
[verify the published packets](../../validation/retained-judgments/integrated-method.md#how-to-read-the-captures).
If inputs are unavailable, identify which claims remain unverified.
Assess relevant [engineering guidelines](../../../dev/engineering-guidelines.md).
For material departures explain the practical consequence and whether
the rationale and human direction support them.

## Findings return

Follow [the review workflow](../../../dev/review.md). With repository
write access, use the [findings template](../../../dev/templates/review-findings.md)
and commit only `YYYY-MM-DD-slice-5-evaluation-round-1-claude-findings.md`
in this directory. Include the handoff, reviewer, date, round and exact
target. Under `## Returned findings` give the scope, method, checks
performed, actionable findings with code or capture references, other
observations, unverified areas and recommendation. Distinguish host
defects, investigator mistakes and limits of the study. For rereview
increment the round and identify the previous findings, target and
changes examined. Without write access return the report to the human.

## Review gate

Pause for human-arranged Claude review. The implementer will address
and verify findings, with rereview after material corrections. The
human decides whether the evidence and remaining gaps are acceptable.
The final Copilot review follows this checkpoint. Address and verify
its findings before preparing a separate integrated review for a fresh
Codex reviewer. The task remains active.
