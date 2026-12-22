# Independent architectural authorship and nested investigations: findings

Record type: findings
Received: 2026-12-21
Reviewer: Claude Opus 5.6 (Claude Code session, human-arranged independent review)
Handoff: [Independent architectural authorship and nested investigations](2026-12-21-integrated-handoff.md)
Round: 2
Reviewed target: `c6ebeb5bc9656f5f4784ff3d6eedf42369a5f344`
Prior findings: [Round 1](2026-12-21-integrated-round-1-claude-findings.md)
Prior reviewed target: `4bc0a8dfdea5e0738c0298b318fbba6585512d14`

## Returned findings

### Recommendation

F1 and F2 are resolved, and I have no open findings. From this review's
perspective the implementation and evidence are sufficient to close the
task, subject to the human's decision on the review gate.

### Scope and method

I reviewed `ce9ddb30..c6ebeb5b`, which contains two commits:

- `9dc4d0b6` discloses inconsistency reports on exact items (F1).
- `c6ebeb5b` records the probable host sleep (F2).

I read the full diff and the surrounding delivery code. I reran my
round-1 Session probes, extended for this correction, outside the
repository. I used no hosted inference and changed nothing in the
repository except to add this record. My round-1 review stands for the
code these commits do not touch.

### Verification performed

- `npm run check` passed. `npm test` passed all 751 tests on Node
  v26.13.0. `git diff --check` was clean.
- **F1 reproduction, repeated.** Results for a report that targets items:

  | Reader | Round 1 | Now |
  | --- | --- | --- |
  | Later Book Survey, ten reads by five routes | No mention | Reference on all ten |
  | Same reader, entries without content | Not tested | Reference on both |
  | Same reader, separate `metadata` request | Not tested | Grounds delivered |
  | Later Architectural Survey, entries with content | No indication | "Book-domain metadata withheld." |

  No Book read exposed the report's grounds before the separate request.
  The Architecture reader received neither the report's identity nor its
  grounds. Reports that target entries still behave as before.
- **Hosted encoding.** The new hosted test covers a report reference on an
  item. I separately checked the new `memberInconsistencies` field. Its
  item and report references are encoded as handles, and both resolve to
  the original addresses when used in requests.
- The invalidation, shared-stop retry and rejected-request probes from
  round 1 gave the same results.

### Assessment of the corrections

- **F1.** Every item delivery now lists reports on that exact item,
  filtered by Domain. An entry read without content groups them by direct
  item member. That matters for an oversized answer, where the entry may
  be all the reader can receive. Entry reports and item reports stay
  separate, and sibling items are not implicated. Listing a reference
  records no report acquisition, and filing a report adds no cause, notice
  or change of standing. The new test covers these points for both
  Domains, including a report visible to Architecture alongside a hidden
  one. The dialog and wire versions advanced. The architecture description
  matches the behavior.
- **F2.** The assessment now gives sleep as the very likely cause, says it
  was not reproduced, and explains the risk to a shared allowance. The
  procedure and validation guide tell operators to keep the host awake. I
  confirmed that the stated interval matches the host power log.
- **Evidence record.** The controls record states the consequence of the
  original gap for the trial version and separates the later controlled
  checks from the hosted observations. The duplicated-exploration concern
  now names the per-call measurement needed.

### Actionable findings

None.

### Observations (not defects)

- The free-text destination parameter noted in round 1 is unchanged. It
  needs a decision only before adding an Architecture-domain destination
  with open text.
- No hosted run has exercised the item disclosure, as the controls record
  says. Whether an organizer acts on the reference is unknown.

### Unverified areas and residual limits

The limits in round 1 still apply, including hosted inference, raw trial
captures and the trial scripts. This review does not close the task or
authorize merging.
