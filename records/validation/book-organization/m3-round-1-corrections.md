# M3 round-1 corrections

Date: 2026-11-29
Task: [Book organization](../../tasks/2026-11-29-book-organization.md)
Review: [M3 book accounts, round 1](../../reviews/book-organization/2026-11-29-m3-accounts-round-1-findings.md)
Reviewed implementation: `aeabc71f95066337b8d368009898fd6e7d39a4d9`

All three actionable findings are accepted and corrected. The original findings,
handoff and live evidence remain unchanged. This record describes the correction;
it does not conclude the review gate or the active task.

## Exceptional termination and reuse

The dialog now passes the actual interrupted, invalidated or defect classification
when closing a continuing production. A distinct `terminated` outcome preserves
that classification and accepted submissions or registered identities. It cannot
be selected as a reusable completed investigation outcome. Registration-only
termination explicitly says there was no accepted submission. Genuine investigation
failures and bounds stops retain their existing outcome/reuse behavior.

Six deterministic evaluator cases cover each exceptional termination after both
registration-only work and an accepted interim submission. They check propagated
failure, retained classification, distinction between registration and submission,
unchanged captured history, actual attempt reporting and a new ordinary execution.
The internal retry has a new execution signal; public Session interruption and
invalidation remain terminal. Unexpected defect text is not copied into retained
domain provenance.

## Knowledge at each accepted submission

Each accepted submission records the number of actual deliveries at acceptance.
Status preserves the adopted shared production exposure, including conservative
later exposure, but limits change knowledge to that submission's delivery prefix.
A later notice cannot erase a cause for earlier retained work that has not been
revised. This fixes the reported defect without selecting a different exposure
model or creating fictitious independent producers.

Investigram status, declaring and member-content association status, inherited
causes and captured answer-owner support all use that boundary. Production-level
pending/current status still reflects the producer's latest knowledge. Memoization
distinguishes boundaries and is invalidated on history changes and rollback.

Two regression cases exercise normal final acceptance and abandonment. An early
output and a consumer exist before an input is withdrawn; another interim output
is accepted before a notice at the same ledger position. Both earlier outputs keep
the cause after the notice, while a final output accepted after delivery has that
knowledge. Tests also check notice rollback/redelivery, inherited and member-content
status, answer support and immutable captured status. Existing evolving-exposure
coverage continues to require conservative causes from later acquisitions.

## Public follow-up refusal

The application follow-up boundary explicitly refuses agent-facing operations with
an `unsupported-subject` resolution explaining that the capability is internal.
Its subject check also names the supported selected-content signature rather than
treating every non-module operation as a selected-content operation. Retained
options may still describe unsupported work; retaining guidance does not execute it.
The regression offers both internal account names and verifies refusal before any
new dialog starts.

## Verification and remaining work

- `npm run check` and `npm run build`: passed.
- `node --test _build/test/book-execution.test.js`: 19 passed, zero failed.
- `npm test` with loopback available: 545 passed, zero failed, skipped or cancelled;
  approximately 70 seconds. This includes the public follow-up regression and the
  existing application Session lifecycle, exposure, acquisition and hosted checks.
- `git diff --check` and changed-document link checks: passed.

Contribution retention is versioned as `postcode/contributions@7` and status as
`postcode/contribution-status@4`. Prompt text, agent-facing tool/schema descriptions
and account guidance did not change. No additional live inference was needed for
these deterministic lifecycle/status corrections; the earlier live record describes
its actual older versions and is not relabeled.

The known weak architectural supersession and high context cost remain M4–M5
guidance/evaluation concerns, consistent with the reviewer’s non-defect observations.
They are not claims of satisfactory final behavior. Live registration of a new
inquiry and changed-subject withdrawal remain unexercised; deterministic coverage
does not constitute live coverage. A focused further review of termination and
per-submission status is required under the existing M3 handoff before the human
decides the gate is sufficient.
