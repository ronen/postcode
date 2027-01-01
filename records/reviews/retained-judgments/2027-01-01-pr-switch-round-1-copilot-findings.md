Record type: findings
Received: 2027-01-01
Reviewer: GitHub Copilot
Handoff: [Supplemental PR review](2027-01-01-pr-switch-handoff.md) (scope recorded on receipt, no handoff supplied to Copilot)
Round: 1
Reviewed target: `9a170c34168d5d934cbf45ed5a833b9aafb43e86`

## Retrieved findings

Retrieved with `gh api --paginate --slurp` on PR #23 for reviews,
inline review comments and issue conversation. One review, four
inline comments, no conversation comments. All bodies follow in API
order, with CRLF normalized to LF. No filtering or redaction. The
review itself describes limits on file coverage.

### [Overall review 6580569914](https://github.com/ronen/postcode/pull/23#pullrequestreview-6580569914) by copilot-pull-request-reviewer[bot]

<!-- ccr-overview-v2 -->

### 🟡 Changes recommended

Completed analysis findings are omitted, leaving required inputs blocked, with additional unresolved defects in book-handle resolution, nested interpretation rendering, and paged reviews.

<details open>
<summary><strong>4 open issues</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.png" alt="High severity" width="62" height="18" align="texttop"></picture> [Publish assessments for all covered tasks](https://github.com/ronen/postcode/pull/23#discussion_r5114198707) · New
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Preserve hosted conversation identity when adding logging](https://github.com/ronen/postcode/pull/23#discussion_r5114198735) · New
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Preserve nested interpretations in rendered answers](https://github.com/ronen/postcode/pull/23#discussion_r5114198775) · New
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Add book to ID translation list](https://github.com/ronen/postcode/pull/23#discussion_r5114198813) · New
</details>

<details>
<summary><strong>What changed in this PR</strong></summary>

This PR adds Session-scoped maintenance and revision of retained judgments across Book, architectural and mechanical investigations, while preserving earlier selections and attribution.

**Changes:**
- Adds assessments, supporting-input checks, revision authority and history.
- Replaces earlier Book organizing requests with independent global and local surveys.
- Updates hosted delivery, structured answers, tests and validation records.

| File | Description |
| ---- | ----------- |
| test/​work-attribution.test.ts | Enables assessed test contributions. |
| test/​structured-trial.test.ts | Updates revision and shortfall expectations. |
| test/​openai-investigator.test.ts | Supplies assessments in adapter tests. |
| test/​method-revisions.ts | Adds controlled maintenance helpers. |
| test/​maintained-contracts.ts | Defines maintained test operations. |
| test/​investigation-usage.test.ts | Adapts usage fixtures to assessments. |
| test/​investigation-answer-outcomes.test.ts | Checks retained answers after failed revisions. |
| test/​contributions.test.ts | Verifies retired inconsistency reports are rejected. |
| test/​contribution-state.test.ts | Tests conditional state and diagram contracts. |
| test/​contribution-results.test.ts | Tests retirement of producer statements. |
| test/​contribution-native.test.ts | Updates native reference expectations. |
| test/​contribution-exposure.test.ts | Updates status method expectation. |
| test/​contribution-dialog.test.ts | Removes retired report fields. |
| test/​contribution-agent.ts | Adds automatic assessment fixtures. |
| test/​chatgpt-investigator.test.ts | Uses the global survey operation. |
| test/​book-presentation.test.ts | Tests node-owned relationship rendering. |
| test/​book-application.test.ts | Tests survey contracts and revised Book access. |
| test/​attribute-acquisition.test.ts | Tests bounded interpretation recovery. |
| test/​assessment-helpers.ts | Adds assessment construction helpers. |
| test/​application-shutdown.test.ts | Updates shutdown contribution fixtures. |
| test/​application-client.test.ts | Tests multiple interpretations within one answer. |
| src/​lib/​work-attribution.ts | Names new survey request purposes. |
| src/​lib/​investigation/​paged-input.ts | Binds transport page encoders. |
| src/​lib/​investigation/​openai/​review-projection.ts | Projects references across review pages. |
| src/​lib/​investigation/​openai/​adapter.ts | Registers conversation page encoders. |
| src/​lib/​investigation/​contracts.ts | Adds support-reassessment termination. |
| src/​lib/​investigation/​bounds.ts | Shares bounds across both surveys. |
| src/​lib/​identity.ts | Versions maintenance and contribution methods. |
| src/​lib/​exports/​records.ts | Removes obsolete inconsistency documentation. |
| src/​lib/​exports/​content.ts | Retains unused findings in export support. |
| src/​lib/​evaluation-state.ts | Shares evaluation completeness checks. |
| src/​lib/​contributions/​support-identity.ts | Includes maintenance attribution in support identity. |
| src/​lib/​contributions/​submission-identities.ts | Removes shared relationship identity dependencies. |
| src/​lib/​contributions/​subjects.ts | Supports exact interpretation subjects. |
| src/​lib/​contributions/​stub.ts | Adds stub assessments and confirmations. |
| src/​lib/​contributions/​status.ts | Tracks maintained inventory changes. |
| src/​lib/​contributions/​state-model.ts | Adds grounded statelessness and conditional contracts. |
| src/​lib/​contributions/​required-inputs.ts | Blocks unavailable required current support. |
| src/​lib/​contributions/​partial-retention.ts | Removes retired metadata from partial retention. |
| src/​lib/​contributions/​nested.ts | Supports explicit inquiries and blocked nested work. |
| src/​lib/​contributions/​native.ts | Separates findings from assessed publication. |
| src/​lib/​contributions/​native-selection.ts | Filters entity-specific native use lookup. |
| src/​lib/​contributions/​method-authority.ts | Adds scoped method assessment authority. |
| src/​lib/​contributions/​maintenance.ts | Enforces maintainer-owned standing changes. |
| src/​lib/​contributions/​inspection.ts | Adds interpretation-aware inspection. |
| src/​lib/​contributions/​evaluation.ts | Handles required-input refusals. |
| src/​lib/​contributions/​entry-receipts.ts | Checks receipt of selected readings and members. |
| src/​lib/​contributions/​dependency-basis.ts | Captures per-subject dependency assessment bases. |
| src/​lib/​contributions/​book-startup.ts | Supplies scoped Book orientation. |
| src/​lib/​contributions/​book-content.ts | Validates described readings and independent links. |
| src/​lib/​contributions/​book-assessment.ts | Determines placement-advice recipients. |
| src/​lib/​contributions/​attributes.ts | Adds maintainers and node-owned relationships. |
| src/​lib/​contributions/​answers.ts | Exposes assessments, settlement and interpretations. |
| src/​lib/​contributions/​answer-support.ts | Captures maintenance attribution and citations. |
| src/​lib/​contributions/​acquisition.ts | Adds history paging and interpretation selectors. |
| src/​lib/​application/​session.ts | Exposes Book inquiry history. |
| src/​lib/​application/​requests.ts | Introduces global and local survey requests. |
| src/​lib/​application/​reports.ts | Exposes blocked-input details. |
| src/​lib/​application/​lenses.ts | Uses the conditional state-behavior contract. |
| src/​lib/​application/​index.ts | Removes retired public Book types. |
| src/​lib/​application/​executor.ts | Routes surveys and required-input refusals. |
| src/​lib/​application/​content.ts | Reuses completeness checks. |
| src/​lib/​application/​catalog.ts | Requires compatible maintenance contracts. |
| src/​lib/​application/​book.ts | Adds maintenance inspection and independent map links. |
| src/​lib/​application/​book-result.ts | Simplifies organizing reports. |
| src/​lib/​application/​admission.ts | Updates survey budget admission. |
| scripts/​structured-accounts/​run-dialog14-trial.mjs | Migrates controlled trial submissions. |
| scripts/​prototype-contribution-sharing.mjs | Removes retired metadata handling. |
| scripts/​book-organization/​run-organizing-trial.mjs | Runs new survey stages. |
| scripts/​book-organization/​representative-repertoire.json | Declares maintenance requirements. |
| scripts/​book-organization/​render.mjs | Renders revised Book content and relationships. |
| records/​validation/​retained-judgments/​identity-and-standing.md | Records standing controls and limits. |
| records/​tasks/​2026-12-26-retained-judgments.md | Records implementation direction and follow-ups. |
| records/​reviews/​retained-judgments/​2027-01-01-non-book-switch-handoff.md | Defines non-Book migration review scope. |
| records/​reviews/​retained-judgments/​2027-01-01-exact-selections-round-2-claude-findings.md | Records selection correction verification. |
| records/​reviews/​retained-judgments/​2027-01-01-exact-selections-disposition.md | Records selection finding dispositions. |
| records/​reviews/​retained-judgments/​2027-01-01-book-switch-handoff.md | Defines Book migration review scope. |
| records/​reviews/​retained-judgments/​2026-12-31-exact-selections-handoff.md | Defines selection and delivery review scope. |
| records/​reviews/​retained-judgments/​2026-12-31-advisory-effects-round-2-claude-findings.md | Records advisory receipt findings. |
| records/​reviews/​retained-judgments/​2026-12-31-advisory-effects-disposition.md | Records advisory corrections. |
| records/​reviews/​retained-judgments/​2026-12-27-status-and-renewal-handoff.md | Defines status and renewal review scope. |
| records/​reviews/​retained-judgments/​2026-12-27-status-and-renewal-disposition.md | Records renewal corrections and gate outcome. |
| records/​reviews/​retained-judgments/​2026-12-27-advisory-effects-handoff.md | Defines advisory-effects review scope. |
| records/​reviews/​retained-judgments/​2026-12-27-advisory-and-assessment-disposition.md | Records assessment correction outcomes. |
| records/​reviews/​retained-judgments/​2026-12-26-identity-and-standing-round-2-claude-findings.md | Records standing correction verification. |
| records/​reviews/​retained-judgments/​2026-12-26-identity-and-standing-handoff.md | Defines identity and standing review scope. |
| records/​reviews/​retained-judgments/​2026-12-26-identity-and-standing-disposition.md | Records standing corrections and policy decisions. |
| records/​reviews/​retained-judgments/​2026-12-26-advisory-and-assessment-handoff.md | Defines assessment review scope. |
| docs/​plans/​retained-judgments.md | Marks the implementation plan active. |
| docs/​plans/​README.md | Lists the plan as active work. |
| docs/​book-organization-validation.md | Documents revised trial stages and inputs. |
| docs/​architecture/​README.md | Updates supported Book capabilities. |
| docs/​architecture/​investigation.md | Removes retired inconsistency-report documentation. |
| `test/​retained-judgments.test.ts` | This file's changes may not have been reviewed. |
| `test/​nested-investigations.test.ts` | This file's changes may not have been reviewed. |
| `test/​maintained-book.test.ts` | This file's changes may not have been reviewed. |
| `test/​inquiry-establishment.test.ts` | This file's changes may not have been reviewed. |
| `test/​dependencies.test.ts` | This file's changes may not have been reviewed. |
| `test/​contribution-modules.test.ts` | This file's changes may not have been reviewed. |
| `test/​contribution-hosted.test.ts` | This file's changes may not have been reviewed. |
| `test/​contribution-application.test.ts` | This file's changes may not have been reviewed. |
| `test/​contribution-answers.test.ts` | This file's changes may not have been reviewed. |
| `test/​book-organizing.test.ts` | This file's changes may not have been reviewed. |
| `test/​book-foundation.test.ts` | This file's changes may not have been reviewed. |
| `test/​book-execution.test.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​investigation/​openai/​contribution-protocol.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​settlement.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​referents.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​production.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​outcomes.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​operations.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​modules.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​model.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​ledger.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​investigations.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​execution-journal.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​discovery.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​dialog.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​book-tools.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​book-organizing.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​book-accounts.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​assessment.ts` | This file's changes may not have been reviewed. |
| `src/​lib/​contributions/​assessment-evidence.ts` | This file's changes may not have been reviewed. |
| `scripts/​structured-accounts/​support/​answers.ts` | This file's changes may not have been reviewed. |
| `scripts/​retained-judgments/​switch.mjs` | This file's changes may not have been reviewed. |
| `scripts/​retained-judgments/​chain.mjs` | This file's changes may not have been reviewed. |
| `scripts/​book-organization/​run-account-trial.mjs` | This file's changes may not have been reviewed. |
| `records/​validation/​retained-judgments/​supported-contracts.md` | This file's changes may not have been reviewed. |
| `records/​validation/​retained-judgments/​status-and-renewal.md` | This file's changes may not have been reviewed. |
| `records/​validation/​retained-judgments/​advisory-and-assessment.md` | This file's changes may not have been reviewed. |
| `records/​reviews/​retained-judgments/​2026-12-31-exact-selections-round-1-claude-findings.md` | This file's changes may not have been reviewed. |
| `records/​reviews/​retained-judgments/​2026-12-28-advisory-effects-round-1-claude-findings.md` | This file's changes may not have been reviewed. |
| `records/​reviews/​retained-judgments/​2026-12-27-status-and-renewal-round-2-claude-findings.md` | This file's changes may not have been reviewed. |
| `records/​reviews/​retained-judgments/​2026-12-27-status-and-renewal-round-1-claude-findings.md` | This file's changes may not have been reviewed. |
| `records/​reviews/​retained-judgments/​2026-12-27-advisory-and-assessment-round-2-claude-findings.md` | This file's changes may not have been reviewed. |
| `records/​reviews/​retained-judgments/​2026-12-26-identity-and-standing-round-1-claude-findings.md` | This file's changes may not have been reviewed. |
| `records/​reviews/​retained-judgments/​2026-12-26-advisory-and-assessment-round-1-claude-findings.md` | This file's changes may not have been reviewed. |
| `docs/​architecture/​contributions.md` | This file's changes may not have been reviewed. |
| `docs/​architecture/​book-organization.md` | This file's changes may not have been reviewed. |
</details>

<sub>Review effort: Balanced</sub>

### [Comment 5114198707](https://github.com/ronen/postcode/pull/23#discussion_r5114198707) by Copilot on `src/lib/contributions/native.ts` lines 230–232

This skips findings from completed composition and organization passes as well as incidental records, leaving `module-composition`, `module-placement`, `group-properties` and group layout attributes without uses or assessments in application Sessions. Their inventories remain empty and required current inputs stay blocked despite completed analysis. Pass the evaluated subject coverage into this adapter and publish assessments for covered tasks, while leaving genuinely incidental findings unselected.

### [Comment 5114198735](https://github.com/ronen/postcode/pull/23#discussion_r5114198735) by Copilot on `scripts/retained-judgments/switch.mjs` lines 62–68

Returning a new conversation object loses the page-encoder binding installed on `hosted.open()`'s object, so a paged review fails with “Missing prepared review” before dispatch. Preserve the original conversation identity when adding logging, or forward its encoder binding. Apply the same correction in `scripts/book-organization/run-organizing-trial.mjs:42–44` and `scripts/book-organization/run-account-trial.mjs:76–77`.

### [Comment 5114198775](https://github.com/ronen/postcode/pull/23#discussion_r5114198775) by Copilot on `scripts/structured-accounts/support/answers.ts` lines 81–82

A designation wrapping another answer with interpretations is rendered as one combined reading: only the top-level `answer.interpretations` is expanded, while nested members are flattened. For the mutable/stateless wrapper already accepted in `test/contribution-answers.test.ts:425–431`, this combines both findings and drops the nested readings’ grounds, limitations and option associations. Preserve interpretations while traversing the selected use graph so nested readings remain separately qualified in the presentation.

### [Comment 5114198813](https://github.com/ronen/postcode/pull/23#discussion_r5114198813) by Copilot on `src/lib/investigation/openai/contribution-protocol.ts` lines 38

The new `book` object kind is missing from this ID translation list. Requesting `book-object` for the brief's informand returns a raw Session ID in `identity.id`, which fails handle resolution if copied into another tool request. Include `book` so its identity uses the same usable handle supplied for the brief informand.
