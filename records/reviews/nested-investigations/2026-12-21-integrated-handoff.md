Record type: handoff
Prepared: 2026-12-21
Task: [Independent architectural authorship and nested investigations](../../tasks/2026-12-21-nested-investigations.md)
Review gate: Final integrated review
Review target: `4bc0a8dfdea5e0738c0298b318fbba6585512d14`
Baseline or diff range: `43bd90d15589c98b8deef577b2f71d79f33e3658..4bc0a8dfdea5e0738c0298b318fbba6585512d14`
Branch: `codex/nested-investigations`
Worktree: `../app-worktrees/nested-investigations`
Pull request: [#22](https://github.com/ronen/postcode/pull/22)

# Independent architectural authorship and nested investigations

## Review assignment and boundaries

Independently review the complete change against the [plan](../../../docs/plans/nested-investigations.md)
and the [recorded follow-ups](../../tasks/2026-12-21-nested-investigations.md#follow-ups).
Use this revised assignment. The copy at the review target predates
the human decision to proceed. Recommend whether the implementation
and evidence are sufficient to close this task or identify corrections
and missing checks. This is the [integrated review](../../../dev/task-protocol.md#independent-review).
The [coordination](2026-12-21-coordination-disposition.md) and
[organizer](2026-12-21-organizers-disposition.md) reviews describe prior
work. Verify the combined behavior yourself, including interactions
across those boundaries. Leave the task active.

## Governing context

Read the [specification](../../../docs/app-specification.md),
[concepts](../../../docs/core-concepts.md), [constraints](../../../docs/architectural-constraints.md)
and the accepted decisions on [lifecycle](../../../docs/decisions/investigation-lifecycle-and-outcomes.md),
[authorship](../../../docs/decisions/independent-architectural-authorship.md),
[Entity introduction](../../../docs/decisions/entity-introduction-authority.md),
[evaluation and acquisition](../../../docs/decisions/nested-evaluation-and-acquisition.md),
[shared stopping](../../../docs/decisions/shared-request-budgets-and-stopping.md),
[publication dependencies](../../../docs/decisions/publication-dependencies.md),
[organizing authority](../../../docs/decisions/book-organizing-authority.md)
and [focused judgments](../../../docs/decisions/focused-book-organization.md).

## Result under review

The Session serializes the request and optional child work. Book Survey
and Page Situation may select established subjects for Architectural Survey.
The investigator has its own production and conversation. A report can be
consumed without acquiring a finding. Inspect the [mapping and spending rules](../../../docs/architecture/contributions.md#request-coordination)
and [Book behavior](../../../docs/architecture/book-organization.md).
Check the distinction between a retained attempt and selection of a current
answer, including no-dialog failures and refusal before dispatch.

The human reserved Entity introduction for Architecture producers,
preserving mechanical identification and Book annotations. The human
also selected gpt-6-sol when gpt-5.6-sol became hidden on the plan route.
The adapter, diagnostics and guidance reflect this. There is no automatic
model or billing fallback. The API-key route already selected gpt-6-sol.

## Verification already performed

I ran `npm run check` and `npm test -- --test-concurrency=2` on the
integrated code. All 749 tests passed. I checked the compatibility of
the configured route, the Cockatiel input manifest before and after,
attempt and provider counts, shared request totals, exact selections,
archive rendering and a separate runtime probe of abort timing.
The hosted trials used 137 of 180 requests including compatibility
and the stopped attempt. A direct Node Characterization stopped on
elapsed time after one response across a large unexplained clock gap.
A separate retry on the scripted starting arrangement succeeded. The
combined account sequence after that specific live Focus revision
remains unverified. No shared budget stopped a live organizer.

The [hosted assessment](../../validation/nested-investigations/README.md)
covers the application, internal evaluation controls, validation clients
and earlier comparisons. Read the [method](../../validation/nested-investigations/method.md)
and [trace](../../validation/nested-investigations/trace.json) alongside it.
Treat the results as observations on one project. The chosen model,
different requested work, scripted error, directed recovery and prior
exposure limit the inference. Live runs cannot establish general reader
success, worst-case cost or eventual maintenance savings.

## Decision and open concerns

The human [chose to proceed](../../validation/nested-investigations/README.md#review-decision)
with the adopted rules unchanged. Independent authorship protected the
architectural accounts from the Book-only change and allowed the organizer
to flag a disputed claim. Spending increased substantially, but the model
and requested work differed and no request exhausted its shared budget.
Whether the benefits justify ongoing operational cost remains open.

Check the evidence for two concerns when reviewing the assessment.

* **Duplicated source exploration.** In the application sequence each
  investigator read every file its organizer read. Consider where using
  qualified findings could reduce repeated exploration while preserving
  independent authorship and the evidence each producer needs.
* **Potentially low-value warnings.** Legitimate Architecture dependencies
  carried five changes to each retry reader during the bulkhead investigation.
  The [controls](../../validation/nested-investigations/controls.md) separate
  this effect from registration. When planning how to reassess a flagged
  judgment, consider whether such warnings warrant rechecking the particular
  claim and how much that work costs.

## Review focus and reproduction

1. Follow [controlled cases](../../../docs/plans/nested-investigations.md#controlled)
   through admission, captured bindings, active-chain checks before reuse,
   ordered batches, role-filtered acquisitions, notice cutoffs, terminal
   retention and attribution. Try cancellation or invalidation with the
   caller suspended and an ordinary retry after a shared stop. Check
   reusable individual stops and shared stops without a child.
2. Check authority across simultaneous producers, local references,
   mixed submissions and displacement. Try to inject an architectural
   assertion through a Book-created identity. Confirm permitted references,
   mechanical identification, Book annotations and focused work still
   succeed. Check the hosted schemas and instructions as well as the ledger.
3. Trace [continuity](../../../docs/plans/nested-investigations.md#continuity)
   through the real organizers, including the retained prerequisite,
   exact page answer, limited coverage and requester-tag restriction.
   Check reported use against actual deliveries and publication times.
   Distinguish withheld metadata, active reconsideration, registration
   effects and side effects of later exploration. Assess whether the
   comparison and budget choices follow from the measurements.
4. Run `npm run check` and `npm test -- --test-concurrency=2` from a
   prepared checkout with local loopback available for the authentication
   fixtures. Use controlled participants for boundary tests. The hosted
   trials used an explicitly authorized account, transmission and request
   cap. Review the recorded evidence without assuming further authorization
   to run paid trials. Assess scope, complexity, error handling and test
   quality against the [engineering guidelines](../../../dev/engineering-guidelines.md).

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access, use the [findings template](../../../dev/templates/review-findings.md)
and commit only `YYYY-MM-DD-integrated-round-1-<reviewer>-findings.md`
in this directory. Include required metadata and preserve the report
under `## Returned findings`. Use successive round numbers for later
targets. Without write access, return findings to the human. Leave all
implementation, task, validation and governing material unchanged.

## Review gate

The human arranges independent review and decides sufficiency. Pause
for findings and direction. Material corrections warrant another round.
The task and plan remain active pending explicit confirmation. Review
does not authorize merging or changing the adopted policy.
