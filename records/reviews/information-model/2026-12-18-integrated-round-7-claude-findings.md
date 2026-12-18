# Information model integrated review: findings

Record type: findings
Received: 2026-12-18
Reviewer: Claude (Opus 5.5), follow-up review requested by the human
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Round: 7
Reviewed target: `0ca9c6a10ef0916addfc0cff16bb559c522aec17` (correction range `8bcbf5bb..0ca9c6a1`, implementation in `c6a293fb`)
Prior findings: [Round 6](2026-12-18-integrated-round-6-claude-findings.md)
Prior reviewed target: `1da82ae3356c94d35dd6be442b7c9e200acc9ab1`

## Returned findings

At the human's direction, this round covers only the update made in
response to round 6. That update implements the
[task follow-up](../../tasks/2026-12-17-information-model.md#follow-ups)
choosing a shared 96,000-character startup allowance for catalogue
definitions.

**Recommendation: the round 6 finding is resolved, and nothing new needs
correction.** Distinct Entities share the allowance as directed. Each
page keeps its truthful coverage, a working continuation and its
dependency scope. Ordinary paging is unchanged.

### Correction verified

- **Allocation.** [`startupCatalogueLimits`](../../../src/lib/contributions/acquisition.ts)
  is skipped when every Entity's maximum page fits, which means one or two
  Entities. Otherwise it repeatedly gives the next whole definition to the
  Entity whose page would then be smallest. Ties follow startup order.
  Small catalogues therefore finish early and leave space for the others.
  A definition that does not fit stops only its own Entity's page. The
  allocation's size model matches the page loop. It charges each entry its
  serialized length plus a separator and applies the 48,000-unit page cut.
  A first definition that is too large on its own is charged at its
  compact size, and a later one ends that page. The computed counts are
  therefore exactly what each page delivers.
- **Inputs to the allocation.** Limits are computed in the same
  synchronous block as the startup acquisitions, at the same ledger
  position. They use the handle's Domain, so the populations match.
  Duplicate subjects and context Entities collapse to one `initial`
  entry and one allocation.
- **Deferred pages.** A zero limit delivers structural information, the
  actual total and a continuation from offset zero. The `@0` cursor is
  accepted only for a page created with a zero startup limit (`fromStart`).
  The new test rejects `@0` on an ordinary page. Agents cannot supply a
  startup limit: `entity-context` from an agent passes none, and
  `limit: 0` is rejected. Continuations read the frozen population with
  the ordinary default of 32.
- **Dependencies.** Each startup receipt remains a support
  `attribute-catalogue` delivery, even with no keys listed. Status still
  derives catalogue causes from the whole visible population after
  `capturedAt`. The tests confirm a notice for a later establishment.
- **Probe of the round 6 scenario.** I used a scripted agent with the
  default bounds and about 230 characters per definition.

  | Entities | Definitions each | First input (characters) | Definitions per page |
  | ---: | ---: | ---: | ---: |
  | 2 | 256 | 114,433 | 63 each, allowance not applied |
  | 3 | 256 | 115,508 | 42 each |
  | 45 | 256 | 161,743 | 2–3 |
  | 200 | 256 | 333,378 | 0–1 |
  | 600 | 0 | 604,049 | none |

  The 45-subject case previously stopped before dispatch. It now proceeds
  with about 1.84M characters of guard budget to spare. The remaining
  growth comes from structural envelopes of about 1k per Entity, outside
  the allowance as directed. The guard would be reached only beyond about
  1,900 Entities.
- **Tests and documentation.** The new tests cover 45 crowded subjects
  with duplicate context and continuations after a later establishment.
  They also cover redistribution across small, empty, oversized and
  50-definition catalogues, compact recovery, and a deferred first
  definition. The architecture, capability, backlog and validation text
  matches the code. The validation report records the trade-off and the
  provisional status of the allowance, and states that verification
  was offline.

### Observations (no change requested)

1. **The allocation rule favors smaller definitions.** The smallest
   resulting page wins. An Entity whose first definition is large, about
   45,000 characters in the test, can therefore receive nothing while
   smaller first definitions of other Entities arrive in full. The behavior
   is documented, and the continuation recovers the definition. It is
   worth noting when the allowance is reassessed, because neither subject
   order nor relevance influences which catalogue is deferred.
2. **The provider context window is still not bounded.** This is
   acknowledged in the report. The allowance limits startup definitions,
   but later acquisitions are still resent on every request.

### Verification and limits

- On Node 26.13.0, `npm run build`, `npm run check` and `npm test`
  passed: **692 tests, 0 failures, 0 skipped or cancelled**.
  `git diff --check` over the correction range is clean.
- The probe was a scratch test under `_build/test/` and was removed.
- This round was offline, with no live inference. I did not re-review the
  hosted comparison or anything outside the correction.
