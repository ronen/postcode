Record type: handoff
Prepared: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Review gate: Intermediate M1–M2 foundation review before M3
Review target: `62ce9202cde6bdd2af25889623d0282225380e3e`
Baseline: `c98f2edd9527155c41832a9390fb29b72b97b5bc`
Branch: `codex/book-organization`
Worktree: `../app-worktrees/book-organization` relative to the primary checkout
Pull request: [#16](https://github.com/ronen/postcode/pull/16)

# M1–M2 book foundation review

## Review assignment and boundaries

Independently inspect the implementation and evidence for M1 classification and
qualified book primitives, and M2 discovery, reconsideration and client map access.
The [plan's intermediate gate](../../../docs/plans/book-organization.md#m2) requires
this foundation to be reviewed before organizing behavior is built on it. The
implementing agent has stopped at that gate; the task is active.

Review the baseline-to-target diff, including the new files, against the governing
contracts. The opening task record is part of the range. The later commit containing
this handoff is assignment material, not part of the implementation target. Treat
the reported tests and this handoff as evidence to examine, not proof of correctness.
Recommend whether this intermediate gate is ready, identify actionable defects and
separate unverified areas from demonstrated failures.

Do not change implementation, governing documents, task status or the active task
record. The only authorized repository change for this assignment is the findings
record described below. A clean report does not authorize closure or merging.

## Governing context

- [Approved plan](../../../docs/plans/book-organization.md), especially M1–M2 and
  acquisition/identity validation; later milestones establish the checkpoint boundary.
- [Book map objects and qualified access](../../../docs/decisions/book-map-and-qualified-access.md).
- [Investigation audience, domain and discovery](../../../docs/decisions/investigation-audience-and-domain.md).
- [Book organizing and account investigations](../../../docs/decisions/book-organizing-investigations.md).
- [Core concepts](../../../docs/core-concepts.md), [architectural constraints](../../../docs/architectural-constraints.md),
  [application specification](../../../docs/app-specification.md), relevant accepted
  decisions indexed from [docs](../../../docs/README.md), and adopted [foundation](../../../foundation/README.md).
- [Engineering guidelines](../../../dev/engineering-guidelines.md),
  [implementation conventions](../../../docs/implementation-conventions.md),
  [review workflow](../../../dev/review.md) and [task protocol](../../../dev/task-protocol.md).

## Result under review

The common ledger captures investigation classification and normalized inquiries,
retains independent item/declaration domains, validates mixed outputs and designation
compatibility, and enforces architecture/book boundaries at acquisition. It adds
stable PageNode/AccountNode identities, organizer-controlled tag creation, qualified
book attributes and immutable fixed-endpoint relationship targets.

Typed discovery captures question, node/tag, endpoint/pair and node-by-tag
populations with continuation. Registration and qualified-use changes feed common
reconsideration, including empty scopes and inherited causes. Exact registration
notices and answer support preserve their distinction from declaration changes.

The direct application exposes `session.book`: mechanical registration/establishment,
current/history object inspection, exact qualified acquisition, discovery and the
immutable `book-map` Lens (`map`/`exactMap`). It returns PageNodes and eligible
tags/relationships without evaluating destination questions or contracting omitted
AccountNode paths. The facade shares Session exclusion and lifecycle checks.

See [implemented architecture](../../../docs/architecture/book-organization.md) and
[capability reference](../../../docs/capability-reference.md#book-foundation).
The Lens is packaged through `session.book.map()`, not the general `execute`
dispatcher. Discovery is paged; association inventories, support and maps are eager.
All retention is Session-local. The general mechanism keeps its legacy architecture
default when no declarations are supplied; application Sessions capture a catalog,
and supported PageNode registration always requires a declaration.

M3–M5 deliberately remain: the four named executable investigations and their
semantic result contracts, hosted book tools/reference translation and guidance,
interim accepted submissions, survey gate, injected executable repertoires, direct
page-situation and account execution, live trials and readable trial maps. Controlled
fixture declarations are not enabled as production organizers and do not establish
investigative usefulness. No page composition or automatic reconsideration is claimed.

## Verification already performed

The [verification record](../../validation/book-organization/m1-m2-foundation.md)
maps mechanisms to tests and records corrections and limitations.

- `npm ci --offline`, `npm run check` and `npm run build` passed.
- `npm test` passed all 517 tests with loopback access outside the sandbox.
- After a final omission-count correction for restricted inconsistency metadata,
  check/build and the 144-test book/contribution/evidence run passed against the
  target implementation.
- `git diff --check` passed.

No live inference was performed. Existing production instruction text and hosted
tool/schema guidance are unchanged; the new internal paths use controlled real
dialog coordination. Focused live evaluation remains mandatory when M3/M4 add
guidance, and the plan's final Cockatiel exercise remains outstanding. The existing
repeatable dialog-14 fixture runner now explicitly accepts dialog-15 and retains
the actual version; its offline regression passed. Earlier trial records are intact.

## Review focus and reproduction

1. Check every retained acquisition path and mixed-output case, including startup,
   exact items/uses, support, metadata, referents, whole owners, displacement/concern
   disclosure, scoped discovery and refusal of book maps as program evidence. Ensure
   omission disclosure never creates exposure or imports book qualification.
2. Examine acceptance atomicity and authority. Check node/query identity, permitted
   cross-inquiry designations, tag creation, fixed endpoints, reversal, qualified
   alternatives and unchanged exact history. Look for partial state after refusal.
3. Check captured-population coverage, continuation and cause timing after empty
   results, opposite-endpoint introduction, withdrawal and unrelated changes. Check
   exact notices, transitive production exposure and current/all-history differences.
4. Check the new application boundary: immutable owned captures, meaningful
   exact/current distinctions, no ledger callbacks, explicit map coverage, domain
   classification and Session lifecycle. Assess eager selection cost without assuming
   a scale guarantee or requiring the deferred persistence/retained-API audit.
5. Verify that existing architecture-only behavior remains intact and that the
   checkpoint documentation does not advertise M3–M5 as implemented.

From the worktree, run:

```sh
npm run check
npm run build
node --test _build/test/book-*.test.js _build/test/contribution-*.test.js _build/test/evidence-access.test.js
npm test
```

Authentication tests need local loopback listeners. Routine checks require no
inference credentials. The small-map and application tests use controlled producers
and declared prospective operations. Inspect their claims and extend verification
as warranted; passing schemas alone do not establish correct semantics.

## Findings return

Use the [findings template](../../../dev/templates/review-findings.md). For the first
round, write
`records/reviews/book-organization/2026-11-29-m1-m2-foundation-round-1-findings.md`.
Begin with `Record type: findings` and retain the review name `M1–M2 book foundation`.
Include reviewer, date, this handoff, round, exact target and scope, verification,
actionable findings, non-defect observations, unverified areas and gate recommendation.
Preserve the report under `## Returned findings`.

If repository write access is available, create and commit only that findings
record, modifying nothing else. Otherwise return findings to the human for transport
back to the active task. Later rounds remain under this handoff with increasing
round numbers and exact reviewed targets; identify the preceding findings and target.

## Review gate

The human arranges the reviewer and transport. Resolve identity, access and exposure
defects before implementing M3. Material corrections should receive an appropriate
further round under this assignment. The human decides whether accumulated review
is sufficient; the implementing agent must not infer that decision from a clean
report. This is an intermediate gate only: M3–M5 and final integrated review are
still required before the task can be completed.
