Record type: findings
Received: 2026-11-29
Reviewer: GitHub Copilot
Handoff: [M5 integrated assignment](2026-11-29-m5-integrated-handoff.md)
Round: 8
Reviewed target: `9f97e195a4b684b37b01054faf9c1a8190e681ac`
Prior findings: [Round 7 Claude](2026-11-29-m5-integrated-round-7-claude-findings.md); [prior Copilot review](2026-11-29-m5-integrated-round-5-copilot-findings.md)
Prior reviewed target: `b496c552874849dc04d8e868f60df72bff2ee2ab`

## Retrieval

Retrieved every page using `gh api --paginate --slurp` for PR #16's
`pulls/16/reviews`, `pulls/16/comments` and `issues/16/comments` endpoints in
`ronen/postcode`: two reviews, five inline comments and zero conversation comments.
This record preserves the new overall review and its one new inline comment,
followed by all four earlier comments referenced by that review (two listed open
and two listed resolved). The previous overall review remains in round 5 and is
not duplicated here. No component of the new review was omitted. Source bodies
are verbatim; section labels and metadata are repository-authored.

## Retrieved findings

### Overall review 6104476161

Author: copilot-pull-request-reviewer[bot]
Submitted: 2026-11-29T19:43:21Z
State: COMMENTED
Source: https://github.com/ronen/postcode/pull/16#pullrequestreview-6104476161

<!-- ccr-overview-v2 -->

### 🟡 Changes recommended

The reuse verification repeats `fresh: true`, triggering another producing attempt that incurs extra provider calls and fails the ordinary-reuse assertion for successful fresh local trials.

<details open>
<summary><strong>3 open issues</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.png" alt="High severity" width="62" height="18" align="texttop"></picture> [Acquire nested members for whole-designation inputs](https://github.com/ronen/postcode/pull/16#discussion_r4732170488)
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/high-v2-light.png" alt="High severity" width="62" height="18" align="texttop"></picture> [Reject retained or nested recommendations of the origin page](https://github.com/ronen/postcode/pull/16#discussion_r4732170478)
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Clear fresh intent when verifying ordinary request reuse](https://github.com/ronen/postcode/pull/16#discussion_r4732871957) · New
</details>

<details>
<summary><strong>2 resolved since last review</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Reject subjects whose effective domain is unsupported](https://github.com/ronen/postcode/pull/16#discussion_r4732170518)
- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Compare provider call count numerically in the assertion](https://github.com/ronen/postcode/pull/16#discussion_r4732170507)
</details>

<sub>Review effort: Balanced</sub>

### New inline finding 4732871957

Author: Copilot
Review: 6104476161
Created: 2026-11-29T19:43:21Z
Location: `scripts/book-organization/run-organizing-trial.mjs`, original line 74
Original commit: `9f97e195a4b684b37b01054faf9c1a8190e681ac`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732871957

A supported `localRequest` can set `fresh: true`, but this reuse check submits that flag again. The evaluator intentionally starts another producing attempt for every fresh request, so a successful fresh local trial spends additional provider calls and then fails the “ordinary request must reuse” assertion. Clear the fresh intent for the verification repeat so it actually tests ordinary reuse.

### Referenced earlier inline finding 4732170478

Author: Copilot
Review: 6103719777
Created: 2026-11-29T16:19:56Z
Location: `src/lib/application/book-result.ts`, original line 23
Original commit: `59c8be676e7fac503152a73185adfd01120520b6`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732170478

A situation for page B can reuse a retained situation item that recommends B, bypassing the self-destination check because acceptance checks only newly submitted items. Direct or nested designation membership then fulfills the contract and this report recommends B to itself. Validate every page-situation item selected by a situation-result designation against that result inquiry's origin before atomic acceptance, and cover retained and nested reuse in regressions.

### Referenced earlier inline finding 4732170488

Author: Copilot
Review: 6103719777
Created: 2026-11-29T16:19:56Z
Location: `src/lib/application/executor.ts`, original line 115
Original commit: `59c8be676e7fac503152a73185adfd01120520b6`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732170488

A whole-designation input with nested association members passes this validation, but page-situation startup acquires only the outer use's direct items, so it can deliver no answer bodies or intermediate qualifications. Traverse the membership graph for entries without `selection`, acquiring each use and its direct items within the existing bounds. Add a whole-nested-designation regression; the explicit nested-item selection path does not cover this case.

### Referenced earlier inline finding 4732170507

Author: Copilot
Review: 6103719777
Created: 2026-11-29T16:19:57Z
Location: `scripts/book-organization/run-organizing-trial.mjs`, original line 49
Original commit: `59c8be676e7fac503152a73185adfd01120520b6`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732170507

`usageSummary()` returns `calls` as a number (`calls.size`), so `.calls?.length` is always undefined and the fallback makes this assertion pass even after provider calls. For example, a usage count of 7 still passes. Compare the numeric count directly so the live trial actually checks that opening performs no inference.

### Referenced earlier inline finding 4732170518

Author: Copilot
Review: 6103719777
Created: 2026-11-29T16:19:57Z
Location: `src/lib/application/executor.ts`, original line 153
Original commit: `59c8be676e7fac503152a73185adfd01120520b6`
Source: https://github.com/ronen/postcode/pull/16#discussion_r4732170518

For a `domain: 'subjects'` operation with an architectural subject and book-domain context, this guard passes even though the effective domain is architecture. `ledger.invoke()` then throws `InvalidContribution`, so `session.execute()` rejects instead of returning an `unsupported-subject` resolution. Check the subject-derived domain before evaluation as well as fixed architecture domains.
