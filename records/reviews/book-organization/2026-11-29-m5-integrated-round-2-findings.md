# Integrated book organization review: round 2 findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Integrated book organization review](2026-11-29-m5-integrated-handoff.md)
Round: 2
Reviewed target: `829f511d3b2ecd68bda78105404e03bdd1c18850` (corrections `d5bb0af..829f511`)
Prior findings: [Round 1](2026-11-29-m5-integrated-round-1-findings.md)
Prior reviewed target: `422d582cd5aaff822f839f0f3d465f84586b22b9`

## Returned findings

### Scope and method

I reviewed the three correction commits:

- `d219115` addresses the evaluation-record gaps and the qualification Presentation;
- `7e5f0d2` records the human's direction on finding 2 and on the browser-check limit;
- `829f511` adds rationale-ordering guidance and two bounded live evaluations.

I read the following in full:

- the source diff, which is guidance @23/@24 in `book-organizing.ts` and the method
  bump in `identity.ts`;
- the renderer, archiver and test diffs;
- the architecture and runner-guide edits;
- the task follow-up;
- the revised `m5-integrated.md`;
- `m5-round-1-corrections.md`.

From the new `m5-review-1/{ordering,refined}` archives I traced, per turn:

- every `register-inquiry` and submission;
- the wire-reference bindings for each rationale registration;
- the accepted-submission receipts;
- request and token accounting.

I compared the regenerated `final/exposed-fields.json` against the round-1 version
and checked the shared-qualification anchors in all five HTML files.

I made no inference, and I attempted no browser inspection because the human has
accepted that limit. The only repository change is this record.

### Verification performed

- **Checks pass.**
  - `npm run check` and `npm test` pass at the target: 567 tests, 0 failed, skipped
    or cancelled, in about 83 s.
  - `git diff --check d5bb0af 829f511` is clean.
- **Code changes are confined.**
  - The only `src/` changes are the guidance text appended to the shared organizing
    instructions and the dialog method bump to `@24`.
  - No acceptance, gate, ledger or access code changed, so the round-1 mechanism
    analysis still applies.
- **Accounting reconciles.**
  - The `ordering` run (@23) is ordinals 58–88: 31 requests and 1,800,260 tokens.
  - The `refined` run (@24) is ordinals 89–119: 31 requests and 1,882,207 tokens.
  - All requests have status `response`.
  - Together with round 1's 2,432,620 tokens, the total is 6,115,087 over 119
    contiguous requests, matching the record.
  - The archiver derives `requestCap` from the budget adjustment: 120 for the run
    starting at 58 and 140 for the run starting at 89. This is correct for these
    archives.
- **The @24 ordering claims are confirmed against the archive.**
  - Request 98 is an interim survey submission carrying three Architectural Survey
    items. Its receipt is delivered before request 99.
  - Request 99 registers an `organizing-rationale` inquiry whose 12 subject handles
    bind to 5 book-nodes, 3 book-tags and 4 book-relationships.
  - Request 102 retains the rationale and the coverage.
  - In page-situation, request 110 submits the relationship. Request 111 registers a
    rationale over 2 book-nodes, the new relationship and one tag, and request 112
    retains it.
  - The fresh survey registers no inquiry; its only submission is request 119.
- **The @23 redundancy is honestly recorded.** The `ordering` archive shows the third
  rationale registration (request 85, two subjects) that the corrections record
  identifies as unnecessary.
- **Presentation @2 preserves meaning.**
  - Between the round-1 and current `final/exposed-fields.json`, the distinct sets of
    qualification limitations (54), grounds (25), status references (4) and producers
    (3) are identical.
  - The per-capture status counts are unchanged (46/35/17 producing, 60/20/1
    declaring). Only the label changed, to "at this capture".
  - The only removed field values are the per-assertion qualification-kind labels,
    now shown once under "Whole producing-account qualification".
  - In all five HTML files every `#owner-N` link resolves to exactly one anchor, with
    no duplicates.
  - The new test covers both cases: distinct owners whose text is identical, and a
    status change between captures.
- **Evaluation-record corrections are accurate.**
  - The new "Missed connections" section covers each round-1 example.
  - The rationale chronology now names requests 37 and 38.
  - The situation-stage malformed requests at request 13 are added.
  - The human-output assessment acknowledges the mixed investigram.

### Disposition of round-1 findings

1. **Missed connections: resolved.** The section is specific and does not claim that
   later composition will fill the gaps. The refined run adds its own
   missed-connection analysis.
2. **Rationale ordering: resolved under human direction.**
   - The chronology is corrected.
   - The @24 guidance is general rather than Cockatiel-specific, and it preserves
     exact subject-set identity.
   - The live result shows rationale registered only after receipts. It also shows
     a separate inquiry used for the new placement, with no redundant fresh-survey
     account.
   - The @23 overproduction that motivated @24 stays visible.
3. **Shared producing-account qualification: resolved in the Presentation.** The
   underlying mixed composition is retained unchanged and acknowledged. Production
   guidance was not changed for this finding, which is a defensible choice: the
   ledger permits mixed investigrams, and the Presentation now separates the scopes.
4. **Initial repair narrative: resolved.**

### Actionable findings

None.

### Non-defect observations

- **The ceiling was raised.** After the @23 run nearly exhausted the original
  120-request ceiling, the implementing agent raised it to 140 and ran a second full
  flow.
  - This was disclosed before dispatch and recorded as a budget adjustment.
  - No prior reservation was reset, and 21 requests remained unused.
  - The human's direction asked for "another bounded live evaluation" in the
    singular. The second run followed directly from the first failing the direction's
    own restraint criterion, so I consider it within that direction.
  - The ceiling increase was the implementing agent's own estimate, not a recorded
    human decision. The human may wish to acknowledge it explicitly when deciding the
    gate.
- **The restraint evidence is a single sample.** The @24 fresh survey's restraint and
  the page-situation's one four-object rationale are one sample each.
  - Page-situation producing a rationale for a single new relationship is defensible
    under "consequential". It also supports the @24 boundary only weakly, since a
    routine placement could equally rely on local grounds.
  - The record correctly says the account counts are not a quota or an adequacy
    guarantee.
- **Cost grew.** The refined survey used 14 requests and about 1.18 M input tokens,
  against 10 requests and about 0.69 M at @22, partly because of the extra
  receipt-then-register turn. The map differs too: 5 pages instead of 6, with a new
  bulkhead/timeout/fallback contrast. As the record says, this is a different live
  choice, not a controlled comparison.
- **Evidence layout.** The `m5-integrated/final` directory is now the corrected @22
  flow, while the current target's guidance (@24) is exercised in
  `m5-review-1/refined`. The new preface in `m5-integrated.md` states this. The
  completion matrix and the 566-test figure in that file describe the earlier target.
  A reader needs the corrections record for the current state, which is acceptable
  but worth keeping in mind for the PR description.
- **Account investigations at @24.** Their method identity is now `@24`, while the
  direct-account evidence is at `@21`. Account guidance is again unchanged, and this
  is disclosed.
- **Cosmetic.** `m5-integrated.md` line 108 has a stray line break ("Startup also")
  left by the insertion.

### Unverified areas and residual limits

- **Browser layout.** It remains visually unverified; the human has accepted this
  limit.
- **Inherited areas.** I did not re-derive the M1–M4 internals. No mechanism code
  changed since round 1.
- **Sampled prose.** I did not read every field of the refined trial's prose. I
  confirmed the ordering, subject sets and registration counts mechanically, and
  relied on the record's semantic reading of the refined rationale's content.
- **Untested destinations.** No stub destination was evaluated, and no page
  composition or reader navigation was tested.

### Gate recommendation

All round-1 findings are resolved, and I have no new actionable findings. The
integrated result at `829f511` meets the plan for the behaviour and evidence I
examined. I recommend that the human treat the review as clean for the final
integrated gate. Before giving completion and integration direction, the human may
wish to acknowledge the self-estimated budget increase to 140 requests.
