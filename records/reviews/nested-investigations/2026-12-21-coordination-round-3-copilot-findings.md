Record type: findings
Received: 2026-12-21
Reviewer: GitHub Copilot
Handoff: [Coordinate one bounded request](2026-12-21-coordination-handoff.md)
Round: 3
Reviewed target: `84c6fa0d08bd48847dad625b060e81ac4c7fe62c`
Prior findings: [Round 2](2026-12-21-coordination-round-2-claude-findings.md)
Prior reviewed target: `f001081b19a12ff3fc60263b683958b0729ef6ec`
External review: [6442422197](https://github.com/ronen/postcode/pull/22#pullrequestreview-6442422197)
Submitted: 2026-12-21T14:47:03Z
State: COMMENTED

# Coordinate one bounded request

## Retrieval method and scope

Copilot reviewed [PR #22](https://github.com/ronen/postcode/pull/22).
Only the second-round findings record changed since the prior target.
Copilot reported no test execution or conclusion on the milestone gate.

Retrieved every page with `gh api --paginate --slurp` from the
`ronen/postcode` endpoints `pulls/22/reviews`, `pulls/22/comments` and
`issues/22/comments`. They returned one review, one inline comment
and no conversation comments. Both bodies follow in full. CRLF line
endings in the overview were normalized to LF for the repository.
No components were filtered or redacted.

## Retrieved findings

### [Review 6442422197](https://github.com/ronen/postcode/pull/22#pullrequestreview-6442422197) by `copilot-pull-request-reviewer[bot]`

<!-- ccr-overview-v2 -->

### 🟡 Changes recommended

Shared-budget exhaustion during repair can discard retainable findings instead of applying the required fallback.

<details open>
<summary><strong>1 open issue</strong></summary>

- <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-dark.svg"><source media="(prefers-color-scheme: light)" srcset="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.svg"><img src="https://github.githubassets.com/static/images/icons/copilot-code-review/medium-v2-light.png" alt="Medium severity" width="62" height="18" align="texttop"></picture> [Preserve retainable findings when the shared budget exhausts during repair](https://github.com/ronen/postcode/pull/22#discussion_r5002936117) · New
</details>

<details>
<summary><strong>What changed in this PR</strong></summary>

Adds request-scoped coordination for nested investigations, preparing Book organizers to acquire independently authored architectural findings. Default organizer permissions remain unchanged.

**Changes:**
- Coordinates nested evaluation, suspension, acquisition, and reuse.
- Adds shared budgets, spending attribution, and terminal handling.
- Documents the staged rollout and adds lifecycle regression tests.

| File | Description |
| ---- | ----------- |
| `test/​nested-investigations.test.ts` | Tests coordination and lifecycle boundaries. |
| `src/​lib/​work-attribution.ts` | Records nested work and spending. |
| `src/​lib/​investigation/​request-budget.ts` | Implements shared resource ceilings. |
| `src/​lib/​investigation/​contracts.ts` | Extends attempt accounting. |
| `src/​lib/​contributions/​outcomes.ts` | Excludes shared stops from reuse. |
| `src/​lib/​contributions/​operations.ts` | Declares evaluation capabilities. |
| `src/​lib/​contributions/​nested.ts` | Coordinates authorized nested evaluations. |
| `src/​lib/​contributions/​model.ts` | Represents shared-stop failures. |
| `src/​lib/​contributions/​ledger.ts` | Supports inquiry resolution and registration attribution. |
| `src/​lib/​contributions/​evaluation.ts` | Supports nested evaluator execution. |
| `src/​lib/​contributions/​dialog.ts` | Integrates suspension, budgets, and partial-content access. |
| `src/​lib/​application/​session.ts` | Establishes budgets and handles exhaustion. |
| `src/​lib/​application/​reports.ts` | Reports shared-stop outcomes. |
| `src/​lib/​application/​executor.ts` | Shares follow-up eligibility checks. |
| `src/​lib/​application/​catalog.ts` | Validates evaluation repertoires. |
| `src/​lib/​application/​admission.ts` | Determines shared-budget applicability. |
| `records/​tasks/​2026-12-21-nested-investigations.md` | Records authorization and progress. |
| `records/​reviews/​nested-investigations/​2026-12-21-coordination-round-2-claude-findings.md` | Records correction-review results. |
| `records/​reviews/​nested-investigations/​2026-12-21-coordination-round-1-claude-findings.md` | Records initial review findings. |
| `records/​reviews/​nested-investigations/​2026-12-21-coordination-handoff.md` | Documents review scope and boundaries. |
| `docs/​plans/​README.md` | Marks the plan active. |
| `docs/​plans/​nested-investigations.md` | Updates plan status. |
| `docs/​architecture/​README.md` | Updates budget applicability documentation. |
| `docs/​architecture/​contributions.md` | Explains coordination semantics and limits. |
</details>

<sub>Review effort: Balanced</sub>

### [Inline comment 5002936117](https://github.com/ronen/postcode/pull/22#discussion_r5002936117) by `Copilot` on `src/lib/contributions/dialog.ts` line 521

If shared-budget exhaustion ends repair after an eligible contract-shortfall submission, this branch discards its retainable findings instead of applying the fallback required by `docs/decisions/inquiry-establishment-and-answer-acceptance.md:79–81`. After checking cancellation and Session validity, use `history.finish` while preserving the nonreusable `shared-stop` failure, including when exhaustion is detected during fallback validation. Add a regression for shared exhaustion during repair.
