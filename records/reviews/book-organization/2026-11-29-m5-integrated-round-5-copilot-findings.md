Record type: findings
Received: 2026-11-29
Reviewer: GitHub Copilot
Handoff: [M5 integrated assignment](2026-11-29-m5-integrated-handoff.md)
Round: 5
Reviewed target: `59c8be676e7fac503152a73185adfd01120520b6`
Prior findings: [Round 4](2026-11-29-m5-integrated-round-4-findings.md)
Prior reviewed target: `da65c6121bedf6ab48c89d89049dfa6d4f6612cd`

## Retrieval

Retrieved with `gh api --paginate --slurp` from PR #16's `pulls/16/reviews`,
`pulls/16/comments` and `issues/16/comments` endpoints in `ronen/postcode`.
All pages were retrieved: one review, four inline comments and zero conversation
comments. All inline comments belong to the review below. No source component
was omitted. Bodies are preserved verbatim, including source HTML and table
formatting; metadata labels below are repository-authored.

## Retrieved findings

### Overall review 6103719777

Author: copilot-pull-request-reviewer[bot]
Submitted: 2026-11-29T16:19:57Z
State: COMMENTED
Source: https://github.com/ronen/postcode/pull/16#pullrequestreview-6103719777

<!-- ccr-overview-v2 -->

### 🟡 Changes recommended

Retained or nested situation items can bypass self-destination validation and recommend a page to itself, while whole nested designations can fail to supply required answer bodies and intermediate qualifications.

<details open>
<summary><strong>4 open issues</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.png" alt="High severity" width="62" height="18" align="texttop"></picture> [Reject retained or nested recommendations of the origin page](https://github.com/ronen/postcode/pull/16#discussion_r4732170478) · New
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.png" alt="High severity" width="62" height="18" align="texttop"></picture> [Acquire nested members for whole-designation inputs](https://github.com/ronen/postcode/pull/16#discussion_r4732170488) · New
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Compare provider call count numerically in the assertion](https://github.com/ronen/postcode/pull/16#discussion_r4732170507) · New
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Reject subjects whose effective domain is unsupported](https://github.com/ronen/postcode/pull/16#discussion_r4732170518) · New
</details>

<details>
<summary><strong>What changed in this PR</strong></summary>

This PR extends PostCode’s contribution mechanism with retained book organization, allowing architectural guides to contain prospective pages before their destination investigations run.

**Changes:**
- Adds direct book surveys, page-situation requests, internal accounts, and immutable book-map access.
- Extends investigation contracts, discovery, qualification, outcome reporting, and audience/domain enforcement.
- Adds regression coverage, live-trial tooling, validation artifacts, and capability documentation. Destination explanations remain stubs; persistence, page composition, and automatic reconsideration remain out of scope.

| File | Description |
| ---- | ----------- |
| test/​evidence-access.test.ts | Tests evidence boundaries and paged orientation. |
| test/​contribution-results.test.ts | Distinguishes registered from performed investigations. |
| test/​contribution-hosted.test.ts | Tests book reference and recommendation translation. |
| test/​contribution-exposure.test.ts | Updates discovery coverage and status expectations. |
| test/​contribution-dialog.test.ts | Supplies audience/domain declarations in evaluator tests. |
| test/​contribution-application.test.ts | Tests refusal of internal public follow-ups. |
| test/​book-presentation.test.ts | Tests qualified, escaped trial rendering. |
| test/​book-application.test.ts | Tests book access, snapshots, and catalog capture. |
| STATUS.md | Summarizes delivered capabilities and limits. |
| src/​lib/​work-attribution.ts | Attributes direct organizing requests. |
| src/​lib/​subject-resolution.ts | Adds book-object subject classification. |
| src/​lib/​investigation/​bounds.ts | Defines organizer-specific resource bounds. |
| src/​lib/​identity.ts | Advances contribution method identifiers. |
| src/​lib/​evidence-access.ts | Adds qualified hierarchical orientation. |
| src/​lib/​contributions/​support-identity.ts | Includes registrations and discovery causes in identity. |
| src/​lib/​contributions/​subjects.ts | Supports exact book-object subjects. |
| src/​lib/​contributions/​stub.ts | Adds an explicitly non-explanatory destination stub. |
| src/​lib/​contributions/​outcomes.ts | Includes interim reported answers in attempt selection. |
| src/​lib/​contributions/​operations.ts | Declares classified operations and account contracts. |
| src/​lib/​contributions/​modules.ts | Captures session catalogs and book content types. |
| src/​lib/​contributions/​investigations.ts | Validates and normalizes declared inquiries. |
| src/​lib/​contributions/​inspection.ts | Supports qualified book-object inspection. |
| src/​lib/​contributions/​evaluation.ts | Handles stubs, organizer bounds, and outcome reuse. |
| src/​lib/​contributions/​discovery.ts | Adds immutable, paged discovery populations. |
| src/​lib/​contributions/​catalog.ts | Extends content contracts with book references and domains. |
| src/​lib/​contributions/​book-tools.ts | Adds inquiry registration and organizer guidance. |
| src/​lib/​contributions/​book-content.ts | Defines descriptions, assignments, and relationship assertions. |
| src/​lib/​contributions/​book-accounts.ts | Defines architectural and organizing account operations. |
| src/​lib/​contributions/​answers.ts | Preserves answer and item domains. |
| src/​lib/​contributions/​answer-support.ts | Captures registration causes and submission-aware status. |
| src/​lib/​application/​session.ts | Integrates book access with session lifecycle checks. |
| src/​lib/​application/​requests.ts | Adds direct organizing request shapes. |
| src/​lib/​application/​reports.ts | Adds prerequisite refusal reporting. |
| src/​lib/​application/​lenses.ts | Adds book-object subject support. |
| src/​lib/​application/​index.ts | Exports book APIs and supporting types. |
| src/​lib/​application/​executor.ts | Dispatches organizers and enforces invocation boundaries. |
| src/​lib/​application/​contracts.ts | Exposes book access and organizing reports. |
| src/​lib/​application/​catalog.ts | Captures destination repertoires and organizer definitions. |
| src/​lib/​application/​book.ts | Implements book inspection, discovery, and immutable maps. |
| src/​lib/​application/​book-result.ts | Reports accepted changes and destination recommendations. |
| scripts/​structured-accounts/​support/​answers.ts | Handles registration causes during answer arrangement. |
| scripts/​structured-accounts/​run-dialog14-trial.mjs | Accepts newer dialog versions and records actual methods. |
| scripts/​book-organization/​run-organizing-trial.mjs | Runs and captures direct organizing trials. |
| scripts/​book-organization/​run-account-trial.mjs | Runs independent internal-account trials. |
| scripts/​book-organization/​representative-repertoire.json | Supplies representative destination declarations. |
| records/​validation/​book-organization/​m5-round-3-corrections.md | Records exact-selection corrections and verification. |
| records/​validation/​book-organization/​m5-review-1/​refined/​breaker-1-1.txt | Preserves the refined qualified breaker rendering. |
| records/​validation/​book-organization/​m5-review-1/​ordering/​assessment.txt | Records remaining rationale redundancy in an earlier trial. |
| records/​validation/​book-organization/​m5-review-1/​Cockatiel-LICENSE | Preserves the trial source license. |
| records/​validation/​book-organization/​m5-integrated/​verification.json | Records integrated checks and presentation limits. |
| records/​validation/​book-organization/​m5-integrated/​initial/​breaker-1-1.txt | Preserves the initial qualified breaker rendering. |
| records/​validation/​book-organization/​m5-integrated/​initial/​assessment.txt | Records the initial availability-reporting failure. |
| records/​validation/​book-organization/​m5-integrated/​final/​breaker-1-1.txt | Preserves the corrected-flow breaker rendering. |
| records/​validation/​book-organization/​m5-integrated/​Cockatiel-LICENSE | Preserves the integrated trial source license. |
| records/​validation/​book-organization/​m4-review-1.md | Records authority corrections and live verification. |
| records/​validation/​book-organization/​m3-round-1-corrections.md | Records lifecycle, knowledge, and follow-up corrections. |
| records/​validation/​book-organization/​m1-m2-round-1-corrections.md | Records foundation boundary corrections. |
| records/​validation/​book-organization/​m1-m2-foundation.md | Documents initial foundation verification and limits. |
| records/​tasks/​2026-11-29-book-organization.md | Records implementation scope and human decisions. |
| records/​reviews/​book-organization/​2026-11-29-m5-integrated-handoff.md | Defines the integrated review scope and evidence. |
| records/​reviews/​book-organization/​2026-11-29-m4-organizing-round-2-findings.md | Records verification of organizing corrections. |
| records/​reviews/​book-organization/​2026-11-29-m4-organizing-handoff.md | Defines the direct-organizing review scope. |
| records/​reviews/​book-organization/​2026-11-29-m4-organizing-disposition.md | Records organizing resolutions and gate acceptance. |
| records/​reviews/​book-organization/​2026-11-29-m3-accounts-round-3-findings.md | Records verification of protected rollback boundaries. |
| records/​reviews/​book-organization/​2026-11-29-m3-accounts-round-2-findings.md | Records account correction review and rollback concerns. |
| records/​reviews/​book-organization/​2026-11-29-m3-accounts-handoff.md | Defines account-execution review boundaries. |
| records/​reviews/​book-organization/​2026-11-29-m3-accounts-disposition.md | Records account resolutions and gate acceptance. |
| records/​reviews/​book-organization/​2026-11-29-m1-m2-foundation-round-3-claude-findings.md | Records foundation authority and notice verification. |
| records/​reviews/​book-organization/​2026-11-29-m1-m2-foundation-handoff.md | Defines foundation review boundaries. |
| records/​reviews/​book-organization/​2026-11-29-m1-m2-foundation-disposition.md | Records foundation resolutions and gate acceptance. |
| docs/​decisions/​README.md | Indexes the organizing-authority decision. |
| docs/​decisions/​book-organizing-authority.md | Defines survey authority and existing-page reuse. |
| docs/​capability-reference.md | Documents book APIs, organizers, and runtime limits. |
| docs/​book-organization-validation.md | Explains trial execution, archival, and rendering. |
| docs/​architecture/​README.md | Adds the book architecture entry point. |
| docs/​architecture/​contributions.md | Documents book targets, domain omissions, and discovery. |
</details>

<sub>Review effort: Balanced</sub>

### F1 — Inline comment 4732170478

Author: Copilot
Created: 2026-11-29T16:19:56Z
Location: `src/lib/application/book-result.ts`, line 23
Commit: `59c8be676e7fac503152a73185adfd01120520b6`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732170478

A situation for page B can reuse a retained situation item that recommends B, bypassing the self-destination check because acceptance checks only newly submitted items. Direct or nested designation membership then fulfills the contract and this report recommends B to itself. Validate every page-situation item selected by a situation-result designation against that result inquiry's origin before atomic acceptance, and cover retained and nested reuse in regressions.

### F2 — Inline comment 4732170488

Author: Copilot
Created: 2026-11-29T16:19:56Z
Location: `src/lib/application/executor.ts`, line 115
Commit: `59c8be676e7fac503152a73185adfd01120520b6`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732170488

A whole-designation input with nested association members passes this validation, but page-situation startup acquires only the outer use's direct items, so it can deliver no answer bodies or intermediate qualifications. Traverse the membership graph for entries without `selection`, acquiring each use and its direct items within the existing bounds. Add a whole-nested-designation regression; the explicit nested-item selection path does not cover this case.

### F3 — Inline comment 4732170507

Author: Copilot
Created: 2026-11-29T16:19:57Z
Location: `scripts/book-organization/run-organizing-trial.mjs`, line 49
Commit: `59c8be676e7fac503152a73185adfd01120520b6`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732170507

`usageSummary()` returns `calls` as a number (`calls.size`), so `.calls?.length` is always undefined and the fallback makes this assertion pass even after provider calls. For example, a usage count of 7 still passes. Compare the numeric count directly so the live trial actually checks that opening performs no inference.

### F4 — Inline comment 4732170518

Author: Copilot
Created: 2026-11-29T16:19:57Z
Location: `src/lib/application/executor.ts`, line 153
Commit: `59c8be676e7fac503152a73185adfd01120520b6`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732170518

For a `domain: 'subjects'` operation with an architectural subject and book-domain context, this guard passes even though the effective domain is architecture. `ledger.invoke()` then throws `InvalidContribution`, so `session.execute()` rejects instead of returning an `unsupported-subject` resolution. Check the subject-derived domain before evaluation as well as fixed architecture domains.
