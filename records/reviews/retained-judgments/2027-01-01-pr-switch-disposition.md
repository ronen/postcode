Record type: disposition
Date: 2027-01-01
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Handoff: [PR scope recorded on receipt](2027-01-01-pr-switch-handoff.md)
Findings: [Copilot round 1](2027-01-01-pr-switch-round-1-copilot-findings.md)

# Supplemental PR review before the Book migration review

## Findings and dispositions

1. **[Missing method assessments](https://github.com/ronen/postcode/pull/23#discussion_r5114198707) — accepted.**
   Retaining only identifications in the general finding loop left completed
   work indistinguishable from unexamined tasks. The policy now derives
   subject coverage from the actual retained expansion and organization
   evaluations. It can select previously published claims, and assess
   empty collections or an empty composition concern on completed
   inspection. The same omission affected individual exports and
   documentation. Each is assessed only for its examined population.
   Alias documentation stays with its claim. Out-of-scope placement,
   unavailable placement and incomplete composition remain unassessed.
   The policy preserves previous assessments on equivalent work.
2. **[Trial conversation identity](https://github.com/ronen/postcode/pull/23#discussion_r5114198735) — accepted.**
   The host binds its page preparation function to a specific conversation.
   The new helper decorates that object's exchange and preserves its close
   operation. The two Book trials, switch trial, earlier chain trial and
   structured accounts runner shared the same problem.
3. **[Nested interpretations](https://github.com/ronen/postcode/pull/23#discussion_r5114198775) — accepted.**
   The arrangement now traverses nested answer uses and attributes each
   reading to its declaring use. It preserves common wrapper content,
   distinct limitations, applicable diagrams and owner-specific options.
   Separate sibling groups are shown independently. The wrapper keeps
   the designation.
4. **[Book handle](https://github.com/ronen/postcode/pull/23#discussion_r5114198813) — accepted.**
   Book identity now uses the same scoped handle as the brief informand.
   The translated value round-trips into the Book tool. The wire version
   advances to 32.

## Corrections and verification

- `38a62b77` covers trial paging and Book handle translation. The hosted
  regression uses a simulated provider response through the trial helper,
  concatenates a multi-page review, reaches the late qualification and
  responds to the advisory. All 79 selected tests passed.
- `5ae2728b` covers arrangement. The wrapper test separates mutable and
  stateless readings while preserving shared prose. The selected answer
  and application suites passed 31 tests.
- `07d1f0ea` covers native method assessments. The tests inspect
  actual evaluation IDs, individual selections, released prerequisites,
  known and unavailable placements and qualified unknown group presence.
  The covered task includes the full direct layout on each group.
- Node 26.13.0 passed `npm run check` and all 792 tests in `npm test`.
  The full run included the final revisions to coverage and presentation.
  The five runner entry points and shared helper passed syntax checks.
  No new live requests were made. The [live record](../../validation/retained-judgments/supported-contracts.md)
  describes the earlier wire version. The changes concern identity
  translation, paging instrumentation, presentation and mechanical
  policy. The production investigator instructions did not change.

## Review rounds and gate conclusion

Copilot reviewed `9a170c34168d5d934cbf45ed5a833b9aafb43e86`
in [round 1](2027-01-01-pr-switch-round-1-copilot-findings.md).
All four findings have corrections and regression coverage.
The human has not declared either migration review gate satisfied.
The Book review comes first. The non-Book review will use the target
after Book corrections.
