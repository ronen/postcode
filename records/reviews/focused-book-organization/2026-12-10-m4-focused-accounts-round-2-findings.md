# M4 focused book contracts and independent execution: round 2 findings

Record type: findings
Received: 2026-12-10
Reviewer: Claude Opus 5.5 (Claude Code), independent review session with repository write access
Handoff: [M4 focused book contracts and independent execution](2026-12-10-m4-focused-accounts-handoff.md)
Round: 2
Reviewed target: `2d12058` (corrections `f6100a4..2d12058`: `70d686e`, `d20bf4b`, `2d12058`)
Prior findings: [Round 1](2026-12-10-m4-focused-accounts-round-1-findings.md)
Prior reviewed target: `2d61943943d38443628aed2e69533d74f4591ade`

## Returned findings

### Scope and method

I reviewed the complete correction diff `f6100a4..2d12058`, which contains 21 files. The
changes are:

- the new contract capability `answerDesignationScope` (`investigations.ts`, `operations.ts`,
  `book-accounts.ts`) and its check in `ledger.ts`;
- the startup selection and notices in `dialog.ts`;
- the method version bumps;
- the new and adapted tests in `book-execution.test.ts` and `book-organizing.test.ts`;
- the archive-notice change and the regenerated archive headers;
- the trial-report section on recommendations;
- the architecture-document corrections;
- the new decision record `focused-answer-revision-authority.md` and its index entry;
- the RECONSIDER item in `notes/focused-book-reassessment-handoff.md`;
- the task follow-up recording the human's F1 direction.

I checked the F1 correction against that recorded direction and against the new decision. I
reran my round 1 scratch probes unchanged against the rebuilt code.

### Verification performed

- `npm run check` and `npm run build` passed.
- The full compiled suite passed 616/616, up from 611 with the five new tests.
- **Probe 1** (round 1 F1), rerun unchanged: all five cross-inquiry cases are now **rejected**
  with "This producing investigation may only change answer designations of its own inquiry".
  These were focus→focus, node A→node B, focus→node B, and the withdrawal of node B's and of
  F2's answers. Both target inquiries keep their standing answer.
- **Probe 2** (round 1 F2), rerun unchanged: when every answer is displaced, startup now
  delivers the original brief and versions 4, 5 and 6, with the limitation notice. Versions 2
  and 3 are left to the inventory.
- Archive changes: each `retained.json` differs from round 1 only in its one-line
  `artifactFormat` value. No captured evidence changed.

### Disposition of round 1 findings

- **F1: resolved as directed.** The human chose to restrict direct focused executions to their
  own inquiry. The restriction is expressed as a contract capability
  (`answerDesignationScope: 'own-inquiry'`), which is the form the direction preferred. Capture
  validates the value, it is carried through `operationContracts`, and both focused operations
  declare it. The ledger checks it against the producing invocation's result, covering every
  new target and every displaced target of a withdrawal. Supersession is already confined to a
  single target by the general rule.

  The new regression exercises add, supersede, withdraw, and a mixed withdrawal that names both
  an own and a foreign designation. It covers the focus and node families in both directions,
  with and without an explicit `acceptanceContract`. It also checks that the ledger is
  unchanged after each rejection. The test then checks that same-inquiry supersession and
  withdrawal of an alternative still succeed. A second test confirms that both broad organizers
  can still supply node-characterization answers.

  The interim decision record, the task follow-up and the RECONSIDER item together document the
  restriction as interim. I found no departure from the recorded direction.
- **F2: resolved.** When no answer is current and there are more than four, startup selects
  the original answer plus the latest three. A test with six answers asserts the exact
  delivered addresses.
- **F3: addressed by documentation, with the guidance change carried to M5.** The trial report
  now describes the conflation accurately, with examples from all three sequences. It names
  the M5 check: compare each recommendation with the accepted changes and standing assignments
  on the requesting page. The node guidance itself is unchanged. That matches my round 1
  recommendation, which allowed this to land in the M5 guidance work provided it is named
  explicitly there.
- **F4: resolved on the documentation side.** `book-organization.md` no longer claims the
  removed organizer guidance. It now says the M4 instructions omit those checks and that
  restoring them is M5 work, and the trial report repeats this.
- **F5: resolved.** Truncated focus members and node attributes now produce limitation notices.
  A test asserts both notices and that only the first three uses are acquired. The rewritten
  member loop counts a fourth distinct member only in order to emit the notice, and never
  acquires it.
- **Observations.** The `artifactFormat` notice now matches archives that have no map
  snapshots. `isFocusedInvestigation` now drives `focusedAssessment` and the account content
  contract, which removes the drift risk I described. The remaining `contract.id` checks in
  `book-tools.ts` select operation-specific guidance text rather than classify, so they are
  acceptable. The previously missing test for a focused repair followed by interruption before
  or after final acceptance has been added.

### New findings

None.

### Non-defect observations

- Editing the archived `retained.json` files after the fact changes recorded evidence. Only the
  descriptive notice changed and the commit history shows it, so I do not consider this a
  defect.
- The focused agent guidance does not state the own-inquiry restriction. The host rejection
  message is explicit and bounded repair handles it, and the trials showed that host
  enforcement, not guidance, holds the scope boundary. M5 can decide whether to add a sentence.
- The new decision record has no `Supersedes` entry. The focused book decision did not address
  answer designations by direct executions, so nothing is superseded. This looks correct.

### Unverified areas and residual limits

- No live trials were rerun. The startup and authority changes affect only behavior that the
  archived trials did not depend on, apart from the trials' own-inquiry designations, which
  remain permitted. The trial evidence therefore still applies to the corrected code.
- The round 1 limits on live evidence remain: one repository, one hosted model, and weak
  evidence of spontaneous grouping.

### Recommendation on the gate

The review is clean. Every round 1 finding is either corrected and verified, or, for F3 and
the guidance side of F4, explicitly carried into M5 with a defined check. I have no remaining
actionable findings for this intermediate M4 gate. Whether the accumulated review is sufficient
and M5 may begin is the human's decision.
