Record type: findings
Received: 2026-12-18
Reviewer: GitHub Copilot
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Round: 8
Reviewed target: `3e79a2b467cebd25e717bf3abe57e2c8bd9b9548` on [PR #18](https://github.com/ronen/postcode/pull/18) against main
Prior findings: [Round 7](2026-12-18-integrated-round-7-claude-findings.md)
Prior reviewed target: `0ca9c6a10ef0916addfc0cff16bb559c522aec17`

## Retrieved findings

Only the round 7 findings were added since its reviewed target. Copilot
reviewed the PR again after the integrated corrections and startup changes.
It did not specify file coverage, tests performed or whether it followed
the handoff.

Retrieved all pages with `gh api --paginate --slurp` for PR #18 reviews,
inline review comments and issue conversation comments. GitHub returned
two reviews, two annotations and no conversation comments. The earlier
review and its annotation are preserved in [round 2](2026-12-18-integrated-round-2-copilot-findings.md).
Both bodies for this round follow in full without redaction or normalization.

#### [Overall PR review 6414277815](https://github.com/ronen/postcode/pull/18#pullrequestreview-6414277815) by copilot-pull-request-reviewer[bot]

<!-- ccr-overview-v2 -->

### 🟡 Changes recommended

A critical bug omits owner limitations when declarations or items have their own qualifications, leaving lookupName() results and resolveSubjects() snapshots incomplete.

<details open>
<summary><strong>1 open issue</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.png" alt="High severity" width="62" height="18" align="texttop"></picture> [Preserve owner qualifications during subject resolution](https://github.com/ronen/postcode/pull/18#discussion_r4980360222) · New
</details>

<details>
<summary><strong>1 resolved since last review</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Roll back receipt when component acquisition fails](https://github.com/ronen/postcode/pull/18#discussion_r4977930060)
</details>

<sub>Review effort: Balanced</sub>

#### [Inline comment 4980360222](https://github.com/ronen/postcode/pull/18#discussion_r4980360222) by Copilot on `src/lib/contributions/ledger.ts:1181`

When a declaration or identifying item has its own qualification, these fallbacks omit its owner's additional limitations from `lookupName()` and the snapshot forwarded by `resolveSubjects()`. Owner qualifications apply alongside narrower qualifications, as `DeliveredOwner` specifies. Capture both owner qualifications separately, disclose them only where the lookup Domain permits, and add a regression with distinct owner, declaration and item limitations.
