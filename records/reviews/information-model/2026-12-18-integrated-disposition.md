Record type: disposition
Date: 2026-12-18
Task: [Information model and dependency tracking](../../tasks/2026-12-17-information-model.md)
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Findings: [Round 1](2026-12-18-integrated-round-1-findings.md), [round 2](2026-12-18-integrated-round-2-copilot-findings.md), [round 3](2026-12-18-integrated-round-3-codex-findings.md), [round 4](2026-12-18-integrated-round-4-codex-findings.md), [round 5](2026-12-18-integrated-round-5-claude-findings.md), [round 6](2026-12-18-integrated-round-6-claude-findings.md), [round 7](2026-12-18-integrated-round-7-claude-findings.md), [round 8](2026-12-18-integrated-round-8-copilot-findings.md), [round 9](2026-12-18-integrated-round-9-claude-findings.md)

# Information model across the unchanged-input Session

## Findings and dispositions

All eleven actionable findings were accepted. The human accepted the
first five rounds before requesting a bounded startup comparison.
Rounds 6 and 7 reviewed that change. Rounds 8 and 9 addressed name lookup.

- **Round 1, F1.** The [trial report](../../validation/information-model/complete-system.md)
  now distinguishes retained receipts and sampled statuses from observations
  of publications, rationale status and the outbound scan that the archive
  cannot substantiate. The directed examination requested a fresh listing
  of all 47 definitions from offset zero. It did not use the continuation.
- **Round 1, F2.** The identifying-content comment now describes the
  `name` label used by lookup. The former identification role has retired.
- **Round 2.** A failed component request could leave a supporting entry
  and disclosed displacements behind for direct callers. Member acquisition
  now rolls back the entire request, preserving earlier independent reads.
- **Round 3, 1.** An ordinary retry after interim survey coverage received
  the prior answer twice and could inherit a warning through itself. Both
  startup paths now recognize the same revisit. Explicit support, the
  first empty inventory and Page Situation's survey input remain distinct.
- **Round 3, 2.** Interpreted attributes bypassed checks specific to
  mechanical publication. The module identification and exports contracts
  now require each reference to resolve to the right claim family in the
  Session. Invalid submissions remain repairable without publishing a name
  or changing method authority.
- **Round 3, 3.** The trial arrangement now shows captured producing
  warnings alongside displayed changes and inconsistency judgments. A
  literal item from the same owner retains its own qualification.
- **Round 3, 4.** A single oversized address could hide the rest of an
  inventory. Both modes now disclose that omission and preserve the frozen
  continuation. The receipt identifies the scope and only delivered addresses.
- **Round 4.** When the last designation was withdrawn, the trial view
  omitted the qualifications of the changes in its history. The same
  arrangement now qualifies each historical supersession and withdrawal.
  A later change to a withdrawal premise warns on the later capture alone.
  Neither capture restores a displaced answer.
- **Round 6.** Independently expanded startup catalogues exceeded the
  dialog guard before dispatch for 45 crowded subjects. The human chose
  a provisional 96,000-character allowance for definition content shared
  across distinct Entities. Short pages release space for others. Even a
  page that cannot supply its first definition preserves structural context,
  catalogue support, the actual total and a frozen continuation from zero.
- **Round 8.** Narrower qualifications masked additional limitations from
  the owners of a declaration and its identifying item. Name lookup and
  subject resolution now capture both owners' qualifications separately
  and apply the lookup Domain to each independently.
- **Round 9.** A null owner qualification could mean absence or restricted
  access. Each owner now has a separate withholding flag. The flag depends
  only on access rights, so readers cannot infer whether a restricted
  owner supplied a qualification.

## Corrections and verification

| Round | Reviewer and exact target | Result |
| --- | --- | --- |
| 1 | Claude · `4b321f399dab4b01e767f95ee49f8f56552456b1` | `d42add5d` qualified the evidence and corrected terminology. 57 focused tests passed. |
| 2 | GitHub Copilot · `d42add5db9c595c6cf5a51768bae58f6daf10b45` | `4e3e9ab0` corrected rollback. 90 focused and 677 full-suite tests passed. |
| 3 | Codex · `4e3e9ab0b049ce0a8e21eac73e5436dc9173d350` | `a510db2f` addressed all four reproductions. 226 focused and 686 full-suite tests passed. |
| 4 | Codex · `a510db2f8da5e17a3b2e9b2ec6c1d22e22d6b1c9` | `11f93886` corrected historical disclosure. Six targeted checks, type checking and 687 full-suite tests passed. |
| 5 | Claude · `11f938861a537e65952c217b5d58648d6307f911` | Fresh review confirmed the last correction and found no actionable defect. Build, type checking, range whitespace checks and all 687 tests passed independently. |
| 6 | Claude · `1da82ae3356c94d35dd6be442b7c9e200acc9ab1` | `c6a293fb` corrected startup allocation. The 45-subject regression followed all 45 continuations. 98 focused and 692 full-suite tests passed. |
| 7 | Claude · `0ca9c6a10ef0916addfc0cff16bb559c522aec17` | Confirmed the allocation correction with independent probes and all 692 tests. No new defect. |
| 8 | GitHub Copilot · `3e79a2b467cebd25e717bf3abe57e2c8bd9b9548` | `cb0a9e66` restored both owner qualifications. 116 focused and 694 full-suite tests passed. |
| 9 | Claude · `cb0a9e66d01cde4ed1a7fd9b63bbda3cc776fce0` | Confirmed the round 8 correction and identified the disclosure ambiguity. After `4fc8e9b7`, the build, type check, 60 focused tests and all 695 offline tests passed. |

Copilot reported partial coverage in round 2. Round 3 independently checked both
earlier rounds' corrections. Round 4 verified the four round 3 cases.
All corrections received offline verification. The [hosted sample](../../validation/information-model/hosted-receipts.json)
covers `eb414553` and predates the corrections. Agent instructions stayed
unchanged. Receipts establish delivery and cannot establish reliance.
The separately authorized [crowded repeat](../../validation/information-model/crowded-startup.md)
tested `b3dcf6dc` on one subject before rounds 6–9. Subsequent verification
was offline. Round 9 checked the name-resolution correction only. The
implementing agent verified the final withholding flags without a further
independent round.

## Observations for planning

- Round 5 O1 identified the 32-entry startup default as a separate factor
  from establishment order. Definitions 46 and 47 fell outside the first
  page in both crowded runs. All 47 fit in one requested page. The
  examination also changed the question and operation. In the subsequent
  repeat with the original questions and operation, both investigations
  received all 47 definitions and revised existing concerns. The pair
  used ten requests versus six and more than twice the input tokens.
  One repeat cannot establish typical discovery rates or cost.
- Round 7 observed that allocation favors smaller definitions. A large
  first definition can be deferred. Later requests resend history and
  can still exhaust provider context. [Reassess the allowance](../../../docs/backlog.md#crowded-attribute-catalogues)
  on representative multi-Entity investigations.
- Round 5 O2 confirmed pool-wide local attribute keys. Revisit collisions if
  independently authored submissions ever share an atomic pool.
- Round 5 O3 noted overlapping withheld counts on an entry and its owner. Adding
  those counts can overstate hidden information. This predates the change.
- Round 5 O4 confirmed the need to reassess restricted-notice cost before larger
  or recursive workloads. Repeated reads can rescan assignments. The
  controlled measurements do not estimate the cost of recursive review.
- Shared inputs and supporting displacement grounds can give several
  judgments broad warnings. The direct characterization inherited extra
  routes through the grounds without additional distinct changes. The
  restricted comparisons used controlled readers of retained work.

## Gate conclusion

On 2026-12-18, after the round 9 correction, the human confirmed that the
accumulated review was sufficient and directed work to proceed. The final
review gate is satisfied. The [task follow-ups](../../tasks/2026-12-17-information-model.md#follow-ups)
retain automatic visible catalogue acquisition as support provisionally.
The [planning handoff](../../validation/information-model/crowded-startup.md#planning-handoff)
prioritizes the distinction between actual delivery and eligible evidence
for each assessment, especially in mixed survey publications.
