# Integrated book organization review: round 7 Claude findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Integrated book organization review](2026-11-29-m5-integrated-handoff.md)
Round: 7
Reviewed target: `b496c552874849dc04d8e868f60df72bff2ee2ab` (changes since my round 6: `5694ecd..b496c55`)
Prior findings: [Round 6 Claude](2026-11-29-m5-integrated-round-6-claude-findings.md)
Prior reviewed target: `99fc2a2d00456f80d25be3959765f05014e26154`

## Returned findings

### Scope and method

I reviewed both commits after my round-6 record:

- `01ff5e8`: the human's task follow-up directing a narrow fix for the round-6
  duplicate-delivery observation;
- `b496c55`: the fix, dialog @27.

I read the complete diff: `dialog.ts`, `identity.ts`, the trial-runner method
allowance, the four new regressions, the architecture paragraph, the
`m5-integrated.md` preface and `m5-round-6-corrections.md`. I also reread the
surrounding startup code in `conductDialog`: subject acquisition, the existing
`initial` deduplication and the `contribution` acquisition path.

I spent no inference and attempted no browser inspection. The only repository change
is this record.

### Verification performed

- **Checks pass.**
  - `npm run check` and `npm test` pass at the target: 577 tests, 0 failed, skipped
    or cancelled, in about 84 s, with loopback permitted.
  - `git diff --check 5694ecd b496c55` is clean.
- **The fix matches the human direction.**
  - Page-situation startup keeps one set of keys across the whole supplied answer
    collection. Each key is `canonical(request)` over the complete `ContributionTool`
    request, which `identity.ts` serializes with stable key order.
  - The key therefore covers tool kind, association route, selected item and options.
    Metadata-only `association`, `association` with `content: true` and `member`
    stay distinct, as do different routes to the same item. Deduplication is by
    request, not content identity, as directed.
  - A duplicate is skipped before `contribution()` is called. It therefore adds no
    response, work entry, exposure or bound check, and the first occurrence keeps
    the ordinary acquisition path unchanged.
  - Request parameters, and so outer answer identity, are untouched. Delivered uses
    carry their own membership.
  - The scope is local to the startup loop. Later agent tool requests and the
    existing subject-level `initial` map are unaffected. Page-situation subjects
    name the page, so they do not overlap with answer acquisitions.
- **The regressions cover the direction.**
  - Two outer answers share a `bridge` → `inner` chain, and `right` adds a distinct
    `contrast` route to the same item.
  - Four modes: whole, selected, mixed and bounded. Each asserts exactly one work
    entry per expected request: 5, or 10 for mixed.
  - They check membership, grounds, owner, use and item qualifications, and
    standing for every delivered use. They also check that both distinct direct
    routes (`inner`, `contrast`) deliver the body, and that `other` is delivered only
    for whole answers.
  - Recorded deliveries match the responses actually delivered.
  - In the bounded case, the withheld `member` requests are recorded once each, as
    unavailable, with no contributions and no exposure.
  - The corrections record reports the pre-fix counts: 7 instead of 5, and 14
    instead of 10 for mixed. Those match the duplication I described in round 6.
- **Method identity and documentation.**
  - The dialog method is @27, and the trial runner accepts it. Contributions remain
    @10. Guidance and schemas are unchanged.
  - The architecture paragraph and the corrections record describe the behaviour
    and its limits accurately. They state that no live @27 run was performed.

### Disposition of the round-6 observation

**Possible duplicate delivery: resolved under human direction.** Identical startup
acquisitions across answers are now delivered once. The second part of my
observation is retained deliberately: an item reached as a direct member of distinct
uses is still delivered once per route. The direction asked to keep distinct
qualified uses, and I agree that this is the correct boundary.

### Actionable findings

None.

### Non-defect observations

- **No live run at @27.** This is a host-side startup change that leaves guidance
  unchanged. Controlled regressions through the public application are adequate
  evidence for it, consistent with my round-6 assessment of @25/@26.
- **Test runtime.** The corrections record reports about 140 s for the suite with
  concurrency 2. My default `npm test` run took about 84 s. This is an environment
  difference only.

### Unverified areas and residual limits

- **Browser layout.** It remains visually unverified; the human has accepted this
  limit.
- **Inherited areas.** I did not re-derive anything outside this range. My round-6
  limits still apply.
- **Untested destinations.** No stub destination, page composition or reader
  navigation was tested.

### Gate recommendation

I have no actionable findings at `b496c55`. The change is narrow, matches the human
direction and is covered by focused regressions. I recommend that the human may
treat the accumulated review as sufficient for the final integrated gate. This is
subject to the same limits as round 6: the accepted visual-check limit, the
disclosed live-evaluation limits and the budget increase noted in round 2.
