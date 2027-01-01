# Advisory and assessment before status and renewal: findings

Record type: findings
Received: 2026-12-26
Reviewer: Claude Opus 5.6 (Claude Code), independent agent session arranged by the human
Handoff: [Advisory and assessment before status and renewal](2026-12-26-advisory-and-assessment-handoff.md)
Round: 1
Reviewed target: `7cb6d4a9a95825ebf687376efdbdff41b69a7c57` (diff range `ea7c8240554e6c340f487bceccbad8608ced6d72..7cb6d4a9a95825ebf687376efdbdff41b69a7c57`)

## Returned findings

### Recommendation

**Correct and review again before slice 3.** The authority, whole-review and
atomicity rules held under every challenge I tried. The problems are in the
evidence boundary and in the dialog path that slice 3 will use. Findings 1 to 3
matter most: an execution can stay open forever, a consumer can publish on
support that has since changed, and common judgments cannot be confirmed.

I reproduced each finding against the built target. Points that rest on reading alone say so.
[Architectural constraints](../../../docs/architectural-constraints.md) also state the rules
behind findings 2, 3, 4 and 7, under retained contributions, agent access and evaluation.

### Actionable findings

#### 1. Reading program evidence and then advising in one batch leaves the execution open (high)

Independent actions wait for pending deliveries, but the guard in
[`dialog.ts:811`](../../../src/lib/contributions/dialog.ts) counts only
contribution deliveries. Program evidence is tracked separately, so it passes.
The accepted action then calls `retainInputs`, which includes that undelivered
evidence. If the run stops before the next dispatch, `discard(undelivered)` at
line 829 throws inside the error handler.

- One batch that read modules and then advised on its own support failed with
  `Cannot discard inputs retained by an accepted submission`. The expected result
  is a stop for lost support. The advisory survived, but no concluded production
  was recorded. A work note followed by the tool limit fails the same way.
- The handle is never closed, so the inquiry stays active. Its earlier assessment
  was unavailable as support, and remained so after a later successful fresh run.
- Without the independent action, the same run stops normally and the support
  stays available.

Include pending program evidence in the guard. Also make sure a failure during
cleanup still closes the handle.

#### 2. Support read through an entry misses a later change to its assessment (high)

`checkSupport` in [`execution-journal.ts`](../../../src/lib/contributions/execution-journal.ts)
compares assessment identity only for `acquireAssessment` receipts. For support
delivered by the `entry`, `member` or `designations` routes, `checkEntry` asks
only whether the entry still stands in an eligible current assessment.

I had B acquire A's entry. A then confirmed the entry with different grounds and
an added limitation, and B published a claim citing it.

| B's route | Result |
| --- | --- |
| `acquireAssessment` | Refused: "Previously delivered support needs reassessment" |
| `association` or `member` | Accepted, with a supporting edge to the superseded assessment |

These routes also omit the assessment's own scope, grounds and limitations, so B
never saw the qualification that changed. The [refresh rules](../../../docs/decisions/assessment-execution.md#refresh)
require a stop or a refresh here. Treat every supporting entry delivery as a
receipt for the assessment that applied at the time.

#### 3. Confirmation fails for common citations and cannot change them (high)

[`assessment-evidence.ts`](../../../src/lib/contributions/assessment-evidence.ts)
rechecks the original citations on confirmation. Two cases have no way through.

- **Local citations.** An answer selects item X, and X or its grounds cite item Y
  from the same submission. Confirmation fails with "Acquire cited material as
  eligible evidence". Only directly selected items count as reaffirmed. The
  maintainer cannot acquire Y as support from its own active inquiry, and reading
  Y as a bare item does not count.
- **Replaced sources.** In [step 3 of the worked case](../../../docs/plans/retained-judgments.md#worked-case)
  F confirms D while replacing its citation of a₀ with a₁. I ran that sequence and
  confirmation was refused. `AssessmentProposal` has no field for adding, removing
  or replacing a citation, and the assessment does not retain attribution.

The maintainer must revise an unchanged judgment, which gives its consumers work.
That defeats the renewal slice 3 is meant to demonstrate. The
[citation](../../../docs/decisions/evidence-and-guidance.md#citations) and
[confirmation](../../../docs/decisions/inquiry-settlement.md#renewal) decisions
require both cases. The handoff does not list this as remaining work.

#### 4. `source-relevance` cannot identify program evidence, and agents never see the index (medium)

The report takes an index into `handle.deliveries`. Source, module and orientation
reads are not in that list, and no dialog response discloses an index.

The application trial shows the effect. Its report says acquisition 0 is where
"Project orientation identifies candidate modules". In my run of a nearly identical
survey contract, delivery 0 was the discovery listing for tags. The host accepted the
mismatch. The `acquisitions` field of `book-survey` reports uses the same index.

The slice 3 live trial asks an investigator to follow such a link. Give each
delivered acquisition, including program evidence, a stable address that the agent
receives. Correct the trial's report as well.

#### 5. A survey cannot advise on an assessed focus through the dialog (medium)

The `assessment` tool always requests support ([`dialog.ts:407`](../../../src/lib/contributions/dialog.ts)).
Focus judgments are guidance only for surveys, so the read is refused, and advice on
the assessed brief is then refused for lack of a receipt. The [survey run](../../../docs/decisions/book-organization-maintenance.md#survey-run)
depends on this step. From reading, no other dialog tool fills the gap, and a maintainer
that needs to see a downstream judgment and its path has the same problem.

The ledger supports the guidance role, so the gap is in the dialog. The host should
choose the role from the contract. A smaller gap: the `establish-brief` response
shows the definition and binding but records no delivery, so advice fails until the
agent requests the same definition again.

#### 6. Omitting the assessment lets a guidance-only citation survive repair fallback (medium)

When the proposal is missing, `prepare` returns early and
[`ledger.ts:1552`](../../../src/lib/contributions/ledger.ts) skips the evidence check.
Nothing is then marked as withheld.

| Submission citing an item seen only as guidance | Retained after the shortfall |
| --- | --- |
| With an assessment | The independent item only |
| Without an assessment | Both, including the unsupported claim |

The decision says never to retain a claim with an unsupported citation
[as if delivery occurred](../../../docs/decisions/assessment-execution.md#execution).
Check citations whether or not an assessment was supplied.

#### 7. A stop for lost support is reused after the support settles (medium)

The dialog reports this stop as `investigation-failure`, which
[`isReusableOutcome`](../../../src/lib/contributions/outcomes.ts) treats as reusable.
B advised A and stopped. A then disposed of the advice and settled. An ordinary
request for B returned the old failure without running, while a fresh request
succeeded. The [failure rules](../../../docs/decisions/assessment-execution.md#failure)
say such a stop creates no reusable failure and needs its own reason. That reason,
`automatic-settlement-not-implemented`, appears nowhere in `src`.

#### 8. The full review is sent again on every exchange (medium)

[`dialog.ts:740`](../../../src/lib/contributions/dialog.ts) rebuilds and resends all
review material each time, and records new deliveries for it. I measured one answer
with 300-character items over 20 exchanges, excluding all other traffic.

| Selected items | Review characters | Recorded deliveries |
| --- | --- | --- |
| 10 | 0.58 million | 240 |
| 50 | 2.54 million | 1,040 |
| 200 | 9.87 million | 4,040 |

The dialog limit is 2 million characters and 32 calls. At 50 items the review alone
would exhaust it after about 15 exchanges, by calculation from these figures. This departs from the
[processing cost guideline](../../../dev/engineering-guidelines.md#processing-cost),
and I found no recorded rationale. It would also distort the slice 3 capacity
measurements. Send the full review once, then only changes such as new advisories.

### What held

These results combine my probes with the existing tests, which I read and ran. My probes
covered the authority attempts, the concurrent run and the ancestry cases.

- **Authority.** I tried a swapped member, another inquiry's entry, a move between
  subjects, an addition beside a standing use, an ungranted policy, an agent acting on
  a method use and a forged handle. All were refused and standing was unchanged.
  Finding producer, organizing policy, inquiry and evaluation stay separately recorded.
- **Whole review.** Missing bindings, members and dispositions block publication. A
  concurrent run with a stale review was refused, then succeeded after a new review.
- **Atomicity.** Failed bundled advice leaves nothing, and replay creates one advisory.
  Independent reports and advice survive failure.
- **Ancestry.** An uncited read of an entry makes the consumer downstream. A bare item
  cannot ground a citation. Active inquiries are unavailable as support.
- **Registration.** Briefs and pages bind their focus and characterization before any
  answer. A survey cannot supply either answer. I found no superseded organizing
  permission that a maintained Session can still use.

### Observations that need no correction now

- Round 2 of the previous review asked whether a withdrawn exports use should need
  more than a new, different pass to return. `organizingUse` still adds one
  automatically. The decision remains open.
- Review material gives the maintainer an advisory's acquisition index, but not what
  the sender received or what was omitted. Advisory history has no dialog tool. Both
  are required by the [advisory decision](../../../docs/decisions/reassessment-advisories.md).
- Eligibility in `ExecutionJournal` depends on literal operation names. The decision
  describes a Book function classified by contract. Slice 4 adds contracts, so it would
  be safer to declare the function there.
- Mechanical families other than identification, exports and dependencies are left
  unassessed. The validation record discloses this.

### Method and verification performed

- Read the full source and test diff, the plan, the six governing decisions, the task
  record, the previous disposition and round-2 findings, and the slice 2 validation record.
- Searched the core concepts, constraints and application specification for the rules on
  maintenance, advice, settlement and reports, and read those passages.
- `npm run check` passed. `npm test` passed all 792 tests on Node 26.13.0. The checkout
  was at the handoff commit, which adds only the handoff to the target. I used the
  installed dependencies and did not run `npm ci`.
- Ran separate probe scripts outside the repository against the built target. They used
  the ledger, the evaluator and the application with scripted investigators. No tracked
  file was changed.

### Not verified

- No live inference or hosted instructions were exercised.
- I read the nested request's inquiry selection check but did not challenge it with a
  mismatched inquiry. I also did not probe dependency passes beyond the existing tests.
- I did not read the core concepts, constraints and application specification in full.
- The review cost figures come from synthetic content. They show growth, not typical size.

### Gate

I recommend another round after correction. Findings 1 to 5 affect paths that slice 3
exercises directly. Findings 6 to 8 are smaller, but 7 and 8 would distort its results.
If any part of finding 3 was meant for slice 3, the human should confirm that and the
plan should say so.
