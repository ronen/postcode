Record type: findings
Received: 2026-12-18
Reviewer: Codex (follow-up review requested by the human)
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Round: 4
Reviewed target: `a510db2f8da5e17a3b2e9b2ec6c1d22e22d6b1c9`
Prior findings: [Round 3](2026-12-18-integrated-round-3-codex-findings.md)
Prior reviewed target: `4e3e9ab0b049ce0a8e21eac73e5436dc9173d350`

## Returned findings

**I recommend one further correction before closure.** All four round 3
reproductions now pass. A related case still hides the qualification of
the judgment that removed the last answer.

### Medium impact in the structured trial view — last answer withdrawn

The [new warning logic](../../../scripts/structured-accounts/support/answers.ts#L98)
runs inside the loop over standing alternatives. When there are none,
[the view copies the history directly](../../../scripts/structured-accounts/support/answers.ts#L151).
That history includes grounds text and exact addresses. The declaration
qualification, owner qualification and producing warning are in
[captured support](../../../src/lib/contributions/answers.ts#L100) and
never reach this display.

I used the real Session setup from the contribution answer tests. I added
an independent collection entry P and a sole result designation E. X read
P and withdrew E with grounds `X grounds`, an owner limitation `X_LIMIT`
and a declaration limitation `GROUND_LIMIT`. I selected the answer, withdrew
P independently, selected again and arranged both retained Projections.
X's producing cause count went from zero to one and the Projection ID
changed. Both `noCurrentAnswer` values were identical, showed the grounds
without either limitation and had no accompanying notice. A reader cannot
tell that the basis for the withdrawal now merits reconsideration.

The [last-designation rule](../../../docs/decisions/qualified-answers-over-contributions.md#lens-answers-and-engine-selection)
requires qualified grounds, and [visible qualification](../../../docs/decisions/qualified-answers-over-contributions.md#visible-qualification-and-historical-navigation)
applies to the information displayed. Arrange each historical change from
the captured declaration and owner using the same qualification logic as
for a displaced member. Test that both captures show the two limitations,
only the later one warns on X, and neither restores E. The existing
[application case](../../../test/contribution-application.test.ts#L611)
checks only that the no-current-answer view exists.

### Corrections verified

- **Survey retry.** With the application catalogue, interim coverage and
  communication failure, ordinary and explicit fresh retries both supplied
  the prior scope, designation and item only for historical review. Neither
  produced a cause immediately or after a later addition. The regression
  tests also preserve independent supporting reads, first empty scope and
  Page Situation support.
- **Claim references.** I replayed both unknown-handle submissions through
  the hosted codec and Session ledger. Both failed at claim validation and
  name lookup stayed empty. Tests cover wrong family, wrong record kind,
  foreign Session and valid reuse. Provider authority remains separate.
- **Displayed judgments.** The new test covers a withdrawn member of a
  standing answer, inconsistency grounds, literal content from the same
  owner and a frozen earlier capture. It passes. The finding above concerns
  a separate path where the designation itself was withdrawn.
- **Inventory recovery.** Current and historical tests passed at both
  limits. I also passed a prior-answer history with oversized addresses
  at offsets 0, 2 and 4 through the offline hosted codec. Each omission
  stayed explicit. Historical review reached both ordinary addresses,
  excluded a later publication and terminated at the last omission.

### Scope, engineering and verification

I reviewed the correction from the previous target through `a510db2f` in
the integrated range beginning at `f43678fe458c323d5c67728998e8a56096c1228d`.
I inspected the implementation, trial renderer, method versions, documentation
and test changes, ran the original scenarios and varied the history and
presentation cases. The shared revisit condition and validation at the
content contract address the earlier engineering concerns. The remaining
display issue is a consequence of applying qualification in only one branch.

Build, type checking, range whitespace checks, 204 focused tests (the
handoff set plus contribution answers) and all 686 tests passed under Node
26.13.0 with local loopback for authentication. Verification was offline.
The earlier integrated assessment of dependency routes, restricted notices
and provisional catalogue retention stands. The archived hosted runs used
`eb414553` and do not exercise the latest corrections. I did not repeat
live inference or performance measurements.
