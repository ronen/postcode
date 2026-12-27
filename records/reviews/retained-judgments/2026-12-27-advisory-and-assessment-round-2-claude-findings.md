# Advisory and assessment before status and renewal: findings

Record type: findings
Received: 2026-12-27
Reviewer: Claude Opus 5.6 (Claude Code), the round-1 reviewer, continuing the session arranged by the human
Handoff: [Advisory and assessment before status and renewal](2026-12-26-advisory-and-assessment-handoff.md)
Round: 2
Reviewed target: `23bac3300f370165076bdcd2175ab8d6c176546f` (corrections in `bc82bae45f857d31139c227c76bde11118aa604c..23bac3300f370165076bdcd2175ab8d6c176546f`)
Prior findings: [Round 1](2026-12-26-advisory-and-assessment-round-1-claude-findings.md)
Prior reviewed target: `7cb6d4a9a95825ebf687376efdbdff41b69a7c57`

## Returned findings

### Recommendation

**Proceed to slice 3 once finding 1 below is corrected.** All eight round 1 findings
are resolved. The corrections introduced one regression of medium severity and two
smaller problems. Each has a contained fix that the implementing agent can verify. I do
not think they need another review round.

### Round 1 findings

I reran the round 1 reproductions against the corrected build, except where noted.

| Round 1 finding | Result |
| --- | --- |
| 1. Execution left open after a batched action | Resolved. The action waits for pending evidence. The same batches now stop normally and the inquiry stays available as support. |
| 2. Changed assessment missed on entry routes | Resolved. Entry and member reads now stop the consumer, including after a change to citations alone. The existing tests also cover designations. Reads supply the assessment's scope, grounds and limitations. |
| 3. Confirmation with local or replaced citations | Resolved. Both local cases confirm. Citations can be replaced or removed per item or per entry's grounds, and the original stays unchanged. The new Book test covers worked case step 3. |
| 4. Reports could not identify program evidence | Resolved for recording. Each response lists its acquisition indexes, and program evidence is included. See the first observation about reading the link later. |
| 5. Survey could not advise on an assessed focus | Resolved, by reading and the new Book test. The host selects guidance when support is not permitted. Advice right after establishing a brief also works. |
| 6. Omitted assessment kept an unsupported claim | Resolved. The same items are retained with and without an assessment. |
| 7. Lost-support stop was reused | Resolved. The stop has its own kind and reason, and a later ordinary request runs again. |
| 8. Full review resent on each exchange | Resolved. Over 20 exchanges, review text for 50 items fell from 2.54 million characters to 0.14 million, and for 200 items from 9.87 million to 0.54 million. |

### Actionable findings

#### 1. An inquiry can no longer select its own earlier items by reference (medium, regression)

[`assessment-evidence.ts:77`](../../../src/lib/contributions/assessment-evidence.ts) now
accepts a selected item only if it is in this submission, in the citations of the
current assessment, or received as support. The inquiry's other earlier items fit none
of these. I ran the same three selections against both targets.

| Selected item | Round 1 target | This target |
| --- | --- | --- |
| Undesignated item from its earlier successful run | Accepted | Refused |
| Item retained after its own shortfall | Accepted | Refused |
| Item from its own displaced answer | Accepted | Refused |

The refusal says "Acquire the selected external item as evidence". No acquisition can
satisfy it, because a direct item read never counts as support. In a full dialog, the
host listed an earlier finding as `prior-partial-content`. The investigator read it and
selected it, and the run ended in a shortfall.

The accepted rule is that a later retry
[references retained addresses](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md)
and does not duplicate accepted effects. The plan also calls for
[reuse of an earlier item](../../../docs/plans/retained-judgments.md) on independent
support. Investigators would have to copy the finding, which loses its identity.

Allow selection of the inquiry's own earlier items, and check their original or
replacement citations on fresh support, as confirmation now does. The previous code
already checked the original citations.

#### 2. An unknown program record in a replacement citation is treated as repairable (low)

A replacement citing a nonexistent record produces the shortfall "Reacquire cited
program evidence" ([line 108](../../../src/lib/contributions/assessment-evidence.ts)).
An unrelated item from that submission was then retained. The same unknown record on a
submitted item is a structural error and retains nothing. The
[repair rules](../../../docs/decisions/assessment-execution.md#execution) call a dangling
reference structurally invalid. Reject unresolved records when parsing the replacement,
and keep the shortfall for real records not yet reacquired.

#### 3. Only one brief can be established per exchange (low)

`establish-brief` now records delivery of the new definition. The pending-delivery
[guard](../../../src/lib/contributions/dialog.ts) then refuses every later report, advice
or brief in that batch. A batch of two briefs and a note succeeded before and now
performs only the first. Nothing is lost, but a survey with many concerns spends one of
its 32 exchanges on each. Consider exempting the definition that the action itself
returns, or tell investigators about the limit.

### Observations that need no correction now

- **Following a report's link.** A later investigator sees the production and index of a
  `source-relevance` report, but no dialog tool turns them into the source. The ledger
  holds the information. The [slice 3 live trial](../../../docs/plans/retained-judgments.md#delivery)
  asks an investigator to follow this link, so slice 3 needs that route before the trial.
- **Still open from round 1.** A withdrawn exports use still returns automatically with a
  different finding. Investigators still have no tool for advisory history, or for what an
  adviser received. Eligibility still depends on literal operation names. These corrections
  did not touch any of them.

### Engineering guidelines

The corrections put state in suitable places. The delivery record names the assessment
that applied, support checks and the published basis share one list, and attribution
belongs to the assessment. This removes the parallel check behind round 1 finding 2.
Sending review changes only resolves the processing cost departure. I found no new
material departure.

### Method and verification performed

- Read the full source, test and documentation diff, and the governing passages behind
  each correction.
- `npm run check` passed. `npm test` passed all 797 tests on Node 26.13.0 at the reviewed
  target, with installed dependencies.
- Built the round 1 target outside the repository and ran the regression probes against
  both builds.
- Challenged citation replacement with unread, guidance-only and bare sources, an uncited
  peer item, another inquiry's item, an unselected item, duplicates and missing fields.
  All were refused.
- Checked a prior assessment that changed during a dialog, advice arriving just before
  submission, and support lost at submission. Each behaved as documented.
- Reran the round 1 authority probes. All were refused, with standing unchanged.

### Not verified

- No live inference or hosted instructions were exercised.
- I did not run `npm ci`, or test nested requests with a mismatched inquiry.
- For finding 7, my own retry script was faulty after the first rerun. It showed that the
  repeat ran again. That the repeat then succeeds rests on the new test.

### Gate

Finding 1 should be corrected before slice 3, because renewal work builds on the same
evidence check. Findings 2 and 3 can be corrected with it. The human decides whether the
gate is satisfied.
