Record type: handoff
Prepared: 2027-01-02
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Slice 4 integrated switch, before slice 5 evaluation
Review target: `622dfb9e099bc4f024e779fde0d73fa04e31a76f`
Baseline or diff range: `483041aa5cceacbb074606a1908887818a23337a..622dfb9e099bc4f024e779fde0d73fa04e31a76f`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Integrated review of the coordinated switch

## Review assignment and boundaries

Recommend whether the complete slice 4 switch is ready for slice 5.
Start from the slice 3 disposition and review the entire range. Follow
calls into earlier mechanisms wherever needed to judge the resulting
behavior. Inspect the implementation, retired paths, tests and evidence
directly. Check assumptions shared across workflows, including changes
made after the focused reviews. Leave the implementation, task record,
governing material and prior reviews unchanged.

## Governing context

Read the [task and follow-ups](../../tasks/2026-12-26-retained-judgments.md#follow-ups),
[plan and slice 4 exit evidence](../../../docs/plans/retained-judgments.md#delivery),
[specification](../../../docs/app-specification.md),
[core concepts](../../../docs/core-concepts.md) and
[architectural constraints](../../../docs/architectural-constraints.md).
Apply the decisions on [maintenance](../../../docs/decisions/retained-attribute-maintenance.md),
[advisories](../../../docs/decisions/reassessment-advisories.md),
[evidence and guidance](../../../docs/decisions/evidence-and-guidance.md),
[settlement and renewal](../../../docs/decisions/inquiry-settlement.md),
[assessment execution](../../../docs/decisions/assessment-execution.md),
[Book organization](../../../docs/decisions/book-organization-maintenance.md)
and [investigator references](../../../docs/decisions/investigator-reference-transport.md).

## Result under review

The application switches all supported investigations and mechanical
policies together. A maintaining inquiry accounts for its own answers
and authorized attributes. Other investigators can supply findings,
register advice or commission independent work. Look for ways that
one route might grant authority, exposure, or reuse denied by another.
Compare the [contribution guide](../../../docs/architecture/contributions.md)
and [Book guide](../../../docs/architecture/book-organization.md) with
the production catalog and application behavior.

The [Book](2027-01-01-book-switch-disposition.md) and
[non-Book](2027-01-02-non-book-switch-disposition.md) reviews are complete.
Both supplemental PR passes are included. The [first](2027-01-01-pr-switch-disposition.md)
changed mechanical coverage, paging, handles and presentation. The
[second](2027-01-02-pr-before-integration-disposition.md) changed nested
reading selection, Book archives and the remaining trial wrapper.

## Review focus and reproduction

Run `npm run check` and `npm test` in a Git worktree at the target.
Authentication tests need local loopback access. Use scripted replies
and real application paths to probe the following interactions.

1. **Registration through publication.** Try to mix old permissions
   with maintenance, supply another inquiry's answer, publish interim
   coverage or omit an empty binding. Exercise initial work, reuse and
   fresh assessment through both surveys, an independent focus and a
   characterization. Check what survives interruption or failed repair.
   Start with `book-execution.test.ts` and `maintained-book.test.ts`.
2. **A caller waiting for independent work.** Follow an Architectural
   Survey correction during a Book survey. Compare equivalent renewal,
   changed settled support and support that needs further assessment.
   Check resumption, late advice, review updates, attribution, bounded
   repair and the final publication check. Verify that Book details
   cannot reach Architecture through discovery, diagnostics or status.
   Inspect `nested-investigations.test.ts`, `retained-judgments.test.ts`
   and `work-attribution.test.ts`.
3. **Selection and evidence.** Displace a selection used by a follow-up
   while a separate current input remains required. Compare exact history,
   guidance, complete supporting delivery and citations on both items and
   grounds. Try a missing program record and an ineligible retained item
   in one submission. Check repair limits, partial retention, receipt
   rollback and scoped handles across review pages. Compare hosted and
   direct paths in `contribution-hosted.test.ts`, `evidence-access.test.ts`
   and `contribution-application.test.ts`.
4. **Shared interpretation rules.** Trace `answer-readings.ts` from staged
   acceptance through later fulfillment, structured presentation and Book
   archives. Combine enclosing material with nested readings, reuse one
   child under different selections and keep siblings independent. Check
   both diagram promises, exact grounds, limitations and follow-ups against
   `contribution-answers.test.ts` and `book-presentation.test.ts`.
5. **Shared method work.** Use actual evaluation records. Check per-subject
   coverage, failed passes, assessed empty values, replay and independent
   producer and policy attribution. Only the mechanical maintainer may
   replace a partial exports surface with a covering full one. After
   withdrawal a new finding stays separate until explicit re-adoption,
   which may be mechanical. Check ordinary assessment requirements even
   under delegation. Distinguish the individual export collection from
   the aggregate surface in `contribution-modules.test.ts` and
   `contribution-native.test.ts`.
6. **Book history and coverage.** Trace a node-owned link from both
   endpoints through a changed tag definition, advice, displacement,
   current map and earlier capture. Verify placement notifications only
   in the controlled fixture. Compare removed tests with their positive
   replacements and flag any supported workflow that lost coverage.

Assess the [engineering guidelines](../../../dev/engineering-guidelines.md).
For each material departure explain the practical consequence and
whether the documented rationale and human direction justify it.

## Verification already performed and limits

The implementer ran type checking and all 804 offline tests on Node
26.13.0 with no skips at `207bf262`. Only the supplemental disposition
changed before the target. The changed trial scripts passed syntax
checks and the review range passed `git diff --check`.

Check the [trial record](../../validation/retained-judgments/supported-contracts.md)
against the plan, including versions, failures, repairs, costs and the
distinction between live inference and scripted behavior. The last live
citation checks used dialog 59 and wire 34. Dialog 60 and wire 35 changed
refusal feedback. Subsequent offline checks also cover the shared reading
and archive corrections. Flag any gap in the required live evidence.
The implementer used 311 of 320 requests. **Make no provider requests
for this review.**

Broader cross-cutting controls, substantive Book trials and independent
assessment of guide quality belong to slice 5. Automatic settlement and
production Page Composition remain outside the implementation scope.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access, use the [findings template](../../../dev/templates/review-findings.md),
state the exact reviewed target and range, and include the report under
`## Returned findings`. Commit only
`YYYY-MM-DD-integrated-switch-round-1-<reviewer>-findings.md` in this
directory. Increment the round and link prior findings for rereview.
Without write access return the report to the human. Identify what was
verified, unexamined areas, reproducible findings and the recommendation.

## Review gate

Pause for human-arranged independent review. Verify corrections and
obtain rereview for material changes. The human decides when the
integrated switch gate is satisfied and slice 5 can begin. Task closure
and final review remain separate.
