Record type: disposition
Date: 2026-12-27
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Handoff: [Advisory and assessment before status and renewal](2026-12-26-advisory-and-assessment-handoff.md)

# Advisory and assessment before status and renewal

## Findings and dispositions

Accepted all eight findings from [round 1](2026-12-26-advisory-and-assessment-round-1-claude-findings.md)
on `7cb6d4a9`.

1. Undispatched program evidence could strand an execution. Guard independent actions and close the handle even on cleanup failure.
2. Entry reads could support publication after the assessment changed. Capture the applicable assessment on every supporting entry route.
3. Confirmation lost local and replaced citations. Review and check the local reasoning and preserve each assessment's attribution.
4. Reports could misidentify program evidence. Deliver acquisition indices and retain queries and coverage.
5. Surveys could not advise on a focus. Select the permitted role and record brief delivery.
6. A missing assessment bypassed citation checks. Exclude unsupported claims and dependents from fallback.
7. A support stop could prevent a retry. Distinguish it from reusable failures.
8. Repeated review exhausted the dialog budget. Supply the full review once and deliver subsequent changes.

[Round 2](2026-12-27-advisory-and-assessment-round-2-claude-findings.md)
on `23bac330` confirmed those corrections. Accepted all three additional findings.

1. Restore selection of earlier items by the same inquiry with fresh checks of the original or replacement citations.
2. Reject unknown program records structurally so the submission cannot supply fallback content.
3. Allow several briefs in one batch. Register each in order and defer the definition receipts until the batch completes.

## Corrections and verification

`69b1c32d` and `ae995ce3` corrected round 1. Type checking and 797 tests passed.
`f42fe6e8` and `6fe9bc93` corrected round 2. Type checking and 801 tests passed.
See the [controlled runs and limits](../../validation/retained-judgments/advisory-and-assessment.md).
The reviewer recommended local verification of the last three corrections.
The different-result exports policy was a separate observation in both reviews.

## Gate conclusion

The human [confirmed the slice 2 gate and authorized slice 3](../../tasks/2026-12-26-retained-judgments.md#follow-ups).
The live trial needs a way to follow a report's acquisition link.
