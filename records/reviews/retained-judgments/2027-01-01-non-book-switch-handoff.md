Record type: handoff
Prepared: 2027-01-01
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Slice 4 non-Book migration
Review target: `3edab042ee69690b8162435049d45653fdd87a51`
Baseline or diff range: `483041aa5cceacbb074606a1908887818a23337a..3edab042ee69690b8162435049d45653fdd87a51`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Review of the non-Book migration

## Review assignment and boundaries

Review the non-Book side of the coordinated switch since the slice 3
disposition. Inspect the implementation and evidence directly, including
the earlier intermediate changes and their corrections. Follow shared
code across the boundary wherever it can affect these workflows.
Recommend whether this part is ready for integrated review. The companion
assignment covers Book organizing workflows and map access.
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

Supported inquiries maintain their own answers and authorized attributes.
An answer can carry several interpretations. Required current support
and fixed selections travel separately. Method providers and organizing
policies have separate attribution. See the
[contribution guide](../../../docs/architecture/contributions.md).

Automatic settlement and production Page Composition remain out of scope.

## Verification already performed

Type checking and all 790 offline tests passed with Node 26.13.0.
See [trial evidence and limitations](../../validation/retained-judgments/supported-contracts.md).
The live authorization is limited to the implementing trials. Do not
make further provider requests as part of review.

## Review focus and reproduction

Run `npm run check` and `npm test`. The authentication tests need local
loopback access. Inspect changes to retired tests against the prior
behavior and identify any lost positive cases. Check the production
catalog, agent instructions, hosted schema and acceptance independently
of scripted test conveniences.

1. Follow Architectural Survey, functionality and the three selection
   Lenses through initial execution, fresh work, repair, reuse and historical
   presentation in `book-execution.test.ts` and `contribution-application.test.ts`.
2. Check conditional state behavior and explicit diagram promises.
   Exercise overlapping interpretations, incomplete delivery, a fixed
   assessment after displacement and a separate required current input.
   Trace eligibility through option identity, hosted handles, startup,
   receipts and refusal before execution in `retained-judgments.test.ts`.
3. Use actual discovery, exports and dependency evaluations. Check
   empty values, shared method work, partial-to-full replacement, failed
   passes and re-adoption after withdrawal. Try to bypass assessment
   or change a binding through an organizing policy or replay.
4. Check retained producer attribution, advisory effects, exact
   selection and status across confirmation. Evaluate whether live
   evidence demonstrates appropriate citation and revision behavior.

Assess the [engineering guidelines](../../../dev/engineering-guidelines.md).
Explain practical consequences and justification for any material departure.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access use the [findings template](../../../dev/templates/review-findings.md),
include the exact reviewed commit and required metadata, preserve the
report under `## Returned findings` and commit only
`YYYY-MM-DD-non-book-switch-round-1-<reviewer>-findings.md` in this directory.
Increment the round for later reviews. Without write access return
the findings to the human.

## Review gate

Pause for human-arranged review. Verify corrections for both migration
assignments before integrated review. Material corrections warrant
further review under the applicable handoff. The human decides whether
the gate is satisfied.
