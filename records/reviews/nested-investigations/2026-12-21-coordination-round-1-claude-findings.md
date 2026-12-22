# Coordinate one bounded request: findings

Record type: findings
Received: 2026-12-21
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Coordinate one bounded request](2026-12-21-coordination-handoff.md)
Round: 1
Reviewed target: `4493f5aa0ae259e44f693525d4c9c8132a76dc93`

## Returned findings

### Scope and method

I reviewed `43bd90d1..4493f5aa`: 20 files, about 1,180 added lines. The handoff commit
`928a5357` adds only the handoff, and I read it as the assignment. I read the source diff in
full (`admission.ts`, `catalog.ts`, `session.ts`, `reports.ts`, `nested.ts`, `evaluation.ts`,
`dialog.ts`, `ledger.ts`, `outcomes.ts`, `model.ts`, `operations.ts`, `request-budget.ts`,
`contracts.ts`, `work-attribution.ts`). I also read the surrounding code that the diff relies
on: follow-up resolution in `executor.ts`, ledger registration, `#continuing` and conclusion,
production checkpoints, and dialog startup and notices. I read all 27 coordination tests as
evidence rather than as proof.

Governing material read: plan milestone 1, the controlled cases and the continuity
conditions. I also read the decisions on lifecycle and outcomes, nested evaluation and
acquisition, shared budgets and stopping, and terminal invalidation. For independent
authorship and publication dependencies, I read only the parts relevant to registration
causes and delivery. I also read the new `contributions.md#request-coordination` account
and the engineering guidelines.

I probed the target with scratch scripts outside the repository. They import the built
target and use controlled participants. I made no repository change other than this record.

### Verification performed

- `npm run build`, `npm run check`: passed.
- `node --test _build/test/nested-investigations.test.js`: 27 passed, 0 failed.
- `npm test -- --test-concurrency=2`: 725 passed, 0 failed, on Node v26.13.0. The handoff
  reports v26.11.0.
- `git diff --check 43bd90d1 4493f5aa`: clean.
- `git diff --stat 84794a6a 43bd90d1 -- src test`: empty. This confirms the handoff's
  baseline claim.
- Probes:
  - **P1.** Shared ceiling `calls: 1`. Book Survey asks for one nested survey. Result:
    the nested-evaluation scope records only `started`, and the work report says
    `completeness: 'complete'` (F2).
  - **P2.** Interrupt while a child is pending, and the child's `conversation.close()`
    throws. Result: the request rejects with `CommandInterrupted`, both attempts are
    `interrupted`, and `interrupt()` reports `SessionShutdownError` with the child's
    `participant-cleanup` failure. This is correct.
  - **P3.** A reply arrives after the shared deadline. Result: it is charged to neither the
    shared nor the local character count (F5).
  - **P4.** Shared `milliseconds` swept from 1 to 200 ms on a fresh Book Survey. Result: at
    62, 66, 70, 74, 78, 82 and 86 ms the Book Survey production concluded `accepted`, but
    the request returned `kind: 'resolution'` with reason `shared-stop` (F1).

### Actionable findings

**F1. A completed request can be replaced by a shared-stop resolution (correctness,
medium).** At `src/lib/application/session.ts:143`, after `state.execute` returns,
`if (!work.budget?.snapshot().stopped) work.budget?.check();` throws `SharedStop` if the
deadline has passed. The catch then discards the computed result and returns
`{ kind: 'resolution', reason: 'shared-stop' }` with the request attributed `failed`. P4
reproduces this. The Book Survey execution was accepted and its coverage is standing and
reusable. Yet the caller gets no answer, no `reporting` (attempt, organizing
registrations), and an outcome shaped like "a shared stop outside a dialog without an
execution."

This conflicts with "Classify by what actually stopped work": nothing stopped this work.
It also makes the request-level outcome disagree with the execution outcome. The window
is the interval between the final cooperative check and request completion, so it is rare
at the 1,200 s default. It does not depend on the ceiling's size, though. An ordinary
repeat recovers by reuse, but under a new allowance.

Suggested correction: do not convert a returned result into a stop. If overrun after
completion matters, record it in the attribution (`budget` already carries spending)
rather than replacing the outcome. Add a deterministic test, for example with an injected
clock or a check hook, rather than a timing sweep.

**F2. A nested request stopped before dispatch has no terminal record (attribution, low to
medium).** `nested.ts:68` records `started` for the nested-evaluation scope. Several paths
throw `SharedStop` before `finish()` runs:

- `budget.check()` and `budget.exhaust(...)` at `nested.ts:100–103`;
- `budget.check()` at the top of `run` and after agent selection;
- `budget.wait(select, …)` at `evaluation.ts:96`. This one runs after `ledger.invoke` has
  already registered a new inquiry under the caller.

In each case the scope has no outcome. The caller's dialog then abandons with
`shared-stop` and the request finishes `failed` with completeness `complete`, as P1 shows.
The stopping decision requires that "a refusal or stop before a run belongs in request
reporting without a fictitious execution." The attribution decision requires recording
"outcomes … reuse and stops" for nested work.

The request-level `budget.stopped` says *that* the ceiling was hit. It does not say that
this nested request was the one stopped before execution, or whether its registration
happened. The architecture account ("Work marked `finished` or `unavailable` records a
prepared report") also leaves this case undescribed.

Suggested correction: record a terminal disposition on the nested scope when a shared stop
(or a terminal cause) propagates through `nestedEvaluation`. That disposition should carry
the spending snapshot and say whether registration occurred. Alternatively, mark the report
incomplete for an unterminated nested scope.

**F3. The individual tool guard behaves differently by route (behavior and guidelines,
low).** At `dialog.ts:312`, `guarded = !!budget || …` makes startup acquisitions count
against the *local* tool guard whenever a shared budget exists. Previously they counted
only for focused investigations and the two organizers. Take a fresh Architectural Survey
revisiting an inquiry: its startup `designations` acquisition, and possibly an `inventory`
acquisition, now count against its individual guard when it runs nested, but not when it
runs directly.

Individual stops are reusable across routes; the plan's "Reuse across direct and nested
requests" case requires this. So a `limit-stop` reached under the stricter nested count
would be reused by a later ordinary direct request. The decision says to keep individual
guards "only for a stated operational purpose" and that direct execution "has no such
requirement". This change of the individual guard is undocumented.

Suggested correction: charge startup to the shared budget only, and keep the local guard's
semantics independent of whether a shared budget exists. If the change is intended, state
its purpose and document it.

**F4. Admission depends on classifications that are not derived from the executable routes
(engineering guidelines, low).**

- `admission.ts:24` copies the public follow-up eligibility filter. That filter already
  appears in `operations.ts:77` (`followUpInstructions`) and, in a different form, in
  `executor.ts:186–193`. The guideline says to share classifications that must change
  together. If follow-up eligibility widens, admission could under-cover a request that
  can reach a repertoire.
- `possiblePrerequisites` is a declaration with no runtime prerequisite route. No product
  operation declares it, and the "possible prerequisite that can nest" case is satisfied
  only by construction in the test.

The practical consequence is bounded. `run` throws "Evaluation repertoire requires a shared
ceiling" (`evaluation.ts:69`), so a missed case fails as a defect instead of running
unbudgeted. That is a reasonable backstop. Even so, the decision warned that "a separate
list … could fall out of step" with the actual capabilities.

Suggested correction: derive follow-up eligibility from one shared predicate. Either tie
`possiblePrerequisites` to the code that would execute such a prerequisite when one
exists, or record it as an assumption to revisit in milestone 2. Deferring this is
acceptable if it is recorded.

**F5. Stop classification and accounting are inconsistent at boundaries (nit).**

- When one event crosses both the local and the shared limit, the outcome depends on the
  event. At dispatch, the local guard wins: calls at `dialog.ts:678` before `702`, and
  characters at `276` before `278`. The result is a reusable `limit-stop`. For a received
  reply (`278`) and for time (`240`), the shared limit wins. The result is a non-reusable
  `shared-stop`.
- A reply received after a deadline passes is charged to no character count. `wait()`
  calls `alive()` before `volume(reply, true)`, as P3 shows. This was already true of the
  local count; it is new for shared spending.

The effects are small: reuse eligibility only when two limits coincide, and slightly
understated character spending. Either state the precedence in the architecture account
or make it uniform.

**F6. Terminology in the coordination account is overloaded and incomplete (documentation,
nit).**

- `contributions.md` uses "admission" for the top-level budget decision ("at admission")
  and also for the nested pre-dispatch checks: "A refusal before admission creates
  neither" (line 206) and "The lookup before admission" (line 215).
- The lifecycle mapping does not say which representations carry the **Request
  Evaluation Outcome** (the `ApplicationResult` together with the `WorkReport` and its
  `budget`). It also does not say which carry the **Inquiry Execution Outcome**
  (`Production.outcome`, `AttemptReport.termination` and `ContributionAttemptResult`).
  Milestone 1 asks for that mapping for "outcomes and usage".

Suggested correction: use a distinct word for the nested pre-dispatch checks and add the
two outcome mappings. F2's case also belongs in the account.

**F7. Catalog capture accepts repertoire entries that can never execute (nit).**
`catalog.ts:51` validates targets against bindings but not Domain. A caller with a fixed
Architecture Domain can list a fixed-Book target. The agent sees that target in
`evaluationRepertoire`, and every request for it is declined with `domain`. The tests use
this to exercise the Domain refusal: `leaf: ['functionality', 'book-survey']`. Only
controlled catalogs supply repertoires today, so nothing is affected yet. Still,
advertised and executable work diverge. Consider rejecting such entries when both Domains
are fixed, and exercise the runtime refusal with a subject-dependent caller or target.

### Non-defect observations

These were checked and found consistent with the governing material:

- **Order of checks.** Repertoire, then non-publishing resolution
  (`ledger.resolveInquiry`), then resolved Domain, then active chain (compared by inquiry
  identity, so fresh invocations are covered), then the Page Situation prerequisite, then
  reuse, then the remaining-budget and mandatory-input checks, and only then registration
  in `run`. The tests confirm that unauthorized reuse is refused, that a subject-dependent
  Domain resolves both ways, and that a mandatory-input decline leaves no registration.
- **Active chain.** A fresh active ancestor with an older compatible outcome refuses both
  ordinary and fresh reentry, reports the path, and still permits a retained inventory
  read. Completed siblings can be reused.
- **Nested reports.** They carry only fixed vocabulary, opaque identities and booleans.
  Producer `inability` and `statement` text, diagnostics, answer lists and counts are
  excluded. A reuse report equals the original report except for `disposition`, and
  identifies the original production. The complete producer report stays in attribution.
- **Deliveries.**
  - Evaluation responses are marked `consumed` only on dispatch. `partial-items` requires
    a dispatched report and filters by Domain.
  - A stop discards undispatched acquisitions and reports while keeping accepted
    publications.
  - Notices are computed before dispatch and rolled back with the delivery checkpoint.
  - Only the inventory reader gains a cause through the answer scope, including with an
    initially empty listing.
- **Stops and reuse.** `shared-stop` is not reusable, while individual stops, completed
  failures and contract shortfalls remain reusable. Communication failure is an optional,
  transient miss. Direct and nested reuse share history as the plan requires. Both
  organizers' ordinary retries without a child behave as specified.
- **Time and terminal causes.**
  - The individual elapsed guard pauses during nested work. Shared time counts the outer
    interval once. The timer takes the earlier of the local and shared deadlines.
  - Interrupt, invalidation and defects propagate through every level with the first
    cause preserved.
  - Finalizer failures at depth reach the shutdown assessment (P2).
- **Registration attribution.** A nested registration is attributed to the caller and
  makes the caller a continuing production. This matches explicit organizer registration.
  Reusing a registration adds no event.
- **Default application.** It supplies no evaluation repertoire, so Book Survey and Page
  Situation are not yet covered by a shared ceiling at this target. This is consistent with
  "follows the capability" and with the handoff. Milestone 2 must supply the repertoires
  together with the organizer and authorship change.

### Engineering-guideline assessment

- **Structure.** `nested.ts` isolates authorization and the bounded report, and
  `request-budget.ts` isolates the shared ceiling. Both are appropriate boundaries.
  Folding the nested path into the existing evaluator as `run(…, parent)` reuses the
  evaluator and publication mechanism, as the decision requires.
- **Size of `dialog.ts`.** It grows further, but the additions fit its responsibility.
- **Tests.** They use real Session serialization, ledger acceptance and acquisition with
  controlled participants, and choose cases that distinguish plausible defects. Some
  depend on real time (60 ms sleeps, a 1,500 ms deadline) through inequalities or abort
  events. They passed reliably here.
- **Departures.** F3 and F4 are the material guideline concerns.

### Unverified areas and residual limits

- Hosted inference and hosted schemas. `evaluate` and `partial-items` are not advertised
  to hosted agents at this target, by design.
- Stub targets.
- Paths longer than 64 entries (truncation and `restricted`).
- An Architecture caller with Book ancestors; this would exercise the `restricted` path
  filter.
- A Book caller requesting a Book target, and Page Situation as a nested target (the
  `prerequisite` decline).
- Shared deadlines during long synchronous evidence work outside a dialog (cooperative
  only, as documented).
- Live cost, usefulness and the provisional numerical defaults.

### Recommendation

The coordination mechanism is substantially sound. Authorization order, bounded
reporting, delivery accounting, stop classification and terminal propagation match the
decisions, and the evidence supports them. F1 is a correctness defect in the request
outcome. F2 and F3 affect attribution and individual-guard semantics across routes.
Correct F1–F3, and address F4 or record it for milestone 2. Then run a focused
further-review round on those corrections before proceeding to the organizer and
authorship transition. F5–F7 can be handled in that round or recorded. This review does
not close the task or authorize merging. The pause before enabling agent calls remains in
force.
