# Independent architectural authorship and nested investigations

Status: completed
Opened: 2026-12-21
Closed: 2026-12-21

## Task

Please implement the approved plan at docs/plans/nested-investigations.md as per the task protocol

## Follow-ups

### 2026-12-21 — Entity introduction after [organizer review round 1](../reviews/nested-investigations/2026-12-21-organizers-round-1-claude-findings.md)

I agree with your recommendation.  Some notes:
- Reserve Entity introduction for Architecture-domain producers, preserving existing authorized mechanical identification.
- Reject unauthorized Entity introduction atomically, including bundled submissions and mixed-producer pools.
- Preserve Book-domain attributes and entries on established Entities, ordinary Entity references, and all existing Book-object creation permissions.
- Remove Entity introduction from Book producers' guidance and submission schemas. Verify the reported bypass is closed.
- Record this as a narrow governing clarification of independent architectural authorship, with corresponding constraint and decision updates.
This also preserves a useful division of responsibility. An organizer can recognize that several modules deserve investigation together. The architectural investigator decides whether they constitute a distinct architectural mechanism worth identifying as an Entity.

### 2026-12-21 — ChatGPT-plan model for milestone 3

Update the configured ChatGPT-plan model to gpt-6-sol and use it

### 2026-12-21 — Assessment and integrated review after the hosted comparison

re the question:  1. Keep the adopted rules and proceed to integrated review.

The demonstrated benefits justify retaining the design. The increased spending is substantial, but differences in model and scope limit the comparison, and no request exhausted its budget.

Please record two concerns in the assessment and handoff:

- Duplicated source exploration between organizers and their independent investigators, as a potential efficiency improvement within the adopted authorship boundary.
- Potentially low-value warnings propagating through legitimate Architecture dependencies, for consideration during RECONSIDER.

The evidence supports proceeding without revising the governing decisions. Whether the benefits justify the ongoing operational cost remains an open empirical question.

## Outcome

Completed the [plan](../../docs/plans/nested-investigations.md). Book Survey
and Page Situation can request an independent Architectural Survey, acquire
its qualified findings and use them in Book decisions. The caller and child
share one bounded request. Each keeps its own evidence, publication history
and authorship. The host refuses active inquiry cycles and distinguishes
ordinary reuse, fresh work and stops. Accepted answers survive later failure.

The [Entity decision](../../docs/decisions/entity-introduction-authority.md)
reserves introduction for Architecture producers, including authorized
mechanical identification. Book producers can still annotate established
Entities. Authority checks apply atomically across producers. The human
retained the adopted authorship and budget rules after the comparison.

The [assessment](../validation/nested-investigations/README.md#review-decision)
leaves operating value open. Measure repeated source reads before and
after independent investigation, and the usefulness of warnings that
travel through legitimate Architecture dependencies. Before adding an
Architecture destination with open text, consider whether its parameters
could convey a Book author's lead.

## Verification

- The human accepted the [coordination](../reviews/nested-investigations/2026-12-21-coordination-disposition.md),
  [organizer](../reviews/nested-investigations/2026-12-21-organizers-disposition.md)
  and [six-round integrated](../reviews/nested-investigations/2026-12-21-integrated-disposition.md)
  reviews. At `ba91bca4`, type checking, the build and all 765 tests
  passed. Round 6 independently passed the suite and 12 combinations of
  interim publication and termination. The implementation remained
  unchanged through plan completion at `37dc7c82`.
- The [hosted Cockatiel trials](../validation/nested-investigations/README.md)
  at `aff8f07b` used 137 of 180 requests including compatibility. The human
  selected gpt-6-sol at medium reasoning after the earlier model became
  unavailable on the ChatGPT plan. The application sequence used 51 calls
  and 3,109,176 input tokens. Both organizers used independent findings.
  A Book-only change spared the independent accounts and their readers.
  Model and scope differences limit the cost comparison.
- No live request exhausted its shared allowance. A direct Node
  Characterization hit its individual time limit, very likely during
  host sleep. A separate retry succeeded on the scripted starting state.
  Reassessment after that specific live Focus revision remains unverified.
  Later disclosure, acquisition, retry and reporting fixes were checked
  offline. Hosted behavior and cost with those fixes remain unmeasured.
- Checked the review targets, trial totals, changed Markdown links and
  Git diff. The original task and follow-up text are unchanged.
