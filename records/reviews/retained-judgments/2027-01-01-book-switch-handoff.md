Record type: handoff
Prepared: 2027-01-01
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Slice 4 Book migration
Review target: `07d1f0ea619a4dda2ca1919ed81010272d8e326f`
Baseline or diff range: `483041aa5cceacbb074606a1908887818a23337a..07d1f0ea619a4dda2ca1919ed81010272d8e326f`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Review of the Book migration

## Review assignment and boundaries

Review the Book side of the coordinated switch since the slice 3
disposition. Inspect the implementation and evidence directly, including
the earlier intermediate changes and their corrections. Follow shared
code across the boundary wherever it can affect these workflows.
Recommend whether this part is ready for integrated review. The companion
assignment covers architectural and structured investigations, follow-ups and mechanical policies.
Leave implementation, governing material and task status unchanged.

## Governing context

Read the [task and follow-ups](../../tasks/2026-12-26-retained-judgments.md),
[plan and exit evidence](../../../docs/plans/retained-judgments.md#delivery),
[maintenance](../../../docs/decisions/retained-attribute-maintenance.md),
[Book maintenance](../../../docs/decisions/book-organization-maintenance.md),
[assessment execution](../../../docs/decisions/assessment-execution.md),
[evidence and guidance](../../../docs/decisions/evidence-and-guidance.md),
[advisories](../../../docs/decisions/reassessment-advisories.md),
[specification](../../../docs/app-specification.md),
[concepts](../../../docs/core-concepts.md) and
[constraints](../../../docs/architectural-constraints.md).

## Result under review

Global and Local Book Survey register independent work and maintain
coverage. A focus owns the standing brief and tag definitions. Each
node's characterization owns its description, label, assignments and
links. The map selects current page material, and inspection exposes
history. Placement notifications remain confined to the fixture.
See the [Book implementation guide](../../../docs/architecture/book-organization.md).

Automatic settlement and production Page Composition remain out of scope.

## Verification already performed

Type checking and all 792 offline tests passed with Node 26.13.0.
The [supplemental review disposition](2027-01-01-pr-switch-disposition.md)
describes the corrections included before this review begins. Recheck
Book identity handles and paged reviews through the trial helper, and
the distinction between assessed and unavailable provider inputs.
The final corrections were checked offline. The earlier live trials
used wire version 31. The Book identity correction uses version 32.
See [trial evidence and limitations](../../validation/retained-judgments/supported-contracts.md).
The live authorization is limited to the implementing trials. Do not
make further provider requests as part of review.

## Review focus and reproduction

Run `npm run check` and `npm test`. The authentication tests need local
loopback access. Inspect changes to retired tests against the prior
behavior and identify any lost positive cases. Check the production
catalog, agent instructions, hosted schema and acceptance independently
of scripted test conveniences.

1. Trace both surveys through `book-organizing.test.ts` and
   `nested-investigations.test.ts`. Start locally without global coverage,
   revisit a previously assessed inquiry and examine an Architectural
   Survey correction while the caller waits. Try interruption after
   independent effects.
2. In `book-execution.test.ts` and `maintained-book.test.ts` check
   registration authority, brief selection, tag ownership, empty values,
   independent reassessment, confirmation and stale support. Try to
   publish someone else's judgment or omit a binding.
3. Follow node-owned links through discovery, entry delivery, advice,
   displacement and map capture. Check incident links on either endpoint,
   exact tag definitions and archive rendering. Review staged placement
   notifications and the recipient's eligibility.
4. Check live cost, guidance, repair, nesting and survey coverage against
   the bounded trial questions. Broader guide quality studies are in slice 5.

Assess the [engineering guidelines](../../../dev/engineering-guidelines.md).
Explain practical consequences and justification for any material departure.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access use the [findings template](../../../dev/templates/review-findings.md),
include the exact reviewed commit and required metadata, preserve the
report under `## Returned findings` and commit only
`YYYY-MM-DD-book-switch-round-1-<reviewer>-findings.md` in this directory.
Increment the round for later reviews. Without write access return
the findings to the human.

## Review gate

Pause for human-arranged review. Verify corrections for both migration
assignments before integrated review. Material corrections warrant
further review under the applicable handoff. The human decides whether
the gate is satisfied.
