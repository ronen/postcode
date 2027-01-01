Record type: handoff
Prepared: 2026-12-27
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Status and renewal before the coordinated switch
Review target: `9488bcd65ce8a4c4777ee9141702b58ea943bf9e`
Baseline or diff range: `eb4d3cea739072123f18e70e41984138fc938c80..9488bcd65ce8a4c4777ee9141702b58ea943bf9e`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Status and renewal before the coordinated switch

## Review assignment and boundaries

Independently inspect the slice 3 changes, their interaction with earlier
maintenance work and the evidence for renewal. Assess the mechanism
and the controlled Book application separately. Report any gap that
could give a caller a false settled status, an incorrect supporting
basis or an unjustified publication. Check for regressions under the
existing supported contracts. Recommend whether the work can proceed
to the coordinated switch.

## Governing context

Use the [plan](../../../docs/plans/retained-judgments.md#delivery),
[worked case](../../../docs/plans/retained-judgments.md#worked-case),
[validation controls](../../../docs/plans/retained-judgments.md#validation),
[governing decisions](../../../docs/plans/retained-judgments.md#contracts),
[application specification](../../../docs/app-specification.md),
[concepts](../../../docs/core-concepts.md) and
[constraints](../../../docs/architectural-constraints.md). Apply the
[human follow-ups](../../tasks/2026-12-26-retained-judgments.md#follow-ups)
on mechanical re-adoption and authority. The [prior disposition](2026-12-27-advisory-and-assessment-disposition.md)
identifies the previous checkpoint.

## Result under review

See the [architecture account](../../../docs/architecture/contributions.md)
and [status, capacity and live evidence](../../validation/retained-judgments/status-and-renewal.md).
Review the implementation and underlying tests directly. The trials use
isolated Sessions and explicit sequencing. The production switch, broader
live assessment, placement notifications and integrated evaluation remain
later work. Automatic prerequisite scheduling is outside this plan.

## Verification already performed

On Node 26.13.0 at `d2a40c0d` type checking and 814 offline
tests passed with loopback available. The live trial reserved 42 of 48
requests across four runs. It reached one successful full chain with
a failed independent attempt and a fresh retry. The status checks and
the scripted family and advice measurements are implementation evidence.
Assess their adequacy independently. The trial was bounded and included
directions about source selection and credit. No further live requests
are part of this review assignment.

## Review focus and reproduction

Use `npm ci`, `npm run check` and `npm test` in a stable checkout with
local listener access. After building, reproduce the focused cases with

```sh
node --test _build/test/retained-judgments.test.js _build/test/maintained-book.test.js _build/test/dependencies.test.js _build/test/contribution-modules.test.js
```

- Trace original and renewed receipts through A, F and N. Challenge
  local versus inherited work, displaced support, temporary ineligibility,
  independent routes, changing uncited inputs and cycles.
- Compare a selected member, whole collection, assessed empty concern,
  registration, catalogue, family and history. Test intervening changes,
  role changes across continuations and effects of the same publication.
- Examine resumption after changed or unavailable evidence. Challenge
  pending delivery, refresh scope, exact successors, stale references,
  replacement attribution, acknowledgment and refusal under budget limits.
- Check that review includes the complete prior value, qualifications,
  current citations and outstanding objections. Try omitting a page,
  changing the prior publication and exhausting the total budget.
- Check that application selections resolve the right credit through
  the selected use. Compare original captures, renewed bases, attempts
  and costs. Look for disclosure across authority or Domain boundaries.
- Verify the withdrawal policy on later partial and full results. Inspect
  attribution, the initial unassessed case and the still-standing partial
  case independently. Look for ways to restore a use without assessment.
- Evaluate the live repairs, duplicate isolation concern, report linkage,
  consumer execution avoided and remaining risks for slice 4. Assess the
  [engineering guidelines](../../../dev/engineering-guidelines.md), including
  complexity and ownership of mutable state. Explain the practical impact
  of material departures and whether rationale and human direction support them.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access, use the [findings template](../../../dev/templates/review-findings.md)
and commit only `YYYY-MM-DD-status-and-renewal-round-1-<reviewer>-findings.md`
in this directory. Place the report under `## Returned findings`.
Increment the round for subsequent targets. Otherwise return findings to
the human. Leave implementation, task and governing documents unchanged.

## Review gate

Pause for the human to arrange review and determine whether slice 3
is sufficient. Material corrections warrant another round. This gate
does not authorize the switch, task closure or merge.
