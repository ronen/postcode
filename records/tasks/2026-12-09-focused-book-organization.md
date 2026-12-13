# Focused book organization

Status: completed
Opened: 2026-12-09
Closed: 2026-12-13

## Task

Please implement the approved plan at docs/plans/focused-book-organization.md following the task protocol

## Follow-ups

> M1 review is sufficient. Proceed to M2.

Context: M2 round 1 asked which attempt an ordinary request reports when the inquiry has several reusable attempts.

> Report the latest reusable attempt (recommended). A failed fresh revision is visible alongside any earlier standing answer.

> github copilot review is in.  it's clean so after dealing with it you can proceed to M3

> github copilot review is in.  it's clean so after dealing with it you can proceed to M4

Context: M4 round 1 found that a direct focus or characterization could change another inquiry’s answer designations.

> Choose option 1. Restrict direct Organizing Focus and Node Characterization executions to adding, superseding or withdrawing answer designations for their own identified inquiry. Preserve their permitted revisions to other map associations and the broad organizers’ existing supplied-answer capabilities.
>
> Prefer expressing this through a contract capability if that fits the existing design without substantial refactoring. Otherwise, a small local restriction is acceptable; do not expand M4 into a general authority redesign.
>
> Record this as an agreed interim capability restriction, anticipating a more comprehensive revision-authority model in RECONSIDER. Add regressions for cross-inquiry additions, supersessions and withdrawals, including checks on displaced designations, while preserving same-inquiry revisions and broad-organizer answer supply.
>
>
> Add a RECONSIDER handoff item to generalize or replace this restriction when introducing inquiry-level revision authority. The broader policy—own-answer changes plus permitted first-answer supply—is a direction for that work, not a blanket rule to implement in M4.

> Copilot has a clean review; handle it as usual then you can proceed to M5

Context: M5 round 1 identified missing live evidence for standing alternatives and empty-map survey guidance, and a reading route absent from the reader's map.

> Authorize one node-first M5 rerun, capped at 12 additional provider requests. Report the investigator’s actual choice.

> Clarify the placement and reading-route guidance in M5, then run one empty-map survey capped at 16 additional provider requests.

> Choose option 1. Record the rerun’s deliberate withdrawal of State and retention of Calls as valid M5 evidence. Carry the distinct case—excluding an association from the new assessment’s answer membership while deliberately leaving it standing in the map—as an explicit outstanding M6 live-validation requirement.
> Keep the M5 review gate separate; this defers the evidence requirement rather than waiving it. For M6, use a bounded scenario where preserving an alternative is substantively reasonable, report the agent’s actual judgment, and do not rerun repeatedly just to obtain the expected choice. This direction does not authorize additional provider requests beyond the agreed allowances.

> github copilot review is in. it's clean, so handle it as usual then proceed to M6

Context: one M6 live node assessment with two independently useful placements.

> Run is authorized; estimate how many requests are needed and add some headroom -- the allowance is as a backstop for runaway execution, not as a testing/assessment/verification budget

Context: the bounded M6 investigator chose to keep both assignments standing and include both in its answer.

> Leave the evidence requirement open for the final reviewer and reserve my acceptance decision.

Context: resolving the standing-placement evidence requirement after M6 integrated review, separately from the final review gate.

> Accept the limitation and carry the live question into reassessment evaluation, with no further run.

> If you haven't already...   Add the excluded-but-still-standing placement case to `notes/evaluation-watchlist.md`, with a pointer from `notes/focused-book-reassessment-handoff.md` and a link to the relevant validation report.
>
> Record that controlled regression verifies that an answer can omit an assignment while leaving it standing, but the live trials did not demonstrate that deliberate choice. I have accepted this evidence limitation with no further run for this implementation.
>
> Carry it forward as a question for reassessment evaluation, not an unresolved completion requirement or a claim of live verification. Describe what to observe: whether an investigator deliberately excludes a still-standing placement from its answer, and whether its reasoning and retained membership distinguish that choice from withdrawing the placement.
>
> Include these note updates in the implementation’s remaining documentation work. This does not approve the overall final review gate.

> I accept the final review gate, including the clean M6 re-review and Copilot review, and authorize task closure.
> Before closing, confirm that the agreed RECONSIDER handoff and evaluation-watchlist updates are committed. The handoff should reflect completed implementation and link the implementation report and interim answer-authority decision. Preserve the distinction between mechanically verified exclusion of a still-standing placement and the unobserved live choice; that limitation is accepted and carried forward for evaluation, not outstanding implementation work.
> Complete the task and plan lifecycle updates under the task protocol, recording the delivered scope, verification and accepted limitations.

## Outcome

Completed all six milestones of the [focused book organization plan](../../docs/plans/focused-book-organization.md). Explicitly established inquiries retain their identities across fresh executions. Contract-conforming answers can be supplied atomically with new inquiries. Eligible content from an unsuccessful terminal submission can be retained with its qualification and exposure. Declared association dependencies carry displacement concerns through exact answer membership.

Organizing Focus and Node Characterization can independently revisit an organizing judgment. Book Survey and Page Situation can supply focused answers while organizing, with each added or superseded map association covered in the same submission. Page Situation preserves its requester's tag assignments. Direct focused executions can revise answer designations for their own identified inquiry. The page-map Lens keeps referenced tags visible when their last definition is withdrawn, preserves exact earlier captures and exposes concerns on dependent uses.

The human accepted the final integrated gate, including the clean M6 re-review and Copilot review. A controlled regression verifies that an assessment can omit a tag assignment while it remains standing. The live trials did not demonstrate that deliberate choice. The human accepted this evidence limitation with no further implementation run. The reassessment handoff and evaluation watchlist carry forward what to observe in later work. Reconsidering revision authority, maintenance ownership and operational refresh belongs to RECONSIDER. [Interim answer-authority decision](../../docs/decisions/focused-answer-revision-authority.md)

## Verification

- Type checking, the build and the complete regression suite passed. The M6 re-review reproduced 620 passes with zero failures, skips or cancellations. Copilot reported no open issues. [Final review disposition](../reviews/focused-book-organization/2026-12-13-m6-integrated-disposition.md)
- Bounded Cockatiel trials exercised direct focused assessments, survey-supplied answers and page-situation recommendations over a real local investigation. The M6 run used 12 requests and selected both standing assignments. Destination stubs established prospective questions, and the presentation checks exercised rendered captures without browser-layout testing. [Integrated implementation and validation report](../validation/focused-book-organization/m6-integrated.md)
- Before closure, verified the committed watchlist entry and RECONSIDER handoff, including its links to the implementation report, interim authority decision and watchlist anchor. The plan and its index entry were marked completed in `6fff129`.
