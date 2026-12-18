# Establish and amend: round 2 findings

Record type: findings
Received: 2026-12-17
Reviewer: Claude Code (Claude Opus 5.5), independent session arranged by the human
Handoff: [2026-12-17-establish-and-amend-handoff.md](2026-12-17-establish-and-amend-handoff.md)
Round: 2
Reviewed target: `3d61dc04326c8a8c0cb02986eb257aa01a80928a` (corrections reviewed as `5c4a69e..3d61dc04`; original scope `f43678fe458c323d5c67728998e8a56096c1228d..3d61dc04326c8a8c0cb02986eb257aa01a80928a`)
Prior findings: [2026-12-17-establish-and-amend-round-1-findings.md](2026-12-17-establish-and-amend-round-1-findings.md)
Prior reviewed target: `473689eea757daf2f5b6a504f676f2e5443b1f6a`

## Returned findings

### Changes presented

Four commits follow the round 1 record:

- `eecd1f8` selects predefined method entries for dialog export evidence
  and method identification.
- `ce7176d` admits `contribution-dialog@35` in the bounded trial script.
- `08429b9` records the human's task clarification on controlled
  authorized revision.
- `3d61dc0` exercises competing revisions and exact reselection of distinct
  validated export findings.

### Method and verification

I read the entire correction diff, covering source, tests, audit,
architecture notes and the task follow-up. I checked it against round 1 and
the new clarification. All checks were offline, on Node v26.13.0, at
`3d61dc04`.

- `npm run check` exited 0 and `npm run build` succeeded.
- `git diff --check 5c4a69e 3d61dc04` was clean.
- The full suite, `node --test --test-concurrency=2 _build/test/*.test.js`,
  gave 631 passed, 0 failed, 0 skipped and 0 cancelled.
- I re-ran the round 1 probe scripts, which are outside the repository.
  - A dynamic attribute labelled `exports` no longer enters the
    `topic: 'exports'` scope, which went from 1 to 2 entries instead of 3.
    It projects to its allocated key.
  - A legacy topic publication `exports` still does enter that scope. The
    revised audit discloses this for general inventory.
  - The dialog now selects by the exact key.
  - All authority rejections from round 1 still hold, and the name-lookup
    results are unchanged.

### Disposition of round 1 findings

1. **Label grouping and dialog export evidence: resolved.**
   - `dialog.ts` uses `ledger.entries(subject, 'exports', 'current')`.
   - `attributeTarget` projects explicitly defined dynamic attributes to
     their key. Only `legacyTopic` definitions keep the label.
   - The new dialog test publishes both forms, each selecting the exact
     method members. It shows that only the current predefined entry is
     delivered or omitted.
   - What remains is legacy-topic grouping in general inventory, and the
     audit discloses it until Discover and deliver.
2. **Method-specific identification: resolved.**
   - With a method option, `identifications` now uses the predefined `name`
     key only. It returns nothing on an Entity without one, and
     `exports/content.ts` uses it again.
   - The new module test covers both a dynamic `name` concern and a legacy
     identification that reuse the discovery item.
   - Correction to my round 1 record: I wrote that my probe returned the
     agent's dynamic `name` entry (`itemType: module-identification`) as a
     method identification. That was wrong. At the old target such an
     entry projected to a topic, so the probe's single result was the
     predefined entry. The defect did exist for a legacy `identification`
     publication reusing the method item, under the old role-based filter.
     The new test covers that form, so the conclusion stands.
3. **Design question on authorized revision: settled by the human.**
   - The clarification keeps withdrawal and exact reselection of previously
     validated findings, and adds no new replacement authority.
   - `src/lib/contributions/method-authority.ts` is unchanged, so the
     authority boundary is as reviewed in round 1.
   - The new tests address the weakened coverage I noted:
     - **Native.** Three distinct compiler export claims are used. Both
       one-sided grants are rejected. Two competing supersessions each
       need both grants. The replacement items stay out of the narrow
       displacement support. Earlier captures stay exact. Withdrawing both
       does not reinstate the original, including after recomputation.
     - **Surface.** A controlled partial evaluation passes through the real
       adapter and ledger. A newly supplied copy of the body is rejected
       even under the grant. Reselection preserves qualifications and
       grounds, the replacement owner stays out of support, the prior
       capture stays exact, and recomputation changes nothing.
   - The audit states that the partial evaluation is test input.

### Actionable findings

None.

### Observations

- **The dialog test may not reach its delivery branch (nit).** In the
  ordinary case, the new dialog test accepts either outcome:
  `if (oversized || !page.retained.length)`. That case can pass through the
  omission branch, so it doesn't guarantee that the delivered-entries branch
  runs. The selection guarantee is still checked either way. I didn't
  confirm which branch this fixture takes.
- **A second evaluation basis adds a standing alternative.** The surface
  comparison records a second, partial evaluation basis. Its surface
  becomes another standing entry in the module's `exports` concern. That
  follows the existing one-surface-per-basis design rather than this
  change. Readers of the concern see both bases as alternatives.
- **Earlier residual risks are unchanged.** The round 1 points about the
  `sessionLedger` revision seam, trust in the adapters and unqualified
  definitions still apply. None was asked to change.

### Engineering guidelines

- The corrections are minimal and use the existing exact-key selectors.
- Version bumps are applied: `contributions@20` and `contribution-dialog@35`.
- Changed test expectations in `contributions.test.ts` follow from removing
  method identification on ledgers without a predefined `name` key. Those
  test ledgers use no host method schema. The tests now state that limit
  instead of asserting the old behavior.
- The new evidence uses real fixtures and adapters. The one controlled
  input is disclosed.
- I found no new departures.

### Recommendation

The round 1 findings are resolved and I found no new defects. Acceptance
and production authority at `3d61dc04` are ready for wider integration,
subject to your judgment of review sufficiency.
