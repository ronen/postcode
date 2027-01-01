Record type: handoff
Prepared: 2027-01-01
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Slice 4 non-Book migration
Review target: `20ea95d12095c7c7735fa639766e623f7692ccd4`
Baseline or diff range: `483041aa5cceacbb074606a1908887818a23337a..20ea95d12095c7c7735fa639766e623f7692ccd4`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Review of the non-Book migration

## Review assignment and boundaries

Review the non-Book side of the coordinated switch since the slice 3
disposition. Inspect the implementation and evidence directly, including
the earlier intermediate changes and their corrections. Follow shared
code across the boundary wherever it can affect these workflows.
Recommend whether this part is ready for integrated review. Leave
implementation, governing material and task status unchanged.

The target includes corrections from the [supplemental Copilot review](2027-01-01-pr-switch-disposition.md)
and both Book rounds. The [Book disposition](2027-01-01-book-switch-disposition.md)
and this updated handoff postdate the implementation target. Book
organizing workflows and map access had their own review. Check shared
behavior independently on non-Book paths.

## Governing context

Read the [task and follow-ups](../../tasks/2026-12-26-retained-judgments.md),
[plan and exit evidence](../../../docs/plans/retained-judgments.md#delivery),
[maintenance](../../../docs/decisions/retained-attribute-maintenance.md),
[Book maintenance](../../../docs/decisions/book-organization-maintenance.md),
[assessment execution](../../../docs/decisions/assessment-execution.md),
[settlement](../../../docs/decisions/inquiry-settlement.md),
[investigator reference transport](../../../docs/decisions/investigator-reference-transport.md),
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

Type checking and all 798 offline tests passed with Node 26.13.0, with
no skips. Both trial runners passed syntax checks and the review range
passed `git diff --check`. See the [trial evidence and limitations](../../validation/retained-judgments/supported-contracts.md),
including the shared citation repeats on dialog 59 and wire 34. Distinguish
live initial selection and fresh confirmation from scripted selective
repair. Slice 4 used 311 of 320 authorized requests. The authorization
covers implementation trials only. Make no provider requests for review.

## Review focus and reproduction

Run `npm run check` and `npm test`. The authentication tests need local
loopback access. Inspect changes to retired tests against the prior
behavior and identify any lost positive cases. Check the production
catalog, agent instructions, hosted schema and acceptance independently
of scripted test conveniences.

1. Follow Architectural Survey, functionality and the three selection
   Lenses through initial execution, fresh work, repair, reuse and historical
   presentation in `book-execution.test.ts` and `contribution-application.test.ts`.
   Check that nested interpretations retain their own qualifications,
   diagrams and follow-up options through shared wrappers.
2. Check conditional state behavior and explicit diagram promises.
   Exercise overlapping interpretations, incomplete delivery, a fixed
   assessment after displacement and a separate required current input.
   Trace eligibility through option identity, hosted handles, startup,
   receipts and refusal before execution in `retained-judgments.test.ts`.
3. Trace actual discovery, exports and dependency evaluations in
   `contribution-native.test.ts` and `contribution-native-authority.test.ts`.
   Compare completed empty inspections with failed or unexamined work.
   Check task coverage against retained module and organization evaluations,
   including shared work and previously published claims.
4. Try to bypass ordinary maintenance or assessment through delegated
   production, organizing policy or replay. Partial-to-full replacement
   belongs to the mechanical maintainer. After withdrawal, a different
   exports finding must be retained separately until explicit re-adoption
   by that maintainer. Check that assessed empty values follow the same
   revision rules as populated values and that genuinely unassessed
   concerns still publish automatically on first assessment.
5. In `nested-investigations.test.ts` and `contribution-hosted.test.ts`,
   trace architectural reads through paging, handle translation and
   receipts. Check direct `item` reads as guidance, including nested
   partial findings. A whole `contribution` can deliver supporting entries
   alongside guidance-only items. Distinguish support through complete
   current entries or members from fixed examination.
6. Mix valid and ineligible citations on items and declaration grounds
   during initial and fresh work. Check `rejectedCitations` for precise
   targets, local keys and retained handles. Look for lost valid evidence
   during repair and leaked Session identifiers in refusals.
7. Check producer and organizing-policy attribution separately in
   `work-attribution.test.ts`. Trace advisory effects, exact selection
   and status across confirmation. Evaluate what the live evidence
   establishes about citation and revision behavior.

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

The Book migration gate is satisfied. Pause for human-arranged non-Book
review. Verify corrections before integrated review and seek further
review for material changes. The human decides whether this gate is
satisfied.
