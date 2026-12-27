Record type: handoff
Prepared: 2026-12-26
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Advisory and assessment before status and renewal
Review target: `7cb6d4a9a95825ebf687376efdbdff41b69a7c57`
Baseline or diff range: `ea7c8240554e6c340f487bceccbad8608ced6d72..7cb6d4a9a95825ebf687376efdbdff41b69a7c57`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Advisory and assessment before status and renewal

## Review assignment and boundaries

Independently inspect the controlled slice 2 implementation and evidence.
Decide whether the assessment history, supporting receipts, review obligations,
advice and Book contracts can safely support the status and renewal work
in slice 3. An incorrect confirmation or a missing basis would affect
every consumer of an assessment. Check the supported contracts for
regression. The [first checkpoint](2026-12-26-identity-and-standing-disposition.md)
covers earlier identity and standing work. Treat prior checks as context only.

## Governing context

Use the [plan and isolation requirements](../../../docs/plans/retained-judgments.md#delivery),
[worked case](../../../docs/plans/retained-judgments.md#worked-case),
[controls](../../../docs/plans/retained-judgments.md#validation),
[application specification](../../../docs/app-specification.md),
[core concepts](../../../docs/core-concepts.md) and
[constraints](../../../docs/architectural-constraints.md). Read the
[six governing decisions](../../../docs/plans/retained-judgments.md#contracts)
together. Apply the [human direction on delegation](../../tasks/2026-12-26-retained-judgments.md#follow-ups).

## Result under review

See the [architecture account](../../../docs/architecture/contributions.md)
and [trial observations](../../validation/retained-judgments/advisory-and-assessment.md).
The application trial uses scripted investigators. The project trial
sequences distinct producers through the ledger. Review what each actually
received and published. Explicit sequencing cannot confer authority.

Status propagation over all inventories, equivalent renewal, refresh,
live trials and capacity checks remain for slice 3. The coordinated
switch and integrated trials remain later work. Check whether any
current boundary would prevent that work. Identify any slice 2
requirement still unmet. No changes to production inference instructions
or live inference were part of the controlled runs.

## Verification already performed

On Node 26.13.0, `npm run check` and `npm test` passed at the committed
implementation with local listener access and a stable checkout. All
792 tests passed. The observations include a separate capture of an
advisory and repair over an assessed empty answer.

## Review focus and reproduction

Use `npm ci`, `npm run check` and `npm test` with local loopback available.
After building, focus on these tests.

```sh
node --test _build/test/retained-judgments.test.js _build/test/maintained-book.test.js _build/test/dependencies.test.js _build/test/contribution-modules.test.js
```

- Attempt independent delegation, a swapped selection, an incomplete
  assessment and replacement after a policy revision. Trace the actual
  finding producer, organizing policy, responsible inquiry and evaluation.
- Challenge whole review and atomicity with a late objection, conflicting
  publication, discarded responses, termination and repair. Verify which
  actions and reports survive. Check historical captures and reuse.
- Test whether direct acquisition, a bare item, guidance, a partial delivery,
  a cited dependency or another producer can bypass evidence and ancestry
  checks. Include Book visibility, active inquiries and assessed emptiness.
- Check registration and authorization of the prospective page, focus,
  brief, definition and placement. Inspect the nested request and startup
  roles. Identify any obsolete production permissions still reachable.
- Assess the [engineering guidelines](../../../dev/engineering-guidelines.md),
  including ownership of state and the costs of reviewing a large inquiry.
  Explain any material departure and its consequences.

## Findings return

Follow [independent review](../../../dev/review.md). With write access
use the [findings template](../../../dev/templates/review-findings.md)
and commit only `YYYY-MM-DD-advisory-and-assessment-round-1-<reviewer>-findings.md`
in this directory. Preserve the report under `## Returned findings`.
Increment the round for later targets. Otherwise return the report to
the human. Leave implementation, task and governing material unchanged.

## Review gate

Recommend whether to proceed to slice 3 or correct and review again.
Wait for human-arranged review and direction. Material corrections
warrant another round. This intermediate gate cannot close the task or
authorize integration.
