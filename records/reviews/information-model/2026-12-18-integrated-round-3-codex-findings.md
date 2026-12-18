Record type: findings
Received: 2026-12-18
Reviewer: Codex (independent session arranged by the human)
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Round: 3
Reviewed target: `4e3e9ab0b049ce0a8e21eac73e5436dc9173d350`
Prior findings: [Round 2](2026-12-18-integrated-round-2-copilot-findings.md), [Round 1](2026-12-18-integrated-round-1-findings.md)
Prior reviewed target: `d42add5db9c595c6cf5a51768bae58f6daf10b45`

## Returned findings

**Request changes before closing the integrated gate.** I reviewed the full
`codex/information-model` change from `f43678fe458c323d5c67728998e8a56096c1228d`
through the target above. I compared the implementation and changed tests
with the [plan](../../../docs/plans/information-model.md), decisions and
[clarifications](../../tasks/2026-12-17-information-model.md#follow-ups),
traced the retained examples and ran independent offline probes. I checked
earlier reports after forming my findings. I would prioritize the retry
and reference defects. The display issue affects a trial surface and the
paging issue requires an unusually large key.

Round 1 reviewed `4b321f399dab4b01e767f95ee49f8f56552456b1`.
`d42add5d` narrowed the trial claims and corrected the name lookup comment.
The current target wraps member acquisition in rollback, including automatic
grounds when a later component check fails. The two added tests exercise
that failure. I found both rounds' specific concerns addressed.

### 1. An ordinary Book Survey retry acquires its prior answer twice, giving it a supporting role

In [dialog startup](../../../src/lib/contributions/dialog.ts#L555), prior
answers trigger historical review even without `fresh`. The
[compact startup check](../../../src/lib/contributions/dialog.ts#L593)
suppresses the same survey's supporting delivery only for explicit fresh runs.

Using `contributionEvaluation`, the application catalogue and a scripted
agent, I accepted intermediate coverage, then returned a communication
failure. The interim answer stood and the ordinary retry ran again.
With no tool requests, its receipts contained the same scope, designation
and item first for review and then for support. Adding coverage immediately
gave the new answer its own addition as a producing cause through the
interim answer's earlier empty inventory (`through-entry` and `value`).
A subsequent addition raised the count to two. In a matching explicit
fresh retry both counts were zero.

The derivation follows the receipts. The host violates the
[prior-answer role](../../../docs/decisions/attribute-acquisition.md#delivery-roles).
Use the same revisit condition in both paths. Test both retries and preserve
the first ordinary empty inventory, Page Situation's survey input and
separate supporting reads.

### 2. Unknown module claim handles survive acceptance on dynamic attributes

The [codec](../../../src/lib/investigation/openai/contribution-protocol.ts#L175)
recognizes claim references. The [module item contracts](../../../src/lib/contributions/modules.ts#L31)
check strings, leaving resolution to validation specific to method findings.
The new [name index](../../../src/lib/contributions/ledger.ts#L1171) also
consumes these items on interpreted attributes.

I passed a submission through the codec and a real `sessionLedger` with
an agentic producer. On a new queue I defined a concern labelled `name`
with item type `module-identification` and selected a local item with name
`NotFromProgram`, claim `made-up`, handle `q` and provenance `test`.
The audit showed null resolution. Acceptance stored
`invalid-investigator-reference:made-up`, absent from the store. Name
lookup returned the name with origin `system-under-study`. The interpretation
qualification survived and no reserved key was written. I reproduced the
same dangling reference with `module-exports` in `exports[0]`.

This inherited validation gap reaches the new dynamic entry path. Enforce
[typed body reference integrity](../../../docs/architecture/contributions.md#contributions-and-declarations)
independently of target. Check Session and claim kind, reject unresolved
references for bounded repair and test valid reuse alongside wrong-kind
and unknown handles.

### 3. The structured trial hides a warning on displayed withdrawal grounds

The [arranger](../../../scripts/structured-accounts/support/answers.ts#L93)
removed owner warnings generally and restores warnings for selected uses
and bearer uses. [Displayed changes](../../../scripts/structured-accounts/support/answers.ts#L116)
lose the qualification of their own judgment.

I added independent collection entries E and P. Producer X acquired P and
withdrew E. An answer selected the already displaced E by exact address
without a supporting read. I captured and arranged the answer, withdrew P
independently and captured again. The Projection identity changed and X's
captured producing causes rose from zero to one. Answer membership correctly
stayed clear. Both views displayed `withdraw: X grounds` with no warning.

Show the captured warning alongside X's grounds under
[visible qualification](../../../docs/decisions/qualified-answers-over-contributions.md#visible-qualification-and-historical-navigation).
Keep the original capture unchanged and avoid transferring that warning to
literal content or the answer. Check inconsistency judgments using the same
helper. This reproduction concerns the structured trial renderer.

### 4. One oversized address blocks the rest of an inventory

[Paging](../../../src/lib/contributions/acquisition.ts#L59) admits an
oversized first locator. The [dialog bound](../../../src/lib/contributions/dialog.ts#L250)
then discards the entire response including the continuation. I accepted
two collection entries with declaration keys of 60,001 characters and
`short`, in that order. Through `conductDialog`, limits 1 and 32 both
returned only an unavailable response (60,902 characters for current,
60,901 for history against 60,000). Only the startup catalogue receipt
remained. Retrying a single entry per page cannot reach the second address.

Rollback is correct for total omission. Supply a bounded omission with a
frozen continuation as for part recovery, preserving requested scope and
recording only addresses actually delivered. Test both inventory modes
across a later publication. Never truncate an address into another key.

### Integrated evidence and engineering assessment

- I traced provider ownership, checks on both ends of revision, authorized
  reselection, partial and full module results, withdrawal, recomputation
  and an independent challenge. I found no transfer of method authority,
  surviving implicit Entity target or topic alias, or material weakening
  in the replacement tests I inspected.
- Publication cutoffs, fixed examination, independent reads, repair and
  partial retention are covered by the focused cases. Cycle and traversal
  tests exercise completed results cached by position, with open production
  status recomputed. The [reported](../../validation/information-model/complete-system.md)
  33,536 rows over 128 repeated open reads warrant monitoring if dialogs
  grow. I did not repeat the benchmark. The main engineering concerns are
  duplicated role decisions and missing boundary validation above. I found
  no human direction authorizing those departures.
- I independently varied whether two mixed answers remained standing or
  were superseded together before withdrawing their separate Book premises.
  Architecture readers opening neither, one or both saw restricted counts
  of 0/2/2 standing and 0/1/2 displaced. The unseen sibling mattered while
  standing. Notices named only acquired answers. Visible supersession
  remained separate. Focused tests also cover withheld routes and timing.
- I checked all 335 [receipts](../../validation/information-model/hosted-receipts.json)
  against the 16 attempt counts. At position 25 both guided characterizations
  had zero membership causes. Each had four producing changes from the same
  survey. Both assignments and the broad focus revision had 11 routes each,
  coverage 20. Earlier characterizations supplied support, prior coverage
  supplied review, and earlier judgments had acquired the node inventories.
  At 28 the direct assessment had zero membership causes and three producing
  changes, the description and two assignments, with 13 routes apiece.
  Automatic grounds for the two revised definitions shared a focus producer
  and added one inherited route per change alongside independent reads.
  These broad warnings follow the rules. Checking assignment consistency
  seems more useful than revisiting both descriptions for a coverage edit.
- I recommend retaining automatic catalogue acquisition provisionally.
  Both crowded attempts received 32 of 47 definitions, left the continuation
  unused and received only the `use` entry. The directed examination kept
  its fixed subject separate from supporting reads and requested all 47
  from offset zero, then six definitions, six inventories and ten supporting
  entries. This shows recoverability. The changed operation and wording
  leave ordinary discovery reliability unresolved.

### Verification and limits

Build, the handoff's 185 focused tests, type checking and range whitespace
checks passed. The initial sandboxed Node 22 run failed five authentication
fixtures with loopback and native module compatibility issues. With Node
26.13.0 and local loopback, all 20 authentication tests and the full 677
tests passed. I repeated the probes on Node 26. No live inference was run.
The hosted evidence is from `eb414553`. The only subsequent changes under
`src` are the comment and rollback described above. Receipts establish
delivery. I could not independently reconstruct all
authored and repaired submissions, infer reliance, verify hosted usage or
recover intermediate status from end-of-operation snapshots.
