# Integrated book organization review: round 6 Claude findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Integrated book organization review](2026-11-29-m5-integrated-handoff.md)
Round: 6
Reviewed target: `99fc2a2d00456f80d25be3959765f05014e26154` (changes since my round 2: `2b60b97..99fc2a2`)
Prior findings: [Round 5 Copilot](2026-11-29-m5-integrated-round-5-copilot-findings.md); also [round 3](2026-11-29-m5-integrated-round-3-findings.md) and [round 4](2026-11-29-m5-integrated-round-4-findings.md)
Prior reviewed target: `59c8be676e7fac503152a73185adfd01120520b6`

## Returned findings

### Scope and method

I reviewed every commit after my round-2 record:

- `1dd896f`: clarifies which evaluation evidence is current;
- `22faf82`: records round 3;
- `da65c61`: delivers nested exact selections at startup, dialog @25;
- `59c8be6`: records round 4;
- `170f573`: records the Copilot round 5;
- `99fc2a2`: the round-5 corrections, contributions @10 and dialog @26.

I read the complete source, script, test and documentation diffs for that range. I
read the round 3–5 findings, `m5-round-3-corrections.md` and
`m5-round-5-corrections.md`. I also reread the surrounding code:

- `ledger.memberAssociations` and `ledger.association`;
- `designatedItems`;
- the acceptance-time designation checks in `ledger.ts`;
- the shared invocation guard in `executor.ts`.

I spent no inference and attempted no browser inspection. The only repository change
is this record.

Two of my earlier misses should be stated plainly:

- Neither of my earlier rounds found the nested-selection startup gap (round 3 F1)
  or the Copilot round 5 issues F1, F2 and F4.
- In round 1 I described exact-input validation without examining startup delivery
  of nested membership.

That earlier verification was narrower than its wording implied.

### Verification performed

- **Checks pass.**
  - `npm run check` and `npm test` pass at the target: 573 tests, 0 failed, skipped
    or cancelled, in about 85 s. This run had loopback permitted. Neither of the
    transient failures disclosed in the round-3 corrections recurred.
  - `git diff --check 2b60b97 99fc2a2` reports only trailing whitespace inside the
    Copilot record's preserved table. That text is retrieved verbatim, so this is
    not a defect. Everything else is clean.
- **Nested exact selection (round 3 F1).**
  - `selectedAnswerUses` builds child-to-parent edges over the outer designation and
    its transitive member associations. It seeds from uses that directly contain the
    selected item and walks upward.
  - It returns only uses on a path to the item. Uses with the item as a direct
    member are acquired through `member`; intermediate and outer uses go through
    ordinary `association` acquisition.
  - This matches `capturePageAnswers`, which validates the item through the same
    transitive `designatedItems`. No acquisition contract is widened.
  - The outer designation stays in request parameters and identity.
- **Whole nested designation (round 5 F2).** Startup now acquires the outer use and
  every use from `memberAssociations`, which is deduplicated per input, each with
  `content: true`. That is the same set `designatedItems` uses to define the answer,
  so the supplied bodies and the fulfillment definition now agree.
  `memberAssociations` cannot reach a withdrawal, because members name associations
  only.
- **Retained self-destination (round 5 F1).**
  - On any add or supersede targeting a `page-situation` result, acceptance now
    walks the declaration's members across staged and retained uses. It rejects any
    `page-situation` item whose destinations include that result's origin page.
  - The check sits in the existing all-or-nothing validation pass and does not
    depend on who the producer is.
  - The regression covers direct and nested reuse, producers for either page, an
    unchanged position and designation count after rejection, and valid reuse for
    the other page.
  - I confirmed that a same-submission case also falls under the check, through
    `stagedItems`.
- **Subject-derived domain (round 5 F4).**
  - `inquiryDomain` is now the single rule, used by both `ledger.invoke` and the
    application guard. Context cannot promote an architecture inquiry to the book
    domain.
  - The guard passes `declaration?.domain ?? operation.domain`. Every captured
    catalog operation is registered as an investigation, and `domain` is a required
    field. The fallback therefore cannot recreate the throw path that the ledger's
    `'architecture'` default would hit.
- **Runner assertion (round 5 F3).**
  - `session.usage().calls` is compared numerically to 0, which is correct.
  - The archived live trials ran with the ineffective assertion. I therefore checked
    their archives separately. In all five archives (`m5-integrated/{initial,accounts,final}`
    and `m5-review-1/{ordering,refined}`) every provider request is attributed to a
    named stage, and the first request belongs to the first stage. No request is
    attributed to Session opening.
  - The "opening creates no inference" claim therefore holds for the retained
    evidence, without relying on the faulty assertion.
- **Documentation.**
  - The architecture section on startup and acceptance, and the `m5-integrated.md`
    preface, accurately describe @25/@26 and contributions @10.
  - They state that no live run exercised these versions.
  - The stray line break I noted in round 2 is fixed.

### Disposition of prior findings in this range

- **Round 3 F1, nested exact selection:** resolved, as above.
- **Round 5 F1–F4:** all resolved, as above. They were accepted without
  qualification, and I agree with that acceptance.

### Actionable findings

None.

### Non-defect observations

- **Possible duplicate delivery.**
  - A shared inner use is delivered once per input designation. If two supplied
    designations share inner uses, those uses are delivered once for each.
  - If an exact selected item is a direct member of several uses on its paths, its
    body is delivered once per direct route.
  - The corrections record documents this as preserving distinct qualified routes.
    It is correct but can add context cost for deep or widely shared membership,
    within the existing acquisition bounds.
- **No live run at @25/@26.** The changes are host-delivery and acceptance
  corrections that leave agent guidance unchanged. Controlled regressions through
  the real dialog and ledger are adequate evidence for them. The archived @22/@24
  live results remain evidence for organizing behaviour, not for the corrected
  nested delivery.
- **Engineering guidelines.** Round 4 assessed the implementation against them. I
  did not repeat that assessment beyond the code in this range, which follows the
  existing patterns: shared validation, atomic acceptance and acquisition through
  ordinary bounded tools.

### Unverified areas and residual limits

- **Browser layout.** It remains visually unverified; the human has accepted this
  limit.
- **Inherited areas.** I did not re-derive M1–M4 internals outside this range.
  Rounds 3–5 found real defects after my earlier clean round. My conclusion here
  rests on the code paths and regressions I read, not on general proof of the whole
  implementation.
- **Untested destinations.** No stub destination, page composition or reader
  navigation was tested.

### Gate recommendation

I have no remaining actionable findings at `99fc2a2`, and the corrections from rounds
3 and 5 are sound. I recommend that the human may treat the accumulated review as
sufficient for the final integrated gate. This is subject to the accepted
visual-check limit, the disclosed live-evaluation limits, and the budget increase
noted in round 2. Several reviewers found real defects after earlier clean rounds,
which the human may weigh when deciding whether a further independent pass is
warranted.
