# Integrated switch of slice 4: round 2 findings

Record type: findings
Received: 2027-01-02
Reviewer: Claude Opus 5.6 (Claude Code), in the session that produced round 1
Handoff: [Integrated review of the slice 4 switch](2027-01-02-integrated-switch-handoff.md)
Round: 2
Reviewed target: `7042a2ff07cd81437515754e54c31f8f3336c512` (corrections `0f86d441..7042a2ff07cd81437515754e54c31f8f3336c512`, within the full range `483041aa5cceacbb074606a1908887818a23337a..7042a2ff07cd81437515754e54c31f8f3336c512`)
Prior findings: [Round 1](2027-01-02-integrated-switch-round-1-claude-findings.md)
Prior reviewed target: `622dfb9e099bc4f024e779fde0d73fa04e31a76f`

## Returned findings

### Recommendation

**Ready for slice 5.** All five round 1 findings are corrected. I found no new defect that needs
correction first. The observations below are optional.

Removing the old rules changed 23 library source files and much of the test suite, so I read those
changes in full or in large part and repeated my round 1 checks. The maintenance rules behave as they
did before.

### Round 1 findings

| Finding | Status | What I checked |
| --- | --- | --- |
| 1. Investigators are not told how to record a name | Corrected | The six Architecture operations that can introduce attributes, and only those, now give the label, item type and body format. Following the format exactly, a scripted investigator's name was accepted and found by lookup. The format given for an unnamed Entity is also accepted. |
| 2. The superseded rules still ship | Corrected | The human directed removal in slice 4. I found no mode switch, old instructions or old submission schema left. A catalog with an undeclared operation is refused. |
| 3. Two kinds of citation error take two repairs | Corrected | My round 1 case now gets one refusal that lists both kinds. Correcting both is accepted with the default of one repair. |
| 4. Three statements are out of date | Corrected | All three match the code. |
| 5. Small gaps in test coverage | Corrected | See the mutation results below. |

### The removal

- **Publication rules are unchanged.** What remains is the maintained path, with its conditions taken
  out. I found no check that was lost with the old mode.
- **The migrated tests still test something.** In the files I read, tests that used to publish freely
  now publish as the maintaining inquiry and supply an assessment. Where the old rules allowed a
  second standing answer, the tests now assert that it is refused. Retired tests covered creating
  inquiries and pages during a submission, supplied output contracts and competing answers, none of
  which is allowed now.
- **Instruction tests use the production catalog.** This closes the gap that hid finding 1.

### Live evidence

I checked the local trial logs directly this time, not only the validation record. Requests 312 to
398 are continuous. Token totals, outcomes and versions match the record. All 87 requests used
exactly the current instructions and tools. They cover all 11 operations, including the two that
round 1 said had no live run on the final instructions.

The record is open about what the live runs do not show. No investigator chose to record a name, none
needed the combined citation repair, and none created a link. One assigned a tag. Scripted runs cover
those cases.

### Observations

None of these needs to hold the gate.

- **A placeholder field remains.** Every retained item, declaration and dynamic attribute still
  carries `acceptanceContract: null`, and the ledger still accepts the field in submissions only to
  refuse it ([`ledger.ts`](../../../src/lib/contributions/ledger.ts), line 1030). It no longer holds
  information. Remove it when those records next change.
- **One behavior was added along with the removal.** An investigator can now page through its own
  earlier answers, as review material only
  ([`dialog.ts`](../../../src/lib/contributions/dialog.ts), line 384). The hosted tools already
  described such a history page, so this fills a gap, and a test confirms that it gives no support.
  The contributions guide does not mention it.
- **Naming has no live evidence.** Slice 5 should watch whether investigators that introduce an Entity
  record a searchable name.

### Engineering guidelines

The departure reported in round 1 is resolved. Tests now run against the rules that ship, and the
ledger and dialog carry one set of rules. I found no new material departure.

### Verification performed

- `npm run check` and `npm test` passed on Node 26.13.0: 810 tests, no failures, none skipped.
- `git diff --check` is clean over the corrections.
- I repeated the round 1 scripted runs through the production application: naming and lookup, citation
  errors, interrupted and failed surveys, reuse and fresh work, and a survey waiting on an
  Architectural Survey whose result is confirmed, revised or fails. No Book text or identifiers
  reached the Architecture investigator. The interpretation comparison and the paged hosted review
  also passed again.
- I broke 20 rules, reports or instruction paragraphs one at a time in scratch copies. I ran the full
  suite for 19 and the Book tests for the survey change report. Tests caught 19, including all ten
  gaps from round 1's findings 2 and 5 and the new handling of mixed citations, undeclared operations
  and history paging. The other is the limit on
  which Book objects a focused investigation may change. As in round 1, it is redundant, because only
  the maintaining inquiry can change them, and removing that rule failed 11 tests. In the earlier runs
  two script tests also failed because my copies held the round 1 scripts. I did not count those.
- I made no provider requests. All temporary files stayed outside the repository.

### Not examined

- I read the migrated result, establishment and helper tests closely, and the removed parts of the
  Book foundation tests. I did not compare every other migrated test line by line.
- I did not run the trial or measurement scripts on their own. The test suite exercises the
  measurement and offline trial runners.
- The limits from round 1 on model behavior, guide quality, performance and large repositories still
  apply.
