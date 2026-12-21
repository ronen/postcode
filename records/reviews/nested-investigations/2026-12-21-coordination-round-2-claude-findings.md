# Coordinate one bounded request: findings

Record type: findings
Received: 2026-12-21
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Coordinate one bounded request](2026-12-21-coordination-handoff.md)
Round: 2
Reviewed target: `f001081b19a12ff3fc60263b683958b0729ef6ec`
Prior findings: [Round 1](2026-12-21-coordination-round-1-claude-findings.md)
Prior reviewed target: `4493f5aa0ae259e44f693525d4c9c8132a76dc93`

## Returned findings

### Scope and method

This round reviews the correction commit `f001081b` against the round-1 target. The
intervening commit `0dc39d14` adds only the round-1 findings record. The human asked for
re-review in conversation, without a separate rereview note, so the commit message served
as the account of the corrections:

- keep final Session validation without undoing a completed result;
- record nested stops through registration and execution;
- preserve individual guard semantics across routes;
- prefer shared exhaustion at simultaneous limits;
- count replies received past the deadline;
- share follow-up eligibility;
- reject impossible fixed-Domain bindings;
- explain the lifecycle mapping and the prerequisite assumption.

I read the full diff: `session.ts`, `nested.ts`, `evaluation.ts`, `dialog.ts`,
`request-budget.ts`, `catalog.ts`, `admission.ts`, `executor.ts`, `operations.ts`,
`work-attribution.ts`, `contributions.md`, and the test changes. I checked each change
against the round-1 finding it answers and looked for new defects at the changed
boundaries. I reran my round-1 probes (P1–P4) against the rebuilt target. The scratch
scripts live outside the repository, and I made no repository change other than this
record.

### Verification performed

- `npm run build`, `npm run check`: passed.
- `node --test _build/test/nested-investigations.test.js`: 34 passed, 0 failed. Seven tests
  are new, and two existing tests were adapted.
- `npm test -- --test-concurrency=2`, first run: 730 passed, 2 failed.
  - `book-application.test.js`: the Session was invalidated because inputs changed or
    could not be verified.
  - `contribution-modules.test.js`: an `analysis-inputs` identity differed between two
    analyses.
  - Both are input-stability failures outside the changed code. Both files passed when
    rerun in isolation, and a second full run on a quiet checkout passed 732/732, on Node
    v26.13.0. I could not identify what changed the inputs during the first run; nothing
    in this worktree was modified. This matches the handoff's caution about repository
    inputs during verification. I treat it as an environmental transient, not a finding.
- Reruns of the round-1 probes:
  - **P1** (nested stop before dispatch): the nested scope now records `started`, then
    `unavailable`, with a `nestedStop`. F2 is resolved.
  - **P2** (child finalizer failure on interrupt): unchanged and correct.
  - **P3** (reply after the deadline): the reply's characters are now counted in both the
    shared and local totals. F5 is resolved.
  - **P4** (shared `milliseconds` swept from 1 to 200 ms, step 1): no run now combines an
    accepted attempt with a `shared-stop` resolution. Each outcome is a pre-execution
    refusal, an in-dialog shared stop, or an accepted answer. F1 is resolved.

### Disposition of round-1 findings, as verified

- **F1 (completed result replaced by a stop): resolved.** The post-execution
  `budget.check()` is removed (`session.ts:143`). Final Session validation (`check()`,
  `alive()`) still applies. The new test pins the behavior with a mocked clock on both a
  new execution and reuse: status `completed`, spending over the ceiling, `stopped: null`.
- **F2 (no terminal record for a stopped nested request): resolved.** `nestedEvaluation`
  now wraps its whole body. On any propagating error it records `unavailable` with
  `nestedStop`, which carries:
  - the reason;
  - `registered`;
  - the invocation and inquiry once reached;
  - the attempt once the child dialog has reported;
  - a spending snapshot.

  The error then propagates. The tests cover:
  - a stop before registration;
  - a stop between registration and execution, which shows a registration with no
    attempt;
  - interrupt, invalidation and defect at depth, with a stop recorded per level.
- **F3 (route-dependent individual tool guard): resolved.** `chargeTool` counts startup
  against the local guard only for focused investigations and the organizers, on any
  route. Unguarded startup is charged to shared spending and reported in the attempt's
  `spent.toolCalls`. A new test shows a nested Architectural Survey keeping its full local
  allowance after startup acquisitions.
- **F4 (classifications not derived from the executable routes): resolved for follow-ups,
  recorded for prerequisites.**
  - `supportsFollowUp` is now shared by admission, the instructions and execution.
  - `possiblePrerequisites` is documented as declared only by controlled catalogs. The
    documentation notes that no prerequisite-investigation route exists and asks for this
    to be rechecked in milestone 2.
- **F5 (stop precedence and accounting at boundaries): resolved.**
  - Simultaneous limits now consistently give the shared stop precedence, at dispatch, at
    a tool, on a reply and on time ties.
  - `RequestBudget.require` checks capacity without charging.
  - `tool()` and `dispatch()` commit both dimensions only when the whole event fits.
  - A reply that wins the wait is counted in full before the deadline and volume checks.
  - `check()` now also stops on a character overrun recorded by `receive`.

  The rule is documented and tested for the tool, input and reply cases.
- **F6 (terminology and outcome mapping): resolved.** The nested pre-dispatch checks no
  longer use "admission". The account now maps the Request Evaluation Outcome to
  `ApplicationResult` with its `WorkReport`. It maps the Inquiry Execution Outcome to
  `Production.outcome`, `AttemptReport.termination` and `ContributionAttemptResult`. It
  also describes `nestedStop`.
- **F7 (impossible bindings accepted): resolved.** Capture now rejects a fixed-Architecture
  caller listing a fixed-Book target. The active-chain test no longer relies on such an
  entry. The runtime Domain refusal stays covered by the subject-dependent test.

### Actionable findings

None.

### Non-defect observations

- **`nestedStop.reason` and operational I/O.** An operational I/O error that propagates
  out of a child is labelled `defect`. The Session converts the same error to an
  `AnalysisFailure` and finishes the request as `failed`. This matches how dialog attempt
  terminations already label such errors, so it adds no new inconsistency. Align the
  vocabulary if request reports are reconciled in milestone 3.
- **Different dimensions on one event.** The local elapsed guard can still take precedence
  over a shared character overrun recorded by the same reply when the local deadline is
  the earlier one. This follows the documented "earlier deadline governs" rule, and its
  effect is limited to reuse classification in that coincidence.
- **Deterministic tests.** The new tests mock `performance.now` instead of sweeping real
  timing, which answers the round-1 concern about determinism.

### Unverified areas and residual limits

These are unchanged from round 1:

- hosted inference and hosted schemas;
- stub targets;
- paths longer than 64 entries;
- an Architecture caller with Book ancestors;
- a Book caller requesting a Book target;
- Page Situation as a nested target;
- cooperative stopping during long synchronous work;
- live cost and usefulness, and the provisional numerical defaults.

The first full-suite run's transient input-stability failures are disclosed above and
were not reproduced.

### Recommendation

The corrections resolve all round-1 findings without introducing new defects that I could
find. Each correction is covered by deterministic controlled tests. From this review's
perspective, coordination is ready for the organizer and authorship transition (milestone
2), subject to the human's direction.

- The pause before enabling agent calls still applies, as the handoff requires.
- `possiblePrerequisites` should be rechecked in milestone 2, as the documentation now
  says.
- This review does not close the task or authorize merging. The final integrated review
  remains required.
