Record type: findings
Received: 2026-12-18
Reviewer: GitHub Copilot
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Round: 2
Reviewed target: `d42add5db9c595c6cf5a51768bae58f6daf10b45` on [PR #18](https://github.com/ronen/postcode/pull/18) against main
Prior findings: [Round 1](2026-12-18-integrated-round-1-findings.md)
Prior reviewed target: `4b321f399dab4b01e767f95ee49f8f56552456b1`

## Retrieved findings

The target includes the first round's evidence qualifications and name lookup
comment correction. Copilot reviewed the PR. Its report describes coverage
limits and does not report running tests or following the handoff.

Retrieved all pages with `gh api --paginate --slurp` for PR #18 reviews,
inline review comments and issue conversation comments. GitHub returned one
review, one linked annotation and no conversation comments. Both bodies
follow in full with CRLF line endings normalized to LF. No filtering or redaction.

#### [Overall PR review 6411129050](https://github.com/ronen/postcode/pull/18#pullrequestreview-6411129050) by copilot-pull-request-reviewer[bot]

<!-- ccr-overview-v2 -->

### 🟡 Changes recommended

An invalid component records an association before throwing, leaving direct callers with an undelivered supporting entry and disclosed changes that can alter later dependency status.

<details open>
<summary><strong>1 open issue</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Roll back receipt when component acquisition fails](https://github.com/ronen/postcode/pull/18#discussion_r4977930060) · New
</details>

<details>
<summary><strong>What changed in this PR</strong></summary>

Implements explicit attributes and publication-specific dependency tracking in PostCode’s Session contribution model, preserving qualified history and access restrictions.

**Changes:**
- Adds attribute definitions, qualified entries, and protected mechanical publication.
- Separates discovery from acquisition and records delivery purposes for reconsideration.
- Updates projections, tests, scripts, and implementation evidence.

| File | Description |
| ---- | ----------- |
| test/​work-attribution.test.ts | Checks bounded recovery and delivery purposes. |
| test/​method-revisions.ts | Adds controlled revision grants. |
| test/​contribution-state.test.ts | Migrates state fixtures to attributes. |
| test/​contribution-results.test.ts | Updates result acceptance checks. |
| test/​contribution-native.test.ts | Tests authorized native revisions. |
| test/​contribution-native-identity.test.ts | Checks predefined schema eligibility. |
| test/​contribution-native-authority.test.ts | Migrates authority fixtures. |
| test/​contribution-helpers.ts | Updates shared contribution fixtures. |
| test/​contribution-attributes.test.ts | Tests attributes, atomicity, and authority. |
| test/​contribution-application.test.ts | Checks startup and examination purposes. |
| test/​contribution-answers.test.ts | Updates qualified answer fixtures. |
| test/​contribution-agent.ts | Uses explicit attribute targets. |
| test/​book-organizing.test.ts | Tests fixed selections and entry delivery. |
| test/​answer-acceptance.test.ts | Checks publication boundaries and partial retention. |
| STATUS.md | Records implementation progress. |
| src/​lib/​work-attribution.ts | Records acquisition purposes. |
| src/​lib/​subject-resolution.ts | Captures name lookup populations. |
| src/​lib/​identity.ts | Updates affected method versions. |
| src/​lib/​exports/​records.ts | Clarifies support documentation. |
| src/​lib/​exports/​content.ts | Selects exact method entries and support. |
| src/​lib/​dependencies/​evaluate.ts | Supplies dependency evaluation coverage. |
| src/​lib/​contributions/​support-identity.ts | Normalizes new support and cause shapes. |
| src/​lib/​contributions/​operations.ts | Updates follow-up entry syntax. |
| src/​lib/​contributions/​native.ts | Publishes protected findings and grouped coverage. |
| src/​lib/​contributions/​native-selection.ts | Limits selection to predefined attributes. |
| src/​lib/​contributions/​modules.ts | Integrates schemas and publication authority. |
| src/​lib/​contributions/​method-authority.ts | Validates publication and revision permissions. |
| src/​lib/​contributions/​inspection.ts | Captures attribute definitions. |
| src/​lib/​contributions/​catalog.ts | Extends dependency references; clarifies naming comment. |
| src/​lib/​contributions/​book-tools.ts | Updates investigator entry guidance. |
| src/​lib/​contributions/​book-assessment.ts | Updates coverage diagnostic terminology. |
| src/​lib/​contributions/​book-accounts.ts | Updates account authoring guidance. |
| src/​lib/​contributions/​attributes.ts | Defines schemas and attribute compatibility. |
| src/​lib/​contributions/​association-causes.ts | Derives causes through a cached graph. |
| src/​lib/​contributions/​answers.ts | Separates literal content from producing causes. |
| src/​lib/​contributions/​answer-support.ts | Captures establishments and qualified support. |
| src/​lib/​contributions/​acquisition.ts | Adds frozen, bounded acquisition pages. |
| src/​lib/​application/​book.ts | Versions updated map projections. |
| scripts/​structured-accounts/​support/​answers.ts | Renders entry-based reconsideration. |
| scripts/​structured-accounts/​run-dialog14-trial.mjs | Accepts updated dialog versions. |
| scripts/​measure-contribution-session.mjs | Migrates measurement requests and fixtures. |
| scripts/​book-organization/​render.mjs | Updates cause presentation. |
| records/​validation/​information-model/​establish-and-amend.md | Documents acceptance and authority evidence. |
| records/​validation/​information-model/​discover-and-deliver.md | Documents acquisition and delivery evidence. |
| records/​validation/​information-model/​derive-and-disclose.md | Documents propagation and disclosure evidence. |
| records/​tasks/​2026-12-17-information-model.md | Records scope and human clarifications. |
| records/​reviews/​information-model/​2026-12-18-integrated-round-1-findings.md | Records integrated review results. |
| records/​reviews/​information-model/​2026-12-18-integrated-handoff.md | Defines integrated review scope. |
| records/​reviews/​information-model/​2026-12-18-derive-and-disclose-round-2-findings.md | Records correction verification. |
| records/​reviews/​information-model/​2026-12-18-derive-and-disclose-round-1-findings.md | Records initial derivation findings. |
| records/​reviews/​information-model/​2026-12-18-derive-and-disclose-disposition.md | Records derivation finding resolutions. |
| records/​reviews/​information-model/​2026-12-17-establish-and-amend-round-2-findings.md | Records authority correction verification. |
| records/​reviews/​information-model/​2026-12-17-establish-and-amend-handoff.md | Defines acceptance review scope. |
| records/​reviews/​information-model/​2026-12-17-establish-and-amend-disposition.md | Records acceptance finding resolutions. |
| records/​reviews/​information-model/​2026-12-17-discover-and-deliver-round-2-findings.md | Records delivery correction verification. |
| records/​reviews/​information-model/​2026-12-17-discover-and-deliver-round-1-findings.md | Records initial delivery findings. |
| records/​reviews/​information-model/​2026-12-17-discover-and-deliver-handoff.md | Defines delivery review scope. |
| records/​reviews/​information-model/​2026-12-17-discover-and-deliver-disposition.md | Records delivery finding resolutions. |
| records/​reviews/​information-model/​2026-12-17-derive-and-disclose-handoff.md | Defines dependency review scope. |
| docs/​plans/​README.md | Links active implementation work. |
| docs/​plans/​information-model.md | Marks the plan active. |
| docs/​hosted-investigation.md | Documents delivery roles and dialog limits. |
| docs/​capability-reference.md | Explains attributes and reconsideration behavior. |
| docs/​architecture/​README.md | Summarizes the updated contribution model. |
| docs/​architecture/​investigation.md | Documents receipts and publication boundaries. |
| docs/​architecture/​book-organization.md | Documents Book dependencies and restricted disclosure. |
| `test/​publication-dependencies.test.ts` | This file's changes may not have been reviewed. |
| `test/​contributions.test.ts` | This file's changes may not have been reviewed. |
| `test/​contribution-modules.test.ts` | This file's changes may not have been reviewed. |
| `test/​contribution-hosted.test.ts` | This file's changes may not have been reviewed. |
| `test/​contribution-exposure.test.ts` | This file's changes may not have been reviewed. |
| `test/​contribution-dialog.test.ts` | This file's changes may not have been reviewed. |
| `test/​book-foundation.test.ts` | This file's changes may not have been reviewed. |
| `test/​book-execution.test.ts` | This file's changes may not have been reviewed. |
| `test/​attribute-acquisition.test.ts` | This file's changes may not have been reviewed. |
| `test/​association-dependencies.test.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​investigation/​openai/​contribution-protocol.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​status.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​production.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​model.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​ledger.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​dialog.ts` | This file's changes may not have been reviewed. |
| `records/​validation/​information-model/​hosted-receipts.json` | This file's changes may not have been reviewed. |
| `records/​validation/​information-model/​complete-system.md` | This file's changes may not have been reviewed. |
| `records/​reviews/​information-model/​2026-12-17-establish-and-amend-round-1-findings.md` | This file's changes may not have been reviewed. |
| `docs/​architecture/​contributions.md` | This file's changes may not have been reviewed. |
</details>

<sub>Review effort: Balanced</sub>

#### [Inline comment 4977930060](https://github.com/ronen/postcode/pull/18#discussion_r4977930060) by Copilot on `src/lib/contributions/production.ts:327`

An invalid `component` leaves a receipt behind: `member(..., { component: 'missing' })` records the association before `#item` throws `InvalidAcquisition`. Direct `ProductionHandle` callers therefore retain an undelivered supporting entry and its disclosed changes, which can alter later dependency status. Wrap the combined acquisition in `#atomic` so rejection rolls back both parts; the dialog's outer rollback does not protect direct callers.
