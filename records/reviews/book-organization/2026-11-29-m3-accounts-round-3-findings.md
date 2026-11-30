# M3 book accounts: findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [M3 book accounts review](2026-11-29-m3-accounts-handoff.md)
Round: 3
Reviewed target: `b4a8fcc` (implementation correction `8c537f285597a7c64624c652833e3b371734ab1f`)
Prior findings: [Round 2](2026-11-29-m3-accounts-round-2-findings.md)
Prior reviewed target: `275a6d56028f073f47d2d14a1187c45eb2063041`

## Returned findings

### Scope and method

This round reviews `e2c13bb..b4a8fcc`:

- `e2c13bb` is my round-2 findings record.
- `8c537f2` is the correction for round-2 finding 1. It changes `production.ts`,
  `ledger.ts`, `test/book-execution.test.ts` and the architecture document.
- `b4a8fcc` adds the implementing agent's
  [disposition](2026-11-29-m3-accounts-disposition.md).

I read the whole diff, including every remaining caller of
`ProductionHandle.discard`. I treated the disposition's claims as claims to check. I
wrote temporary probes and deleted them afterwards. To check the "failed before the
fix" claim, I temporarily restored the pre-fix `production.ts` and `ledger.ts`, then
put the committed versions back and confirmed the tree was clean. I spent no
inference. The only repository change I made is this record.

### Verification performed

- `npm run check` and `npm run build` passed.
- `npm test` (loopback permitted): 546 passed, 0 failed.
- I ran the new regression test (`rollback cannot remove accepted exposure…`) against
  the pre-fix source. It **failed** ("Missing expected exception"). It passes on
  `8c537f2`, which confirms the disposition's claim.
- Probes:
  - **P5 rerun** (rollback to a checkpoint taken before an interim acceptance): now
    refused with "Cannot discard inputs retained by an accepted submission".
  - **P6** (new): I ran a real `conductDialog` organizer that makes an acquisition,
    then an interim submission, under a sweep of character bounds. At 48,000
    characters the dialog hits a limit stop after the interim acceptance. Its
    catch-path `discard(undelivered)` went through without the new refusal, and the
    production was retained as `incomplete` with boundary 5.

### Assessment of the correction

**Round-2 finding 1: resolved.**

- Atomic acceptance calls `handle.retainInputs()` for every continuing or
  intermediate submission, after validation and within the commit loop.
- That call records the delivery count and the program-evidence set as protected.
- `discard` refuses a checkpoint that would drop below the protected delivery count,
  or remove any protected evidence. It checks before mutating, and the test confirms
  history is left unchanged on refusal.
- A report-only acceptance also advances the protected boundary, and discarding to
  exactly the boundary remains valid.

Other callers of `discard` are unaffected:

- The `bounded()` and exports-enrichment rollbacks in `dialog.ts`, and `#atomic` in
  `production.ts`, all take their checkpoint within one acquisition, so it is never
  below an earlier acceptance.
- The catch path rolls back to the checkpoint taken at the last dispatch. As I argued
  in round 2, that equals the boundary of any later submission, and P6 exercised that
  path successfully.

The refusal throws a plain `Error`. If some future dialog sequencing broke that
equality, the catch path would throw it in place of the original termination. That
production would then stay `running` instead of being concluded. Today that is
unreachable. I note it as context for M4 changes to dialog sequencing, not as a
finding.

### Actionable findings

None.

### Evaluation of the disposition

The disposition accurately records every finding from both rounds and how each was
resolved:

- It correctly characterizes the last correction as minor hardening verified by the
  implementing agent.
- Its claim that the regression failed before the fix is confirmed.
- It does not claim any new investigative-quality guarantees.
- It keeps the weak architectural supersession, the context cost, the gaps in live
  coverage and the Cockatiel exercise as outstanding M4–M5 obligations.
- It leaves the gate decision with the human.

I agree with it.

### Unverified areas

These are unchanged from round 2. No live run exercised the corrections. Live
registration of new inquiries, the live changed-subject withdrawal and overlapping
organizers remain unexercised live.

### Gate recommendation

No actionable findings remain. In my assessment the M3 continuing-production
mechanism is ready for M4 to build on. The semantic revision judgment and context
cost remain M4–M5 obligations. This recommendation does not authorize closure or
merging; the human decides whether the accumulated review satisfies the gate.
