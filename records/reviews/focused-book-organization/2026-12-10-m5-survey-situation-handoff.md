# M5 survey and page-situation integration

Record type: handoff
Prepared: 2026-12-10
Task: [Focused book organization](../../tasks/2026-12-09-focused-book-organization.md)
Review gate: M5 review before M6 integrated verification
Review target: `20b2e9902efae54afc8cb71a0afd0bab6af64e0c` (implementation and validation evidence)
Baseline: `a340c9858bc72ba9bc80bade17eeb939af75cb92` (accepted M4 disposition)
Branch: `codex/focused-book-organization`
Worktree: `../app-worktrees/focused-book-organization` relative to the primary checkout
Pull request: [ronen/postcode#17](https://github.com/ronen/postcode/pull/17)

## Implementer verification

Type checking, build and all 618 automated tests passed. Across three live
survey sequences, the accepted map additions and supersessions were selected
by focused answers in the same submission. One survey with four existing
questions supplied a broad reading rationale, a narrower tag vocabulary and
four page characterizations. An empty-map survey separately characterized a
placed architectural account. The final page situation recommended a specific
tag while leaving the requester's assignments unchanged.

Two successive direct characterizations selected the same five exact map uses.
The first consolidated two competing supplied answers. The second changed
only its assessment. Across five Sessions the live trials used all 100 allowed
provider requests. The supplementary comparison of the original placements
stopped at the cap before submission. Deliberately leaving a competing
placement standing after excluding it from a fresh judgment remains
unverified in that comparison. Assess this limit explicitly against the M5
matrix. [Validation report and retained evidence](../../validation/focused-book-organization/m5-organizers.md)

## Assignment

Review the broad-organizer coverage rule, the resulting behavior of survey and
page-situation, and the usefulness of the qualified live maps and answers. The
[task](../../tasks/2026-12-09-focused-book-organization.md),
[M5 plan and validation matrix](../../../docs/plans/focused-book-organization.md#validation-requirements),
[focused book decision](../../../docs/decisions/focused-book-organization.md#answers-supplied-during-organizing-work),
[interim answer authority](../../../docs/decisions/focused-answer-revision-authority.md),
[answer acceptance](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md),
[declared dependencies](../../../docs/decisions/declared-association-dependencies.md),
[core concepts](../../../docs/core-concepts.md) and
[constraints](../../../docs/architectural-constraints.md) govern the work.

## Evidence against the M5 matrix

| Plan row | Evidence to check |
| --- | --- |
| Supplied assessments | In `test/book-organizing.test.ts`, “a survey publishes focused vocabulary…” establishes a broad focus, a narrower focus, a placed focus and architectural account, and a separate characterization of each placed node. Check the real producer, shared inventory delivery, distinct inquiries and exact membership. Compare the controlled construction with the independently chosen placements in the live report. |
| Coverage | The same test omits each of nine declarations in turn, substitutes a characterization with the wrong endpoint, and tries to cover a supersession with its old use. Verify that an otherwise authorized withdrawal is rejected in the mixed submission, that earlier accepted judgments survive interruption, and that bare registrations and ordinary book-domain producers retain their existing paths. The terminal survey shortfall test preserves partial content without satisfying the survey gate. |
| Authority and requester | The page-situation fixture attempts addition, supersession and withdrawal on its requester while also supplying a characterization. Compare its standing assignment with the separately recommended tag and exact members. Recheck destination repertoire, survey result authority, AccountNode eligibility and M4’s own-inquiry restriction. |
| Assessed arrangement | Compare successive designations and selected uses in the [M5 validation report](../../validation/focused-book-organization/m5-organizers.md) and [direct M4 trials](../../validation/focused-book-organization/m4-direct-accounts.md). Test whether unchanged members, excluded alternatives, qualifications, and omitted or superseded uses support the claimed judgment. |
| Useful organization | Inspect the fresh surveys' different choices, the requesting page’s exact input and retained assignments, the authorship of supplied answers and the costs of later acquisition. Evaluate each recommendation against the accepted changes and standing uses. Assess readability, grouping and editorial continuity as judgments distinct from contract fulfillment. |

## Reproduction and limits

Run `npm run check`, `npm run build`, and
`node --test --test-concurrency=2 _build/test/*.test.js`. The suite requires
local HTTP callback access for authentication tests. The focused controlled
entry point is `node --test _build/test/book-organizing.test.js`; M4 direct
publication and permission regressions are in `_build/test/book-execution.test.js`.
The validation report links the actual instructions, failed or repaired submissions,
accepted map changes, projected accounts and costs. Review can use these archived
captures without new provider requests.

Assess the applicable [engineering guidelines](../../../dev/engineering-guidelines.md),
especially sharing the membership/subject checks across new and existing map objects.
Inspect atomic rejection and scope using the producing operation. Report any mismatch
between the actual trial outputs, the governing decisions and the report. M6 still
owns the client Lens missing-definition work and final integrated verification.

## Findings return

With repository write access, use the [findings template](../../../dev/templates/review-findings.md)
and commit only the findings record in this directory. Use
`YYYY-MM-DD-m5-survey-situation-round-1-findings.md`, link this handoff and
identify the exact revision reviewed. Otherwise return the complete findings to
the human. Report verification, unverified areas, and whether any corrections
are needed before M6. The human arranges the review and decides the gate.
