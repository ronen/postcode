Record type: handoff
Prepared: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Review gate: Intermediate M3 account execution and continuing-production review before M4
Review target: `aeabc71f95066337b8d368009898fd6e7d39a4d9`
Baseline: `cd2d0e77dd36bc99f8c72957fd198023db072d79`
Branch: `codex/book-organization`
Worktree: `../app-worktrees/book-organization` relative to the primary checkout
Pull request: [#16](https://github.com/ronen/postcode/pull/16)

# M3 book accounts review

## Review assignment and boundaries

Independently inspect the M3 implementation and its evidence. The
[task protocol](../../../dev/task-protocol.md#intermediate-review) calls for an
intermediate review when complexity makes it useful; continuing production history
and retained side effects change a central execution boundary before M4 builds
production organizers on it. This is a new assignment following human acceptance
of the [M1–M2 foundation gate](2026-11-29-m1-m2-foundation-disposition.md).

Review the baseline-to-target diff, including new files, and the surrounding
mechanisms necessary to judge it. The later handoff commit is assignment material,
not part of the implementation target. Do not treat this handoff, the reported
verification or previous foundation reviews as proof of correctness. Recommend
whether the M3 mechanism is ready for M4, separating demonstrated defects,
unverified areas and the explicitly retained semantic concerns.

Do not modify implementation, governing material, task status or the active task
record. The only authorized repository change for this assignment is the findings
record described below. The human arranges the reviewer and decides whether the
accumulated review satisfies the gate. A clean report does not authorize closure
or merging.

## Governing context

- [Approved plan](../../../docs/plans/book-organization.md), especially
  [M3](../../../docs/plans/book-organization.md#m3), validation and the remaining
  M4–M5 boundaries.
- [Book organizing and account investigations](../../../docs/decisions/book-organizing-investigations.md).
- [Investigation audience, domain and discovery](../../../docs/decisions/investigation-audience-and-domain.md).
- [Book map objects and qualified access](../../../docs/decisions/book-map-and-qualified-access.md).
- [Core concepts](../../../docs/core-concepts.md),
  [architectural constraints](../../../docs/architectural-constraints.md),
  [application specification](../../../docs/app-specification.md), and the
  [adopted foundation](../../../foundation/README.md).
- [Engineering guidelines](../../../dev/engineering-guidelines.md),
  [implementation conventions](../../../docs/implementation-conventions.md),
  [review workflow](../../../dev/review.md), and the active task above.

## Result under review

Architectural Survey and Organizing Rationale are internal executable investigations
with captured declarations, stable unordered subject sets, specialized account
content and required result contracts. They run through the common evaluator and
fresh-dialog path without a survey gate. They are not public application operations
or advertised public follow-up operations.

An organizer can register a declared human-facing inquiry or permitted account,
discover retained questions/objects, acquire qualified content and designate account
answers under explicit permitted output contracts. Registration does not execute
destinations. Existing book contribution primitives are exposed in the hosted
schema, with typed reference translation and literal prose preserved.

An agentic organizer may retain an atomic submission and continue the same dialog.
Acceptance receipts expose retained identities; subsequent submissions need distinct
investigram keys. Running snapshots and terminal productions preserve one actual
exposure history and all accepted submissions. Failure after interim acceptance
retains an incomplete production. Explicit answers returned by interim reports remain
in attempt selection. Final fulfillment, execution outcome and interim retention
remain separate. Ordinary non-organizing execution still submits once.

Status memo invalidation accounts for changing exposure without a new ledger
position. Cancellation/late-reply handling and undispatched-exposure rollback remain
in the common dialog. A fresh execution can inspect retained work; it does not reuse
the earlier conversation or revive a terminal application Session.

The [architecture document](../../../docs/architecture/book-organization.md) describes
the delivered boundary. Production book-survey/page-situation, application gate,
injected executable destination bindings, compact startup tuning and the required
Cockatiel exercise remain M4–M5. The trial organizer is a controlled internal
declaration, not the eventual production organizer.

## Verification already performed

The [M3 validation record](../../validation/book-organization/m3-accounts.md) gives
the exact setup, outcomes, corrections, costs, readable accounts and residual limits.

- `npm run check` passed; `npm test` passed all 536 tests with loopback available.
- The focused book/ledger/exposure/hosted run passed 58 tests. Eleven new execution
  cases cover the lifecycle, authority, required aspects, recovery and revision paths.
- The first live run exposed ambiguous identifier guidance and failed the direct
  rationale submission; guidance/schema/diagnostic corrections were made.
- The final live run completed independent architecture, independent rationale,
  controlled organizer and legacy functionality without submission repair. Both
  independent and organizer-produced accounts fulfilled the structural contracts.
  The organizer retained an interim and a final submission under one production.
- Both live runs together used 45 of an 80-request cap. Final-run provenance was
  `gpt-5.6-sol`, medium reasoning, dialog 19/wire 13 on the configured ChatGPT route.
- `git diff --check` passed. Evidence files were checked for credential patterns
  and machine-specific path prefixes; only normalized selected evidence is retained.

These are implementing-agent observations, not independent verification. Structural
fulfillment does not establish semantic adequacy. In particular, the organizer's
architectural replacement mostly restates an already valid account; its grounds for
displacing the earlier answer are weak. The later rationale replacement does identify
material changes to the map. This semantic concern remains for M4–M5 production
guidance/evaluation and has not been accepted as a narrowed final outcome. Context
cost is also high for the four-module fixture: about 568,000 total provider-reported
tokens across the final run's 19 calls, including repeated context.

## Review focus and reproduction

1. Check atomicity and actual producer identity across registration, interim
   acceptance, subsequent acquisitions, final acceptance, failure and closure.
   Look for stale/missing history, duplicate overwrites, double conclusions or
   side effects with lost attribution. Distinguish captured immutable snapshots
   from current ongoing histories.
2. Check reconsideration and memo invalidation when an accepted producer gains or
   discards exposure without advancing the ledger position. Earlier accounts must
   not acquire fictitious independent histories; final failure must not erase work.
3. Inspect domain/authority boundaries for organizer registration, explicit account
   output contracts, mixed contributions, declaration grounds and account discovery.
   Test unfulfilled aspects, independent execution before a survey, cross-target
   supersession refusal and grounded withdrawal for changed rationale subject sets.
4. Check hosted translation and schema: local receipt keys versus retained IDs,
   book-object/tag/relationship references, opaque prose/parameters, account
   acceptance names versus result-contract IDs, malformed continuation and repair.
   Check that internal account operations do not become unusable public options.
5. Reproduce failure/interruption/limit and late-submission cases. Assess whether
   common Session protections remain intact, without treating internal execution
   recovery as permission to resume a terminal Session.
6. Assess the actual retained account bodies, qualifications, support, omissions
   and revision grounds against the fixture, rather than equating successful tools
   with useful investigation. Judge whether any remaining semantic or cost issue
   blocks M4 or must be addressed during it. Check that documentation preserves
   the controlled-trial and selected-evidence limitations.

From the worktree:

```sh
npm run check
npm run build
node --test _build/test/book-*.test.js _build/test/contribution-*.test.js
npm test
```

Authentication tests need local loopback listeners; other routine tests need no
inference credentials. The validation record documents repeatable live invocation
when necessary and authorized, but a review need not spend additional inference
merely to repeat retained observations. Extend deterministic verification when a
specific concern warrants it. Do not commit review probes or implementation fixes.

## Findings return

Use the [findings template](../../../dev/templates/review-findings.md) and review
name `M3 book accounts`. For round 1, write
`records/reviews/book-organization/2026-11-29-m3-accounts-round-1-findings.md`.
Begin with `Record type: findings`; identify reviewer, date, this handoff, round,
exact target and scope, review method, verification, actionable findings,
non-defect observations, unverified areas and gate recommendation. Preserve the
report under `## Returned findings`.

If repository write access is available, create and commit only that findings
record, modifying nothing else. Otherwise return findings to the human. Later
rounds remain under this handoff, use increasing round numbers, and identify their
exact targets plus the previous findings and target.

## Review gate

The implementing agent pauses before M4 for this human-arranged review. Resolve
mechanism defects before building the production organizers on this lifecycle.
Material corrections should receive an appropriate further round. The human decides
whether the review is sufficient to proceed; the task remains active. M4–M5 and
final integrated review are still required before task completion.
