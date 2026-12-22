Record type: findings
Received: 2026-12-21
Reviewer: Codex, independent local review
Handoff: [Integrated review](2026-12-21-integrated-handoff.md)
Round: 5
Reviewed target: `1665064fe8089b23223f6da9b8952761d7841552`
Prior findings: [Round 4](2026-12-21-integrated-round-4-codex-findings.md)
Prior reviewed target: `0f2ef158aaa5c2b9c521bf9c3146ce1ee8bb096c`

## Returned findings

**All four round 4 reproductions pass. I recommend one narrow reporting correction and a focused recheck before closure.** The remaining issue affects a permitted controlled repertoire. The default nested target, Architectural Survey, can publish only a final submission.

### 1. Low — A child that fails after publishing an answer reports partial retention on execution and reuse

[nested.ts, lines 59–71](../../../src/lib/contributions/nested.ts) sets `partialRetention` when the attempt has no recorded answers and the production has a visible item. [evaluation.ts, lines 85–92 and 139–142](../../../src/lib/contributions/evaluation.ts) records answers only for terminal acceptance. The new item lookup includes accepted intermediate publications even after failure. Together these rules classify an answer the child actually supplied as work without an answer.

I used a controlled catalog allowing Page Situation to request Book Survey. After initial qualifying coverage, I had Page Situation request a fresh survey followed by an ordinary request for the same survey. The fresh child published a valid intermediate coverage designation, received an acceptance receipt and then ended without a final submission. Both the execution and reuse reports returned `investigation-failure`, null fulfillment and `partialRetention: true`.

I opened the new designation from current inventory and the item listed by `partial-items`. Both owners identified the production in the two reports. The earlier qualifying survey had a separate designation. This isolates what the child supplied from what already stood.

| Intermediate publication | Child ends without final submission | Child submits a valid final report only |
| --- | --- | --- |
| Item with answer designation | true, expected false | false |
| Same item without designation | true | true |

The table shows the indicator on both execution and reuse. The [documented indicator](../../../docs/architecture/contributions.md#request-coordination) requires that the execution supplied no answer. [Accepted intermediate effects survive failure](../../../docs/plans/nested-investigations.md). A caller following the indicator can miss a usable answer even though the ledger retained it correctly.

Determine whether the execution supplied an answer from its own accepted publications, including intermediate designations, independently of how the dialog ended. Check the [existing attempt answer logic](../../../src/lib/contributions/outcomes.ts) when doing so. Keep the failure visible, preserve separate inventory acquisition and avoid counting earlier runs. Cover the four cases above on execution and reuse. This requires no expansion of the production repertoire.

### Corrections verified

- `5ed29f90` separates current request mode from invocation history and checks the subject kind before comparison. After fresh startup exhausted four tools, an ordinary retry completed with four and subsequent reuse spent zero. A malformed subject with an object-valued kind and null `toString` received an invalid-request decline. The next two calls in the batch executed and reused normally.
- `1665064f` associates scope limitations with their publications and allows bounded discovery of visible items from delivered production reports. I exercised contract shortfall, accepted undesignated work and a designated answer. In each case I acquired the item and a three-character excerpt after reuse. Both carried the distinct inability. The report and address lists contained neither producer text field, and the separate statement stayed out of the selected item. In the intermediate cases the earlier item's limitation survived both later failure and a different final limitation.

### Scope, verification and limits

I inspected both correction commits against the integrated implementation and the original [assignment](2026-12-21-integrated-handoff.md). I traced request parsing, startup, execution and reuse, ledger publication, report delivery, item pagination and selection support. I reviewed the corresponding tests, method and wire revisions, trial script and architecture changes. The separate current-mode input and shared publication lookup are proportionate changes. The remaining test gap is the interaction between accepted publication and unsuccessful termination.

On Node 26.13.0, `npm run check` and `npm test -- --test-concurrency=2` passed with local loopback available, 760 tests with no skips. The implementation diff from `43bd90d15589c98b8deef577b2f71d79f33e3658` passed `git diff --check`. I ran additional disposable scripted participants through real application Sessions. The failing assertion in the table is outside the repository suite.

I carried forward my round 4 assessment of the unchanged hosted evidence, authorship controls, continuity, spending and warning propagation. I did not repeat the trace aggregation or run paid inference. The recorded trials predate the revised delivery protocol. They support the provisional ceilings but do not establish the cost of the revised responses or the value of every warning. The human decides sufficiency at the review gate.
