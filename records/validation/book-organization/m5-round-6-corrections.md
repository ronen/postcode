# M5 integrated round 6 startup acquisition correction

Date: 2026-11-29
Review: [Round 6 Claude findings](../../reviews/book-organization/2026-11-29-m5-integrated-round-6-claude-findings.md)
Assignment: [Integrated handoff](../../reviews/book-organization/2026-11-29-m5-integrated-handoff.md)
Reviewed target: `99fc2a2d00456f80d25be3959765f05014e26154`
Human direction: [Task follow-up](../../tasks/2026-11-29-book-organization.md), commit `01ff5e8`

## Change

Round 6 reports no actionable findings and confirms the earlier corrections. It
also observes that shared inner uses can be acquired repeatedly across supplied
answer designations. The human directed a narrow correction of that duplication,
with complete acquisition requests as the deduplication key and distinct qualified
routes preserved.

Page-situation startup now maintains one set of canonical acquisition-request keys
for its supplied answer collection. The first occurrence takes the existing
acquisition path; identical later occurrences add no response, work or exposure.
The key includes the tool kind, association route, selected item and all supplied
options. Metadata-only association acquisition, association acquisition with
`content: true`, and a member acquisition remain distinct. Different association
routes to the same item also remain distinct.

Every outer answer stays in the immutable request, and delivered associations
retain their exact membership. Each unique request still uses ordinary qualification,
response bounds, rollback, dispatch and work/exposure accounting. A withheld
request is accounted for once and does not record exposure to its undelivered
content. Deduplication is local to the supplied page-answer startup acquisitions;
it does not cache later agent tool requests, compress content, merge qualified
uses, or redesign acquisition.

The dialog method is now `postcode/contribution-dialog@27`; contributions remain
@10. The trial runner accepts @27. Agent guidance and tool/schema descriptions
are unchanged. Historical live archives keep their original method identities.

## Verification

Four new public-application regressions use two outer answers with shared inner
membership and two distinct qualified routes to the same item. Before the fix,
the whole-answer, exact-item and bounded cases each recorded seven acquisitions
instead of five; the mixed whole/exact case recorded fourteen instead of ten.

The regressions check actual initial responses, immutable outer request identity,
every delivered use's membership, grounds, owner/use/item qualifications, content
and route, work entries and recorded exposure. Whole and selected answers each
share identical requests once. The mixed case preserves both metadata-only and
content-bearing requests on the same association, and keeps member requests
distinct from whole-use acquisitions. Separate direct routes retain both qualified
deliveries of the same body. The oversized-body case checks ordinary unavailable
responses, withheld work and absence of exposure after rollback, with only one
attempt per identical request.

`npm run check` and compilation passed. All **26 book-organizing tests** passed.
The complete compiled suite, `node --test --test-concurrency=2 _build/test/*.test.js`,
passed **577 tests**, with zero failures, skips or cancellations, in
139,978.597394 ms on Node v26.11.0 / ABI 147. It ran with loopback access for the
authentication tests and no tracked edits during the run. `git diff --check`,
trial-runner syntax and local links in the changed documentation also passed.

No new inference or browser inspection was performed; the existing human-accepted visual-check limit
remains. Prior live evidence is not represented as a live @27 result.

## Review status

This implements the recorded human direction on the review's non-defect
observation. The original integrated handoff remains the review assignment, and
the task remains active pending further review and the human's final gate decision.
