# M5 integrated round 8 runner correction

Date: 2026-11-29
Review: [Round 8 Copilot findings](../../reviews/book-organization/2026-11-29-m5-integrated-round-8-copilot-findings.md)
Assignment: [Integrated handoff](../../reviews/book-organization/2026-11-29-m5-integrated-handoff.md)
Reviewed target: `9f97e195a4b684b37b01054faf9c1a8190e681ac`

## New finding — Fresh intent in the ordinary-reuse check

Inline comment `4732871957` is accepted and corrected. A caller-supplied
`localRequest` may explicitly request fresh production. The runner archived and
executed that request correctly, but its subsequent ordinary-reuse check submitted
the same `fresh: true` request again. This created a second producing attempt and
failed the no-new-provider-call assertion.

The verification repeat now constructs a separate request without the `fresh`
property. The first execution and archived original request keep their supplied
fresh intent. All other request fields remain unchanged, and the existing provider
call and Query-result identity assertions remain in force. The separately named
fresh-survey stage retains its existing behavior.

Two focused regressions execute the actual organizing runner and application in a
child process, replacing only credentials and the communication participant. They
cover `fresh: false` and `fresh: true`, preserving the archived original request and
the first dialog's fresh flag while asserting exactly one provider call and a
released budget lease. Before the fix, the fresh case failed the runner's reuse
assertion with two calls instead of one. After the fix, both pass.

## Verification

- Type checking and compilation passed.
- All four structured-trial tests passed, including both new organizing-runner
  cases and the existing ordinary/fresh/option and exact-delivery runner coverage.
- Three relevant book-organizing regressions passed again: whole nested answers
  with standing and displaced outer designations, and atomic retained/nested
  self-destination rejection.
- Runner syntax and `git diff --check` passed.

Product code, method identities and agent guidance are unchanged. The full product
suite was not repeated for this runner-only correction; its preceding 577-test
verification remains separately recorded. No hosted inference or browser inspection
was performed, and no historical live archive was rewritten.

## Re-listed earlier comments and review status

The new overall review also lists comments `4732170478` (retained self-destinations)
and `4732170488` (whole nested-answer delivery) as open. Their unchanged bodies and
original targets are preserved in the round 8 record. Under human direction in
task follow-up `946f421`, both are recorded as **already addressed** by `99fc2a2`:

- `4732170478`: acceptance checks every selected situation item, including retained
  and nested membership, against the target result inquiry's origin before commit.
  The atomic rejection and valid-reuse regression passed again in this round.
- `4732170488`: whole-designation startup traverses nested uses and delivers their
  direct content with qualifications. Both standing and displaced outer-designation
  regressions passed again in this round. Later request-level deduplication preserves
  the outer identities, distinct routes and complete required content.

The [round 5 corrections](m5-round-5-corrections.md) record the fixes and verification.
[Round 6 Claude review](../../reviews/book-organization/2026-11-29-m5-integrated-round-6-claude-findings.md)
independently confirms both resolutions, and
[round 7 Claude review](../../reviews/book-organization/2026-11-29-m5-integrated-round-7-claude-findings.md)
confirms the later startup sharing correction. No additional product change is made
for these re-listed comments. Their source text remains unchanged in the findings
record; this is the human-directed disposition, not a claim that Copilot withdrew them.

The original integrated handoff remains the assignment. The task remains active,
and the final review gate has not been accepted.
