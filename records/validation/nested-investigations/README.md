# Independent surveys during Book work

21 December 2026 · [Task](../../tasks/2026-12-21-nested-investigations.md) · [Method](method.md) · [Application sequence](application.md) · [Controlled changes](controls.md) · [Selected deliveries and publications](samples.json) · [Trace](trace.json)

**Independent authorship worked on this project. It was expensive.**
Both organizers received and used an architectural account before
finishing. A Book change reached all seven relevant Book judgments and
none of the three earlier survey answers or their readers. The complete
application sequence took 51 calls and 3.11 million input tokens. One
answered page and five prospective questions appeared on the final map.
The independent assessments were useful for deciding which questions to
ask. An unanswered destination still leaves its reader with work to do.

## Assessment against the [success criteria](../../../docs/plans/nested-investigations.md#success)

1. **Controlled cases and continuity.** TypeScript checking and all
   749 tests passed. The [coordination](../../reviews/nested-investigations/2026-12-21-coordination-disposition.md)
   and [organizer](../../reviews/nested-investigations/2026-12-21-organizers-disposition.md)
   records describe the corrections and regression checks.
   The real application sequence exercised ordinary reuse and fresh
   coverage. The separate account client exercised Architectural Survey,
   a controlled organizer and Organizing Focus. Node Characterization
   succeeded on a separate retry after an individual time limit. The
   combined four-stage account sequence did not finish in one Session.
   Shared stops and reuse of individual stops, cancellation, invalidation, active
   recursion, nested reuse, atomic authority failures and the full range
   of displacement and partial outcomes rely on controlled tests.
2. **Live use.** The empty-book organizer received a qualified project
   account at call 18 and applied it to the map at 20. Page Situation
   received a five-module comparison at 38 and placed the exact question
   at 41. In the second Session it recovered an oversized prior at 83
   and used the disagreement at 88. See the [paired excerpts](samples.json)
   and [publication sequence](application.md).
3. **Separation.** Both organizers saw the changed focus scope. Neither
   a new Book focus nor the Book report reached Architecture as a
   reconsideration warning. Three later survey registrations each
   affected Page Situation alone at registration time.
   The [separate execution effects](controls.md)
   show why warnings can still appear on otherwise independent work.
4. **Factual support, navigation, cost and loss.** Subjects alone elicited
   useful architectural distinctions in both the project and selected
   sets. They did not guarantee coverage of the intended edge case. A
   fresh investigation correctly challenged the cancellation guarantee
   after seeing it in prior history. The Book author reported the conflict
   without removing the bad answer. Recovering the earlier claim took
   extra reads. In the trial version, later Book investigators could
   not discover the report by reading either item. We verified the
   [disclosure correction](controls.md#disputed-items) with controlled
   tests. The warning counts and elapsed times below matter for users.
   We have no measure of savings on subsequent maintenance.

## Cost of each execution

Tools are explicit information requests. Wall and active time are seconds.
Active time is reported only on budgeted attempts. The parent wall column
includes the child. Totals count that interval once. See the [trace](trace.json)
for call numbers, dispositions, guard spending, deliveries and file paths.
Cached tokens are a subset of input.

| Stage / execution | Calls | Tools | Input | Cached | Output | Wall | Active | Repairs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| survey / Architecture | 10 | 42 | 839,903 | 456,192 | 3,986 | 104.0 | 104.0 | 0 |
| survey / book-survey | 11 | 22 | 504,155 | 299,392 | 8,020 | 276.7 | 172.3 | 0 |
| local / state-behavior | 3 | 6 | 50,679 | 17,024 | 2,385 | 49.6 | — | 0 |
| situation / Architecture | 5 | 18 | 210,733 | 64,384 | 3,102 | 73.4 | 73.4 | 0 |
| situation / page-situation | 13 | 61 | 1,015,441 | 597,504 | 8,372 | 266.7 | 192.9 | 0 |
| fresh-survey / book-survey | 9 | 46 | 488,265 | 238,464 | 4,275 | 109.8 | 109.8 | 0 |
| **Application** | 51 | 195 | 3,109,176 | 1,672,960 | 30,140 | 702.8 | — | 0 |
| book / Architecture | 4 | 16 | 158,225 | 60,672 | 2,862 | 64.6 | 64.6 | 0 |
| book / book-survey | 14 | 34 | 678,296 | 403,968 | 9,639 | 272.6 | 207.7 | 0 |
| situation / Architecture | 6 | 22 | 201,651 | 66,048 | 2,994 | 69.9 | 69.9 | 0 |
| situation / page-situation | 12 | 58 | 813,807 | 508,288 | 6,814 | 286.3 | 216.0 | 0 |
| bulkhead-policy / Architecture | 3 | 15 | 85,020 | 47,104 | 2,143 | 51.0 | — | 0 |
| timeout-policy / Architecture | 4 | 15 | 141,592 | 32,000 | 2,274 | 54.0 | — | 0 |
| circuit-breaker-policy / Architecture | 4 | 13 | 144,538 | 32,256 | 2,451 | 55.1 | — | 0 |
| **Controls** | 47 | 173 | 2,223,129 | 1,150,336 | 29,177 | 719.0 | — | 0 |
| architecture / Architecture | 4 | 17 | 124,786 | 33,280 | 2,222 | 55.9 | — | 0 |
| organizer / Architecture | 8 | 45 | 731,554 | 442,368 | 4,573 | 114.1 | 114.1 | 0 |
| organizer / trial-organizer | 8 | 28 | 147,363 | 94,208 | 2,847 | 185.7 | 71.2 | 0 |
| focus / organizing-focus | 7 | 43 | 177,788 | 110,720 | 3,782 | 94.5 | — | 0 |
| node / elapsed stop | 1 | 7 | 10,477 | 3,840 | 225 | 19614.5 | — | 0 |
| **Direct client** | 28 | 140 | 1,191,968 | 684,416 | 13,649 | 19950.6 | — | 0 |
| retry / node-characterization | 10 | 32 | 442,990 | 166,656 | 3,857 | 106.9 | — | 0 |
| **All investigations** | 136 | 540 | 6,967,263 | 3,674,368 | 76,823 | 21479.4 | — | 0 |

All 136 investigation requests returned provider usage and matched the
attempts and reservation ledger. One compatibility check added 4,310
input and 19 output tokens, for **137 of 180 requests**, 6,971,573 input
and 76,842 output. No transport retry or submission repair occurred.
The separate node attempt is included. All 19 investigation executions
except the individual elapsed stop ended in acceptance. Tool failures
and omitted responses required recovery within some successful dialogs.
Reported tokens include repeated history and do not identify charges.

The two application organizers including children spent 21 and 18 calls,
68 and 96 guarded tools, 1,652,054 and 1,446,622 characters, 75 and 102
steps and 277.8 and 267.8 seconds of their respective request allowances.
The fresh survey spent 9 calls, 57 guarded tools, 856,514 characters,
60 steps and 110.9 seconds. These clocks include host work outside the
attempt. The internal clients retain attempt counters and lack the
application's end-to-end WorkReport.

<a id="elapsed-stop"></a>
## Validation clients and the elapsed stop

The account runner's direct retry-module survey fulfilled its contract.
The controlled organizer requested a project survey at 104, got its
report at 113 and received its complete qualified entry at 115. At 116
it added a Cancellation boundaries tag and focus grounded in retry,
timeout and queue admission. The organizer checked the receipt and
finished at 119. Call 123 of the direct Focus reassessment received the
project finding. At 126 it withdrew the provisional hierarchy and
superseded the seeded rationale. It distinguished two perspectives
without assuming that interactions contained responsibilities.

The Node Characterization starting with call 127 reached the individual
600-second guard after one call. Provider timestamps span about four
seconds. The attempt clock recorded 19,614.5 seconds. The host power log
shows 19,610 seconds of idle sleep starting on 21 December at 15:07:24
EST, just after the provider completed its response. The timing and
duration make host sleep the very likely cause of the gap. The
[integrated review](../../reviews/nested-investigations/2026-12-21-integrated-round-1-claude-findings.md) identified this match.
A second check of `pmset -g log` confirmed the interval. We did not
reproduce the sleep.

The [individual guard](../../../src/lib/contributions/dialog.ts) and
[shared clock](../../../src/lib/investigation/request-budget.ts) both
use `performance.now()`, which appears to have advanced during sleep on
this host. A sleeping host could exhaust an organizer's 1,200-second
shared allowance without any additional calls. Unpublished work could
be lost. Accepted work remains available in a valid Session.

The returned seven information requests count as explicit requests.
No follow-up delivery or proposed submission was observed. The runner
saved the failed result and stopped before writing the final retained-ledger
export. The archive still rendered the four stage results. The earlier
designations were accepted before this stop. We cannot measure reasoning
that was never submitted. Keep this sample in elapsed totals and exclude
it from claims about normal latency.

The new node-only Session completed in ten calls using the unchanged
individual limit. It described and labeled the responsibilities question,
changed its assignment to State, withdrew the provisional hierarchy
and superseded the seeded characterization. Its initial map lacked the
prior live changes. This exercises direct reassessment on a retained
seed. Reassessment after the specific live Focus revision remains
unverified. The retry overlapped the offline regression suite.

## Stopping and retained work

Each of the four broad requests that called a child did so before its
first publication. None exhausted its allowance. Both Book Surveys
established qualifying coverage. One published an interim designation
before most of its editorial work and explicitly replaced it. Page
Situation preserved the prerequisite in both cases. All three ordinary
application repeats selected the same inquiry with zero new calls.
The fresh survey opened a new conversation and changed two judgments
without another nested execution. No live stop prevented another
publication and no demonstrable completed work was lost. Unsubmitted
intent is unknown. This sample does not estimate repeated exhaustion risk.

## Comparison and limits

| Work on the same Cockatiel revision | Calls | Explicit tools | Input | Output | Seconds |
| --- | ---: | ---: | ---: | ---: | ---: |
| Earlier ordinary survey | 8 | 35 | 525,280 | 8,825 | 214 |
| Earlier delegated survey | 19 | 64 | 1,013,491 | 12,104 | 304 |
| Initial assessments with supplied Book work | 23 | 92 | 1,081,960 | 24,394 | 538 |
| Initial assessments with delegated Book work | 56 | 240 | 2,724,226 | 32,258 | 1,450 |
| Current empty-book survey including child | 21 | 64 | 1,344,058 | 12,006 | 277 |
| Information model, first four-stage sequence | 23 | — | 1,215,818 | 19,059 | 438 |
| Information model, guided four-stage sequence | 28 | — | 1,565,691 | 31,804 | 676 |
| Current four-stage sequence | 51 | 195 | 3,109,176 | 30,140 | 703 |

Seconds use outer attempt time once. Earlier evaluator calls are excluded.
The [information model](../information-model/complete-system.md#hosted-cost-and-verification)
reports contribution receipts, which cannot recover comparable tool totals.
The [initial assessments](../initial-assessments/README.md) delegated arm
includes an unexplained 620-second gap. All three earlier studies used
gpt-5.6-sol. Instructions, lead handling, guards, registration, common
status and startup changed. The current Page Situation specifically asks
for cross-policy help. These are different amounts of work at the same
revision. The observed costs cannot isolate a model or policy effect.

* The [delegation comparison](../survey-delegation/README.md) traded the
  ordinary map's named mechanism routes for a broad synthesis and weak
  lookup. This survey keeps the broad synthesis and a named breaker
  contrast. Retry still takes interpretation until Page Situation adds a
  named comparison. The project survey spent about 33% more input than
  the earlier delegated pair with the same explicit tool count. The
  organizer read five files on its own, all duplicated. The earlier
  delegate read none itself and asked earlier with a lead.
* Supplied assessments previously produced five questions and more
  direct routes into retry and cancellation. Delegating the Book work
  produced three questions and incomplete recovery of four oversized
  returns. Here a shared first submission ties descriptions, two tag
  definitions and placements to the same judgments. It preserves the
  ability to read selected independent work. The later cross-policy
  question is useful for finding cancellation but still needs an answer.
  No human tried these routes. The interpretation of usefulness here is
  mine, without a blinded comparison.
* The information model sequences supplied Architecture inside Book.
  Their feedback through empty coverage and later revisions predated
  the startup change in `611fd94f`. Here, the explicit inventory
  reintroduced one of those dependencies. Page Situation still takes
  coverage as support. Comparing only its parent would miss its child
  and would hide how the new Entity attributes reached older material.
  This sequence read 39 file bodies across 20 distinct paths. Nearly
  every step after the first survey revisited existing evidence or
  judgments. The fresh survey updated the guide without rereading source.

<a id="review-decision"></a>
## Decision to proceed to integrated review

The [human decision](../../tasks/2026-12-21-nested-investigations.md#follow-ups)
is to retain the adopted authorship and budget rules and proceed to
integrated review without revising the governing decisions. The Book-only
change left independent accounts and readers unaffected, and the organizer
could investigate and report a specific dispute. Those benefits justify
retaining the design. **Whether they justify its ongoing operational cost
remains an open empirical question.**

The application sequence used more than twice the input of the first
information model sequence. The model and scope differed, so this comparison
cannot attribute the increase to independent authorship alone. No request
exhausted its shared budget. The direct node attempt hit a separate
individual elapsed-time limit.

### Two concerns for follow-up

* **Duplicated source exploration.** In the [application sequence](application.md),
  the independent investigators read all five files Book Survey read and
  all four files Page Situation read. The [second Session](trace.json)
  showed overlap on six of six and one of two files respectively. Its
  organizer also checked a retry test that the investigator had not read.
  The trace groups files by execution. Recording the call number of
  each delivery would separate exploration before the nested request
  from reads after the account arrived. Measure which repeated reads
  help check a disputed claim and which could be avoided by consulting
  the account first. Preserve independent authorship and each producer's
  own evidence requirements. File overlap alone cannot measure avoidable
  spending.
* **Potentially low-value warnings through legitimate Architecture
  dependencies.** In the [registration controls](controls.md), registering
  the bulkhead question left both retry readers unaffected. Investigating
  it then produced five mechanical additions that reached each reader
  through the retry inventory and standing alternatives. These changes
  said little about cancellation during the wait. When planning how to
  reassess a flagged judgment, examine how often following such warnings
  changes the judgment or its qualifications and how much work those
  checks require.

## Implementation recommendation

Retain the shared ceiling and active-chain check. Separate dimensions
protect against long waits, many small steps and large repeated histories.
There was no observed need for a caller reserve. The active-chain check
cannot detect a succession of completed requests that make no progress.
Distinguishing that case from a useful fresh comparison would require
comparing changed state and outstanding work. None of the observed repeats
established a need for that mechanism. No later capability is selected here.
