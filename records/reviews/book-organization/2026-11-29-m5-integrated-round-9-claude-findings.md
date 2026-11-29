# Integrated book organization review: round 9 Claude findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Integrated book organization review](2026-11-29-m5-integrated-handoff.md)
Round: 9
Reviewed target: `4466b6b745ec1318f1ccd613244956c8c311c067` (changes since my round 7: `9f97e19..4466b6b`)
Prior findings: [Round 8 Copilot](2026-11-29-m5-integrated-round-8-copilot-findings.md)
Prior reviewed target: `9f97e195a4b684b37b01054faf9c1a8190e681ac`

## Returned findings

### Scope and method

I reviewed every commit after my round-7 record:

- `ab4bb41`: records the round 8 Copilot review;
- `3b73127`: clears fresh intent in the trial runner's ordinary-reuse check, and
  adds two runner regressions and `m5-round-8-corrections.md`;
- `946f421`: the human's task follow-up, recording both re-listed comments as
  already addressed;
- `4466b6b`: records that disposition in the corrections record.

I read the full diff, the complete organizing-runner stage loop, and the
application's handling of `fresh` in `requests.ts` and `executor.ts`.

I spent no inference and attempted no browser inspection. The only repository change
is this record.

### Verification performed

- **Checks pass.**
  - `npm run check` and `npm test` pass at the target: 579 tests, 0 failed, skipped
    or cancelled, in about 86 s, with loopback permitted. This includes both new
    runner cases.
  - `git diff --check 9f97e19 4466b6b` is clean.
- **New comment `4732871957`: resolved.**
  - The runner's verification repeat now executes `ordinaryRequest`, which is the
    stage request without its `fresh` property.
  - The first execution and the archived `${stage}-request.json` still use the
    original request. The call-count and result-identity assertions are unchanged.
  - The request types and normalization treat an absent `fresh` as ordinary
    selection. A `fresh: true` request always starts a producing attempt, so the
    old repeat would necessarily have made a second provider call and failed the
    assertion.
  - The `fresh-survey` stage still skips the reuse check. For other stages, the
    runner itself builds requests without `fresh`, so only a caller-supplied
    `localRequest` is affected. The change is confined to verification.
  - The regressions run the real runner and application in a child process. Only
    credentials and the communication participant are replaced. For both
    `fresh=false` and `fresh=true` they assert:
    - one provider call in total;
    - the archived request is preserved exactly, including `fresh`;
    - a single dialog input whose `fresh` matches the original;
    - a non-reused result;
    - the budget lease is released.
  - I did not run the regression against the pre-fix runner. Its failure before the
    fix follows directly from the code path above.
- **Re-listed comments `4732170478` and `4732170488`: disposition agrees with my
  review.**
  - The human directed that both be recorded as already addressed by `99fc2a2`.
  - I independently verified both corrections in round 6. Round 7 confirmed that
    request-level deduplication preserves outer identities, distinct routes and
    complete whole-answer content.
  - No product code changed in this range. The corrections record says plainly
    that this is the human's disposition, not a withdrawal by Copilot, and it
    leaves the Copilot source text unchanged.
- **Documentation.**
  - The corrections record and the `m5-integrated.md` preface accurately describe
    a runner-only change.
  - They state that product methods, guidance and live archives are unchanged.
- **Live archives.** None of the archived live trials used a `localRequest` with
  `fresh: true`. All of them passed the reuse check, so this defect does not affect
  the retained evidence.

### Actionable findings

None.

### Non-defect observations

- **Trial runner coverage.** This is the second runner-verification defect found by
  Copilot, after round 5 F3. Both made a self-check ineffective or wrong without
  affecting product behaviour. The organizing runner now has direct offline
  regressions, which lowers the chance of a recurrence.
- **Partial suite in the corrections record.** The record did not repeat the full
  suite for this correction. My full run at the target covers that gap.

### Unverified areas and residual limits

- **Browser layout.** It remains visually unverified; the human has accepted this
  limit.
- **Inherited areas.** I did not re-derive anything outside this range. My round-6
  and round-7 limits still apply.
- **Untested destinations.** No stub destination, page composition or reader
  navigation was tested.

### Gate recommendation

I have no actionable findings at `4466b6b`. The runner correction is sound and
confined, and the disposition of the re-listed comments is consistent with my
earlier verification. I recommend that the human may treat the accumulated review
as sufficient for the final integrated gate. This is subject to the same limits as
rounds 6 and 7: the accepted visual-check limit, the disclosed live-evaluation
limits and the budget increase noted in round 2.
