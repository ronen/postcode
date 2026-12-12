# M2 answer acceptance and terminal partial retention: round 2 findings

Record type: findings
Received: 2026-12-10
Reviewer: Claude Opus 5.5 (Claude Code), independent review session with repository write access
Handoff: [M2 answer acceptance and terminal partial retention](2026-12-09-m2-answer-acceptance-handoff.md)
Round: 2
Reviewed target: `889447a` (corrections `c2cd706..889447a`: `e1c5935`, task follow-up `56ec121`, `889447a`)
Prior findings: [Round 1 findings](2026-12-10-m2-answer-acceptance-round-1-findings.md)
Prior reviewed target: `9eeca29f2eabffa7c4ea976e880ba9d360a6ebbd`

## Returned findings

### Scope and method

I reviewed the complete correction diff `c2cd706..889447a` against the round 1
findings, the decision, and the human direction recorded in the task follow-up
`56ec121`: "Report the latest reusable attempt (recommended). A failed fresh
revision is visible alongside any earlier standing answer." I reran the round 1
scratch probes against the new build and added one probe for the revised
listing rule. I checked the surrounding code paths in `dialog.ts`,
`evaluation.ts`, `modules.ts`, `partial-retention.ts`, the application
executor's `failed` derivation, and the revised and new tests.

### Verification performed

- `npm run build` and `npm run check`: passed.
- Full `npm test`: 597/597 passed.
- Probe 1 (round 1 F1 scenario): after a communication failure that retained
  one item, an ordinary retry now receives `prior-partial-content` listing
  it. A subsequent fresh run, after the accepted retry, receives none.
- Probe 2 (round 1 F2 scenario): accepted, then fresh `contract-shortfall`,
  then an ordinary request reports the shortfall, and the standing answer
  remains. After a further fresh `invalid-submission`, an ordinary request now
  reports that latest `invalid-submission`.
- Probe 3 (new): fresh `contract-shortfall` retaining one item, then a fresh
  attempt ending in a communication failure before any submission (no
  retention), then another fresh attempt. The third attempt receives no
  listing. See N1.

### Disposition of round 1 findings

- **F1: resolved.** `conductDialog` now lists retained addresses at the start
  of any execution whose inquiry's latest concluded attempt retained partial
  content. That covers ordinary retries after transient failures as well as
  fresh executions, and the lookup no longer selects a retention superseded by
  a later attempt. The extended standalone test checks both the listing on the
  ordinary retry and its absence after a later success. The instructions and
  architecture document describe the rule, and the dialog method identity was
  bumped (`@29`) together with the trial runner.
- **F2: resolved as directed.** Reuse reporting is now simply the most
  recently concluded reusable attempt for the question and producing method
  (`findLast` over completion order, which `#conclude` establishes). Transient
  failures are skipped, so an earlier reusable report stays available. The new
  application test drives accepted → fresh shortfall → fresh invalid → fresh
  communication failure through `session.execute`. After each step it checks
  that the reused report is the latest reusable attempt, that `failed` is set,
  and that the standing state diagram is still delivered. The architecture
  document states the rule. This matches the human's direction.
- **F3: resolved by the alternative offered.** `sessionLedger` now remembers
  the resolver it captured and rejects a different explicit resolver. It
  defaults only when none is given, and the test covers mismatches in both
  directions. The parameter still has no caller in `src/`; it is used only by
  tests. That is acceptable under round 1's "add the same already-captured
  check if a use is intended", but it remains a test-only extension point.
- **F4: resolved.** `finish` now returns the production matching its handle
  and throws if that production is absent. The mixed-producer test now goes
  through `SubmissionRepairs` rather than calling `retain` directly.

The `LedgerOptions` comments now state that the coverage and result-contract
callbacks must be deterministic, which addresses the round 1 observation about
the provider re-staging guard.

### Actionable findings

#### N1 (nit): a transient failure without retention hides the earlier retained listing

The listing uses the latest concluded production for the inquiry, of any
outcome. A transient failure that retained nothing therefore masks an earlier
retention. Probe 3 shows this: after a shortfall that retained content and an
interrupted fresh attempt, the next fresh execution starts with no listing. The
retained items are still the latest retained findings, and the agent may
re-derive them. Evaluation reuse, by contrast, explicitly skips transient
failures ("A later transient failure leaves the previous reusable report
available").

The consequence is limited to possible duplicate retained content after a
service blip. No acceptance or authority boundary is affected. Consider
skipping concluded productions that neither retained content nor completed
reusably, such as transient failures without `partial`, when choosing the
attempt to list. Alternatively, accept the current documented rule as
intended.

### Non-defect observations

- The listing lookup does not filter by producing method, while evaluation
  reuse does. Because the listing exposes only addresses, and acquisition still
  records actual exposure and applies domain filtering, this is harmless.
- Under the new reporting rule, any reusable failure after an accepted attempt
  (limit stop, investigation failure, invalid submission) now marks ordinary
  retrieval `failed` while the standing answer is still delivered. That is the
  directed behaviour, and the existing "failure then successful fresh work"
  test still holds.

### Engineering guidelines

The corrections are small and local and introduce no new boundaries. They
replace a special-case precedence rule with a simpler uniform one, and add
behaviour-level tests through the application route. I found no departure
beyond the test-only extension point noted under F3.

### Recommendation for the M2 gate

All round 1 findings are resolved, and F2 follows the human's recorded
direction. N1 is optional and does not block. I recommend treating M2 as
sufficient to proceed to M3, subject to the human's gate determination.
