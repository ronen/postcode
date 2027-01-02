Record type: findings
Received: 2027-01-02
Reviewer: GitHub Copilot
Handoff: [PR review before integration](2027-01-02-pr-before-integration-handoff.md) (recorded on receipt)
Round: 1 of this assignment, second Copilot review of PR #23
Reviewed target: `48439e77d6c9b8714ff889b2abb65fb859c7f4d7`
Prior findings: [Earlier PR review](2027-01-01-pr-switch-round-1-copilot-findings.md)
Prior reviewed target: `9a170c34168d5d934cbf45ed5a833b9aafb43e86`

## Retrieved findings

Retrieved with `gh api --paginate --slurp` for all reviews, inline
comments and issue conversation on PR #23. GitHub returned two reviews,
six inline comments and no conversation comments. The second review
and its two new comments follow in API order. The earlier review and
its four comments are preserved in the prior findings linked above,
including [the comment still listed as open](https://github.com/ronen/postcode/pull/23#discussion_r5114198735).
Line endings normalized to LF. No other edits or redactions.
Copilot did not report tests run or a file coverage count for this pass.

### [Overall review 6587236341](https://github.com/ronen/postcode/pull/23#pullrequestreview-6587236341) by copilot-pull-request-reviewer[bot]

<!-- ccr-overview-v2 -->

### 🟡 Changes recommended

Active issues omit grounds and limitations when rendering interpretations and allow nested wrappers to bypass validation of incompatible selections.

<details open>
<summary><strong>3 open issues</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Preserve grounds and limitations when rendering multiple readings](https://github.com/ronen/postcode/pull/23#discussion_r5119944792) · New
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Validate nested readings against enclosing selected material](https://github.com/ronen/postcode/pull/23#discussion_r5119944805) · New
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Preserve hosted conversation identity when adding logging](https://github.com/ronen/postcode/pull/23#discussion_r5114198735)
</details>

<details>
<summary><strong>3 resolved since last review</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.png" alt="High severity" width="62" height="18" align="texttop"></picture> [Publish assessments for all covered tasks](https://github.com/ronen/postcode/pull/23#discussion_r5114198707)
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Add book to ID translation list](https://github.com/ronen/postcode/pull/23#discussion_r5114198813)
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Preserve nested interpretations in rendered answers](https://github.com/ronen/postcode/pull/23#discussion_r5114198775)
</details>

<sub>Review effort: Balanced</sub>

### [Inline comment on `scripts/book-organization/render.mjs:112` 5119944792](https://github.com/ronen/postcode/pull/23#discussion_r5119944792) by Copilot

Answers with multiple interpretations are rendered as one combined item list, dropping each reading’s grounds and limitations and making qualified claims appear unconditional. Render each reading’s selected members, grounds and limitations, including nested readings, through a shared reading-aware renderer. The same omission affects independent account archives through `use()` at `scripts/book-organization/render.mjs:70–74`.

### [Inline comment on `src/lib/contributions/outcomes.ts:122–125` 5119944805](https://github.com/ronen/postcode/pull/23#discussion_r5119944805) by Copilot

A wrapper selecting a state-model plus a nested statelessness interpretation passes the state-behavior contract, although selecting those items directly is rejected. The child is validated without the wrapper’s shared items, while presentation combines them into the same reading. Validate each nested reading with its enclosing selected material, keeping sibling reading groups independent, and add a mixed-wrapper regression.
