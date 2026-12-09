Record type: handoff
Prepared: 2026-12-09
Task: [Focused book organization](../../tasks/2026-12-09-focused-book-organization.md)
Review gate: M1 inquiry identity and establishment
Review target: `655b2e916bcc9c8f80d663be8c36621392744295`
Baseline: `d2a092b1abd6353f7a46f199ae3bb0d16f3f65c3`
Branch: `codex/focused-book-organization`
Worktree: `../app-worktrees/focused-book-organization` relative to the primary checkout
Pull request: [#17](https://github.com/ronen/postcode/pull/17)

# M1 inquiry establishment

Inspect the implementation and exercise the boundaries independently. Assess the M1 exit criteria against the [plan and validation matrix](../../../docs/plans/focused-book-organization.md), the [accepted decision](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md), [core concepts](../../../docs/core-concepts.md) and [architectural constraints](../../../docs/architectural-constraints.md). Assess the relevant [engineering guidelines](../../../dev/engineering-guidelines.md), including the practical consequence and authorization of any material departure. Recommend whether the M1 gate is sufficient.

## Implementation and evidence

| Plan case | Implemented behavior and checks to challenge |
| --- | --- |
| Establishment | The investigation declaration controls explicit creation, allowed inputs and first-answer requirements. Local creation keys are scoped to the production. A separate submission key lets a caller recover its exact receipt within the same execution. Test repeated bodies, two identical briefs, fresh execution by retained result, selection with changed operation or result contract, ordinary reuse, and revision of the brief. |
| First-answer boundary | The ledger assembles registrations and resolves local result references alongside the contribution. Publication follows validation of the whole pool and its designated first answers. Probe mixed required and answer-free registrations, invalid or missing first answers, replay after rejection or acceptance, and an interrupted producer. Check ordinary invocation, PageNode registration, organizer registration and bundled creation. Operative book capabilities and universal fulfillment checks are later milestones. |
| Discovery and selection | Check a captured empty discovery followed by registration, domain filtering, the answered operation, and discovery after withdrawal. Inspect query results by exact ID and typed selection, including before module evaluation. Look for accidental delivery of brief text through discovery, duplicate invocations and attribution of performed work to a supplied inquiry. Verify actual acquisition by a fresh independent execution. |

The [mechanism tests](../../../test/inquiry-establishment.test.ts) use a non-book table contract and controlled Organizing Focus and Node Characterization signatures. The [application tests](../../../test/book-application.test.ts) exercise exact result inspection on a newly opened Session. Retaining its captured Session and repository records at opening allows the first inspection to create a qualified projection. The book investigators, their substantive account contracts and hosted authoring instructions are scheduled for M4–M5. M2 addresses designations of existing inquiries and retention after a terminal shortfall.

The implementing agent ran `npm run check`, built the checkout and passed all 351 tests in this command at the review target:

```sh
node --test --test-concurrency=2 _build/test/inquiry-establishment.test.js _build/test/book*.test.js _build/test/contribution*.test.js _build/test/answer-identity.test.js _build/test/investigation-answer-outcomes.test.js _build/test/subject-resolution.test.js _build/test/evidence-access.test.js _build/test/work-attribution.test.js _build/test/application*.test.js _build/test/session-inputs.test.js _build/test/discovery.test.js
```

Earlier runs identified two fixtures that supplied inconsistent execution contracts and a missing Session record during pre-evaluation inspection. Those cases now pass. A subject-resolution run overlapping a Git commit reported Session invalidation and passed in the subsequent stable-checkout run. The full suite and live investigator trials remain part of later plan verification.

## Findings return and gate

A reviewer with repository write access should follow the [findings template](../../../dev/templates/review-findings.md), identify the exact reviewed commit and scope, preserve the report under `## Returned findings`, and commit only `records/reviews/focused-book-organization/YYYY-MM-DD-m1-inquiry-establishment-round-N-findings.md`. A reviewer without write access should return the findings to the human. Leave implementation, task status and governing material to the task owner. The human arranges this independent review and determines when the gate is sufficient for further work.
