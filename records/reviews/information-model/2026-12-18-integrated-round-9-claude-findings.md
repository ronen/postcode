# Information model integrated review: findings

Record type: findings
Received: 2026-12-18
Reviewer: Claude (Opus 5.5), follow-up review requested by the human
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Round: 9
Reviewed target: `cb0a9e66d01cde4ed1a7fd9b63bbda3cc776fce0` (range `3e79a2b4..cb0a9e66`)
Prior findings: [Round 8 (Copilot)](2026-12-18-integrated-round-8-copilot-findings.md)
Prior reviewed target: `3e79a2b467cebd25e717bf3abe57e2c8bd9b9548`

## Returned findings

At the human's direction, this round covers the correction of the round 8
Copilot finding. The human asked me to verify:

- preservation of the declaration, item and both owner qualifications;
- independent Domain filtering for each owner;
- historical matches and immutable resolution snapshots;
- regression coverage, and any adjacent qualification omissions in the
  name-resolution path.

**Recommendation: the round 8 finding is resolved.** One low-severity
disclosure gap remains, described below. It does not block closure, and
the human can decide whether to correct it now or record it.

### Verified

1. **All four qualifications are preserved.** `lookupName` now builds each
   match from retained records at lookup time. Each match carries:

   - `qualification`: the declaration's own qualification, falling back
     to the visible owner's;
   - `itemQualification`: the item's own qualification, falling back to
     the visible item owner's;
   - `ownerQualification` and `itemOwnerQualification`, kept separately,
     so owner limitations remain available alongside the narrower ones.

   The index no longer stores qualification snapshots. This is consistent,
   because every value comes from records that cannot change.
2. **Each owner is filtered by Domain independently.** Each owner is
   checked against the lookup Domain on its own. Book readers see all.
   Architecture readers get `null` for any Book owner. Filtering an owner
   never hides the narrower qualification, and the fallback never discloses
   a Book owner's qualification. Acceptance already guarantees both:
   - an Architecture declaration cannot select Book content (`compatible`);
   - an item or declaration accepted under another Domain must carry its
     own qualification (lines 878 and 1128 of `ledger.ts`).

   The new test covers three cases: a Book source, Book naming, and both.
   A Book-domain entry is excluded from Architecture lookup, and no
   `Private` text appears in the restricted result.
3. **Historical matches and snapshots behave correctly.** With
   `history: true`, displaced matches keep all four qualifications with
   their current standing. The earlier `resolveSubjects` snapshot is frozen
   and still shows `standing` after the withdrawal. The new regression
   checks that the resolution's `identifications` equal `lookupName`'s
   matches, and that the later resolution is frozen. The method version
   was bumped to `contributions@25`, so resolutions that include the new
   fields are versioned separately.
4. **The regressions are meaningful.** The new subject-resolution test
   asserts separate owner fields with distinct limitations. It would fail
   against the previous code, which had no owner fields. The architecture
   documentation matches the behavior.

### Low: a withheld Book owner qualification cannot be told apart from an owner with no qualification

For an Architecture reader, `ownerQualification` and
`itemOwnerQualification` are `null` both when a Book owner's qualification
is withheld and when a visible owner has none. In a probe, an Architecture
investigram without its own qualification named an Entity through a
qualified declaration and a qualified item. Lookup returned `null` for
both owner fields. This is the same value the round 8 test expects for a
withheld Book owner.

Owner qualification is optional whenever each item and declaration carries
its own, so both states occur in practice. Elsewhere,
`ProductionHandle.#owner` reports such withholding explicitly ("Book-domain
owner qualification … withheld"). The [acquisition
decision](../../../docs/decisions/attribute-acquisition.md#attribute-catalogue)
asks for truthful scope without revealing hidden information. The cost
is small: nothing leaks, and the narrower qualifications are always present.
But a name match could lead a reader to assume no further limitations
apply. A flag or a withheld note per owner, without content, would close
the gap.

### Other adjacent checks

- **Historical displacement grounds.** A historical match exposes the
  displacing addresses through `standing.displacedBy`. It does not capture
  the displacement's grounds or qualification. Those addresses are exact
  and immutable, and remain available through ordinary access. This was
  true before the correction and is outside it. I note it only because
  resolution snapshots show "historical/displaced" without that context.
- **No exposure through module and group matching.** Mechanical module
  and group matches in `resolveSubjects` take no contribution
  qualifications, so this path exposes nothing further.

### Verification and limits

- On Node 26.13.0, `npm run build` and `npm run check` passed. The
  book-foundation, subject-resolution and attribute-acquisition suites
  passed 59 of 59. `npm test` passed **694 tests, 0 failures, 0 skipped
  or cancelled**. `git diff --check` over the range is clean.
- The probe was a scratch test under `_build/test/` and was removed.
- This round was offline, with no live inference. I did not re-review
  anything outside the range.
