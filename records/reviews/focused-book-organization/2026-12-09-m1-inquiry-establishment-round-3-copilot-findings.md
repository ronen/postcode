# M1 inquiry establishment — round 3 findings

Record type: findings
Received: 2026-12-09
Reviewer: GitHub Copilot
Handoff: [M1 inquiry establishment](2026-12-09-m1-inquiry-establishment-handoff.md)
Round: 3
Reviewed target: `48e9120f33cbf5d0aa8e39a0ba8de52ffef8f322`, PR #17 against main
Prior findings: [Round 2](2026-12-09-m1-inquiry-establishment-round-2-findings.md)
Prior reviewed target: `36156126700b0449e69a64ddda9d22d4edba9a54`

Round 2 reviewed the corrections to submission-local inquiry and node identities. The subsequent change clarified key scope and transport retries in the architecture documentation.

## Retrieved findings

Retrieved with `gh api --paginate --slurp` from the PR reviews, inline comments and issue conversation endpoints. They returned one overall review, one inline comment and zero conversation comments. Bodies are preserved with line endings normalized to LF. Copilot reported inspecting the PR and gave no test results or M1 gate recommendation.

### Overall review by copilot-pull-request-reviewer[bot]

[GitHub review 6269741664](https://github.com/ronen/postcode/pull/17#pullrequestreview-6269741664)

<!-- ccr-overview-v2 -->

### 🟡 Changes recommended

Submission fingerprinting throws on valid optional fields set to `undefined`, causing replay protection to reject otherwise acceptable contributions.

<details open>
<summary><strong>1 open issue</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Preserve valid submissions with undefined optional fields](https://github.com/ronen/postcode/pull/17#discussion_r4864058020) · New
</details>

<details>
<summary><strong>What changed in this PR</strong></summary>

Implements the M1 foundation for focused book organization: distinct inquiry identities, atomic establishment with first answers, replay receipts, and retained-inquiry inspection. Production book integration remains for later checkpoints.

**Changes:**
- Adds explicit inquiry establishment, local-reference resolution, and first-answer validation.
- Supports retained-inquiry selection, replay protection, and inspection.
- Adds regression coverage and records milestone progress.

| File | Description |
| ---- | ----------- |
| test/​inquiry-establishment.test.ts | Tests establishment, replay, selection, and atomicity. |
| test/​contribution-dialog.test.ts | Aligns execution-contract fixtures. |
| test/​book-execution.test.ts | Aligns book execution contracts. |
| test/​book-application.test.ts | Tests exact inquiry inspection. |
| src/​lib/​typescript/​project.ts | Exposes captured opening records. |
| src/​lib/​subject-resolution.ts | Resolves exact result references. |
| src/​lib/​identity.ts | Updates contribution method versions. |
| src/​lib/​contributions/​submission-identities.ts | Orders local identity dependencies. |
| src/​lib/​contributions/​subjects.ts | Adds result subjects for inspection. |
| src/​lib/​contributions/​outcomes.ts | Shares result-requirement validation. |
| src/​lib/​contributions/​operations.ts | Adds explicit inquiry contract options. |
| src/​lib/​contributions/​modules.ts | Supplies result-contract lookup. |
| src/​lib/​contributions/​model.ts | Defines inquiry submissions and local references. |
| src/​lib/​contributions/​ledger.ts | Implements establishment, selection, and replay receipts. |
| src/​lib/​contributions/​investigations.ts | Parses and validates inquiry requests. |
| src/​lib/​contributions/​inspection.ts | Exposes defining requests and designation history. |
| src/​lib/​contributions/​evaluation.ts | Selects retained inquiries and checks contracts. |
| src/​lib/​contributions/​dialog.ts | Guards execution-contract consistency. |
| src/​lib/​contributions/​book-tools.ts | Reuses shared inquiry parsing. |
| src/​lib/​contributions/​book-organizing.ts | Narrows required ledger capabilities. |
| src/​lib/​application/​session.ts | Retains opening records before analysis. |
| src/​lib/​application/​lenses.ts | Allows result inspection. |
| src/​lib/​application/​executor.ts | Excludes results from selected-content execution. |
| src/​lib/​application/​catalog.ts | Accepts subject-free operations. |
| src/​lib/​application/​book.ts | Supports selected inquiries during page registration. |
| records/​tasks/​2026-12-09-focused-book-organization.md | Records the active implementation task. |
| records/​reviews/​focused-book-organization/​2026-12-09-m1-inquiry-establishment-round-2-findings.md | Records follow-up review results. |
| records/​reviews/​focused-book-organization/​2026-12-09-m1-inquiry-establishment-round-1-findings.md | Records initial review results. |
| records/​reviews/​focused-book-organization/​2026-12-09-m1-inquiry-establishment-handoff.md | Documents M1 review scope and evidence. |
| docs/​plans/​README.md | Links active implementation work. |
| docs/​plans/​focused-book-organization.md | Marks the plan active. |
| docs/​capability-reference.md | Documents inquiry inspection and selection. |
| docs/​architecture/​contributions.md | Describes establishment and replay semantics. |
</details>

<sub>Review effort: Balanced</sub>

### Inline comment by Copilot on `src/lib/contributions/ledger.ts`, line 469

[GitHub comment 4864058020](https://github.com/ronen/postcode/pull/17#discussion_r4864058020)

Adding `submissionKey` rejects otherwise valid contributions containing optional fields set to `undefined`, such as `report: undefined`. The submission decoder accepts this as an omitted report, but `digest` recursively calls `canonical`, which throws `Non-serializable identity input` before acceptance. Fingerprint a representation that supports these optional values, or normalize them consistently before validation and hashing, so replay protection does not change submission validity.
