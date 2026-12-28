# Advisory effects during slice 4: findings

Record type: findings
Received: 2026-12-28
Reviewer: Claude Opus 5.6 (Claude Code), independent agent session arranged by the human
Handoff: [Advisory effects during slice 4](2026-12-27-advisory-effects-handoff.md)
Round: 1
Reviewed target: `6de852f5f089e5efa9a8db1f9650b42aa9900501` (diff range `a167baad94278cbc8d182c06da2082f7b58ead7b..6de852f5f089e5efa9a8db1f9650b42aa9900501`)

## Returned findings

### Recommendation

**Continue the coordinated migration, and correct findings 1 and 2 before supported
contracts depend on these actions.** I found no way to gain authority over another
inquiry's judgment, lose accepted advice or register a single advisory twice. The defects
are at the edges: some legitimate objections are refused, and some accepted actions are
reported to the investigator as failures. The corrections look contained. Finding 1 changes
what authorizes advice, so include it in the Book migration review.

### Actionable findings

#### 1. Some objections the decision permits are refused, and partial receipts are never disclosed (medium)

[`prepare`](../../../src/lib/contributions/execution-journal.ts) (line 494) accepts only a
receipt from the `assessment` tool whose target is identical to the advisory's target. The
[advisory decision](../../../docs/decisions/reassessment-advisories.md#advisories) requires
that an exact entry was received through its assessment, and says an excerpt can suffice.

| What the sender received | Advice on the exact entry |
| --- | --- |
| The entry, read by its own address | Accepted |
| The same entry in full, by reading its whole attribute | Refused |
| An excerpt, using `member` on the entry, with the assessment attached | Refused |

- **Large judgments cannot be questioned.** With a 71,600-character item, the full read
  exceeds the 60,000-character response limit. The excerpt succeeds, but advice on either
  the entry or the attribute is then refused. The plan's
  [cancellation control](../../../docs/plans/retained-judgments.md#validation)
  requires this objection to be accepted.
- **The survey preview has the same gap.** A Local Book Survey received a characterization's
  answer entry in its startup preview. Its advice on that entry was refused until it read
  the entry again by address.
- **The new `receipt.excerpts` field is always empty for these receipts.** The `assessment`
  tool delivers whole items or nothing. Omitted entry members are not disclosed either. In
  my probe the preview left out one member, and the advisory recorded `excerpts: []`.

Accept a receipt that delivered the entry through its assessment, including by excerpt.
Record what was omitted. Keep the stricter rule for objections to a whole collection.

#### 2. Accepted reports and briefs can be reported as failures (medium)

The target fixes this for advice: an accepted advisory is acknowledged even when echoing its
text would exceed the response limit. The same problem remains for `execution-report` and
`establish-brief` ([`dialog.ts:441`](../../../src/lib/contributions/dialog.ts)).

I submitted a 70,000-character work note and got "Response omitted … Nothing was delivered".
The note had been accepted. Sending it again, as that message invites, left two notes. The
same steps with a long brief description registered two focuses. Registrations are permanent
in the Session, so the second focus remains as a duplicate inquiry.

This was already possible at the baseline. It belongs here because the review concerns
duplicate obligations from accepted actions. Apply the compact acknowledgment to every
independent action, or limit the text before accepting it.

#### 3. Link inspection reports complete coverage while neighbors are unassessed (low to medium)

The [Book decision](../../../docs/decisions/book-organization-maintenance.md#relationships)
requires inspection to preserve unassessed nodes. With three pages and no characterization
run, inspecting one endpoint returned `total: 0, complete: true` and nothing about the
unassessed pages. A listed link also does not say that its other endpoint is unassessed. A
surveyor cannot tell "no links" from "nobody has looked".

`nodes-by-tag` has a related gap: from reading, it returns assignment addresses without the
qualification or status now supplied for links. If this is planned for the Book migration,
record it there.

#### 4. History presents unrelated changes as the result of an objection (low)

[`history`](../../../src/lib/contributions/execution-journal.ts) (line 243) attaches every
change in the disposing assessment to every advisory it answered. I had one assessment accept
one objection and reject another. Both entries listed the same change. A later investigator
could conclude that the rejected objection was adopted. Label these as changes made in that
assessment, or let the maintainer identify which changes answer which advisory.

#### 5. The Local Book Survey gets the smaller resource limits (low)

[`operationBounds`](../../../src/lib/investigation/bounds.ts) still names only `book-survey`
and `page-situation`. The local survey therefore gets 180 seconds and 96 tool requests, while
the global survey gets 480 seconds and 128. I found no stated reason for the difference, and it
would distort the live trials. Use `isBookSurvey` here, or record the intended limit.

### What held

| Area | Result |
| --- | --- |
| Combined request | Registration failure prevents evaluation. A mismatched recipient, an operation outside the repertoire and an active caller are each refused, and the advice survives exactly once. |
| Stops after registration | A local limit, exhaustion of the shared allowance, an interruption and loss of support all leave one advisory. No evaluation starts after a limit or loss of support. |
| Nested survey | Previews are guidance. The local survey can advise the suspended caller and cannot re-enter it. The caller receives the advice when it resumes. |
| Late advice | Advice arriving during submission is delivered first and uses no repair. A composer already under way cannot publish past a new placement notice. |
| Bundled advice | The tag and advice stand or fall together. The reference must resolve to a retained tag or one from the same author. |
| Placement notices | Rejected and unrepaired proposals generate none. A repaired proposal generates one per page. AccountNodes, Architecture pages and confirmations generate none. |
| Moved links | Old and new pages are each advised once. A link must include its owner. The earlier map stays unchanged. |
| History | Continuation works within one publication, and an advisory from another inquiry is refused as a starting point. |

### Observations that need no correction now

- Moving a link by withdrawing one entry and adding another in the same publication advises
  the shared page twice. Superseding it advises the page once. The plan defines only the
  replacement case. Production notification policy should decide this.
- A mismatched recipient is reported as `invalid-request`. The investigator is not told that
  the advice and the request named different inquiries.
- Requesting advisory history for an unknown inquiry returns an empty history. So does an
  Architecture request about a Book inquiry. Neither says that anything is wrong or restricted.
- Twenty 3,000-character objections exceed the response limit at the default page size. A
  smaller `limit` works, but the error does not suggest it.
- Building the map recalculates settlement for each attribute of each inspected object. For
  80 pages and 640 links that was 2,880 calculations in about 220 ms. This is acceptable now
  and easy to reduce later.

### Engineering guidelines

The startup preview is separated from the dialog, placement recipients are derived in one
function, and one relationship collection replaces the shared object. These are good
boundaries. I found no material departure that needs human direction.

Finding 5 shows the cost of one existing choice. Survey behavior is still selected by literal
operation names in several places, and one was missed. Earlier reviews raised this. The switch
adds and renames operations, so it is the right time to declare the Book function on the
contract.

### Method and verification performed

- Read the full source, test and documentation diff, the task record, the plan, and the
  advisory decision. Read the relevant parts of the Book, execution and evidence decisions and
  of the earlier reviews.
- `npm run check` passed. `npm test` passed all 829 tests with no skips on Node 26.13.0, using
  installed dependencies. That run includes the four focused files, which I did not run
  separately. The checkout was at the handoff commit, which adds only the handoff.
- Ran separate probes outside the repository against the built target, using the ledger, the
  dialog and the application with scripted investigators. The results in findings 1 to 5 come
  from these probes except where marked as reading.
- Changed no repository file other than this record.

### Not verified

- No live inference was run and no provider request was sent. Whether investigators recover
  from a refused objection, or resend an accepted report, is a judgment from the responses.
- The shared allowance probe used a substitute budget that stopped at the chosen point.
- I checked the tag, moved-link, AccountNode, Architecture and local-limit cases by reading and
  running the existing tests, not with separate probes.
- I did not read the maintenance decision, application specification, core concepts or
  architectural constraints for this round.
- I did not run `npm ci` or test concurrent application requests.

### Gate

Nothing here undermines the approach or calls for stopping slice 4. Findings 1 and 2 should be
corrected before the supported contracts switch. Findings 3 to 5 can be resolved within the
Book migration. The human decides whether the gate is satisfied.
