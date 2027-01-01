Record type: handoff
Prepared: 2026-12-31
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Intermediate review of exact selections and hosted delivery during slice 4
Review target: `1c7763b762e6d20fdb92cb6a35370d50533acdf2`
Baseline or diff range: `10a0740abb09708f3dfe45c348e5a9cebcf30454..1c7763b762e6d20fdb92cb6a35370d50533acdf2`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Exact selections and hosted delivery during slice 4

## Review assignment and boundaries

Examine the identity and delivery of retained judgments across the
ledger, hosted dialog and application. In particular, a large review
can cross a page boundary inside a private reference. A single answer
can now carry overlapping interpretations. An error in either boundary
can make a judgment look examined or supported when the investigator
received different material. The [intermediate review](../../../dev/task-protocol.md#intermediate-review)
is intended to catch these errors before other contracts depend on
the new selection and delivery behavior.

Inspect the implementation and evidence directly. Recommend whether
to continue slice 4. The earlier advisory effects review covered a
different change. Leave implementation, governing documents and task
status unchanged.

## Governing context

Read the [active task](../../tasks/2026-12-26-retained-judgments.md),
[delivery plan](../../../docs/plans/retained-judgments.md#delivery),
[validation cases](../../../docs/plans/retained-judgments.md#validation),
[maintenance and diagram requirements](../../../docs/decisions/retained-attribute-maintenance.md#diagram-requirements),
[evidence and guidance](../../../docs/decisions/evidence-and-guidance.md),
[assessment execution](../../../docs/decisions/assessment-execution.md),
[advisories](../../../docs/decisions/reassessment-advisories.md),
[Book maintenance](../../../docs/decisions/book-organization-maintenance.md),
[application specification](../../../docs/app-specification.md),
[core concepts](../../../docs/core-concepts.md) and
[constraints](../../../docs/architectural-constraints.md).

## Result under review

- Producer statements and inconsistency reports have been retired.
  Inspect the surviving metadata, explicit references, execution
  reports, history, receipts and presentation.
- The hosted adapter translates structured references, including
  assessments, responses to advice and changes since the prior review.
  For a large review the host accounts for the original JSON pages
  while the adapter issues handles as the relevant references arrive.
- A designation can identify interpretations with overlapping members.
  Each can have its own grounds, limitations, options and illustrations.
  The state-behavior Lens permits a grounded statelessness finding.
  An explicit diagram promise requires a drawable model. The host can
  check structure and delivery. The adequacy of the reasoning still
  requires substantive judgment.
- An exact designation subject can select a reading. A Book description
  of one reading requires receipt of its selected material.

The coordinated switch remains in progress. The existing and controlled
catalogues still differ. Migration of authority and startup rules,
current versus fixed follow-up inputs, complete Book workflows, wider
application coverage and final production instructions remain ahead.
Check the behavior above within its actual scope and flag any design
that obstructs the remaining migration.

## Verification already performed

On Node 26.13.0, `npm run check` and `npm test` passed at the target.
All 846 tests passed with no skips or cancellations. `git diff --check`
also passed. The suite includes a hosted dialog using a simulated
transport, a review larger than one page with a late qualification,
an offline application run on a stateless module and refusal of a
Book description after reading only the other interpretation.

These are implementation checks. No slice 4 live requests were sent.
Leave live verification to the implementing agent after the production
instructions and schemas are in place.

## Review focus and reproduction

Run `npm run check` and `npm test` with Node 26.13.0. The authentication
tests use a local listener. Inspect the following paths independently.

1. In [hosted tests](../../../test/contribution-hosted.test.ts) and
   [maintained dialogs](../../../test/retained-judgments.test.ts),
   vary splits inside references, authored text and late qualifications.
   Try interrupted or restarted paging. Check that unseen material
   cannot be used and that a partial review cannot authorize publication.
   Compare the wire request with the actual delivery and accounting.
2. Look up assessments on either side of confirmation. Check exact and
   inclusive reverse discovery, failed attempts at the same publication
   position, restricted results and continuations. Challenge the separation
   between naming a source, examining it and relying on it.
3. Use [answer tests](../../../test/contribution-answers.test.ts),
   [application tests](../../../test/contribution-application.test.ts)
   and [Book tests](../../../test/book-foundation.test.ts) to vary
   nested membership, shared items, option identity and displacements.
   Try a model for only one interpretation. Compare conditional and
   explicit fulfillment, direct and historical selection, the contents
   of a diagram and what a Book author actually received.
4. Check retirement across schema, instructions, acceptance, partial
   retention, indexing, projection identity and scripts. Identify lost
   coverage or permission changes affecting unrelated work.

Assess compliance with the applicable [engineering guidelines](../../../dev/engineering-guidelines.md).
For material departures explain the practical consequences and whether
the rationale and human direction support them.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access, use the [findings template](../../../dev/templates/review-findings.md),
preserve the report under `## Returned findings`, include the exact
reviewed commit and required metadata, and commit only
`YYYY-MM-DD-exact-selections-round-1-<reviewer>-findings.md` in this
directory. Increment the round for subsequent reviews. Without write
access, return the findings to the human.

## Review gate

Pause for human-arranged review and the human's decision on continuing
slice 4. Material corrections warrant further review. The separate
Book and non-Book migration reviews and the integrated review remain
ahead.
