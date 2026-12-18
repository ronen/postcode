# Information model integrated review: findings

Record type: findings
Received: 2026-12-18
Reviewer: Claude (Opus 5.5), fresh independent session arranged by the human
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Round: 5
Reviewed target: `11f938861a537e65952c217b5d58648d6307f911` (scope `f43678fe458c323d5c67728998e8a56096c1228d..11f938861a537e65952c217b5d58648d6307f911`)
Prior findings: [Round 4](2026-12-18-integrated-round-4-codex-findings.md)
Prior reviewed target: `a510db2f8da5e17a3b2e9b2ec6c1d22e22d6b1c9`

## Returned findings

**Recommendation: no further correction is needed before human disposition.**
I found no actionable defect in the integrated implementation at
`11f93886`. The round 4 display finding is corrected. The notes below
qualify the evidence for the closure questions. They do not block the gate.
Review sufficiency and closure remain the human's decision.

### Method

I formed my findings before reading earlier rounds. I then read rounds 1–4
only to identify overlap, which I note below. I read the plan, the three
governing decisions and the handoff. Then I read the integrated diff for
`ledger.ts`, `attributes.ts`, `method-authority.ts`, `acquisition.ts`,
`production.ts`, `dialog.ts` (role assignment, startup, review and fixed
populations, notice loop), `status.ts`, `association-causes.ts`,
`answers.ts`, `answer-support.ts`, `inspection.ts`, `native.ts`,
`exports/content.ts`, `subject-resolution.ts`, the hosted codec and the
latest commit's trial renderer. I compared the
[complete-system report](../../validation/information-model/complete-system.md)
with `hosted-receipts.json`, and I ran one small probe of my own.

### Areas checked without a finding

1. **Authority and amendment.** Acceptance checks both ends of every
   supersession and withdrawal, applying `checkEntityEntry` to the new entry
   and to each displaced entry. Displacements of method attributes are
   refused unless the host's revision policy names that exact prior entry.
   Pairs are compatible only on the same informand, and only for the same
   key or two dynamic concerns. Domain consistency between the old and new
   attributes holds transitively: the entry Domain must match its attribute,
   and every displaced entry must share the declaration's Domain. Provider
   keys require host-bound batch ownership. Agentic peers in a pool cannot
   confer method authority.
2. **Delivery roles.** Only the host assigns purposes, through
   `forPurposes`. The parser rejects `purposes`, `purpose` and `role` from
   agents. `review-*` tools are restricted to the prior-answer population
   fixed at startup. `examine-*` tools are restricted to the fixed subject,
   its route entries and owned parts. A subject also supplied as context
   receives both purposes in one shared response. The startup roles for
   Node Characterization, Organizing Focus, revisits and Page Situation
   match the decision's operation table.
3. **Derivation.** `#inputs` follows only `support` receipts. Literal
   items follow only declared current references, never owner producing
   context. Concern selection follows standing alternatives from the later
   of acquisition and alternative publication through first removal. A
   collection entry does not follow its siblings. Notice and self-production
   exemptions apply only to direct routes. Followed routes stay outside the
   exemption, so a route through earlier work survives (rule 5).
   Publication boundaries come from the actual submission slice or partial
   candidate. The memo is keyed only by immutable publication and membership
   nodes and is discarded on every position change. The open production
   root is never memoized, so removing `status.invalidate()` is sound.
   Cycles terminate because every graph node is keyed.
4. **Disclosure.** Architecture readers drop causes with Book changes or
   only hidden routes. Partly hidden causes carry `withheldRoutes`.
   Restricted warnings name only actual support receipts. Book readers get
   no restricted notice. The protocol rejects the retired Entity role,
   topic and `association` input forms.
5. **Round 4 correction.** `noCurrentAnswer.withdrawn` now arranges each
   historical change from captured support with its declaration and owner
   qualifications and the owner's captured producing warning. The new test
   checks both captures, the warning on the later capture only and no
   restoration. It also checks that the earlier capture's arrangement is
   unchanged. Every history change is captured through `support.change`,
   so the non-null lookups in the renderer are safe.
6. **Report claims.** I spot-checked the receipts. Both crowded attempts
   received 32 of 47 definitions with a continuation. The direct node status
   has 3 producing causes of 13 routes each and no membership cause. The
   guided fresh-survey statuses have 4 causes with 11/11/11/20 routes. The
   survey's coverage status shows two supersessions with 21 routes each.
   These figures match the report.

### Observations

**O1. Catalogue page size in the crowded trial (evidence for the closure
question).** Round 1 noted that establishment order put the two relevant
definitions at positions 46–47. There is a separate factor. The startup
`entity-context` request passes no limit, so `AcquisitionPages` uses its
default of 32 (`acquisition.ts`). The receipts show that the examination
retrieved all 47 definitions as one page of the same catalogue. The ordinary
response bound, the 48,000-character page cap and the 60,000-unit response
bound therefore had room for the whole crowded catalogue. The crowded
misses come from a startup page size the implementation chose under the
plan's delivery-size discretion. They are not evidence that the baseline
itself cannot surface a 47-definition catalogue. The report frames the
miss as crowding and order. The human may want that distinction before
deciding whether to keep automatic catalogue acquisition. A larger or
size-based startup page is a delivery choice, not a change to the rule.

**O2. Local attribute keys share one namespace across the whole atomic
pool (no change needed).** In my probe, two agentic productions in one
`ledger.accept` call each established local attribute `notes`. The pool
was rejected with `Duplicate local attribute key`. This matches the
pool-wide namespace for investigram keys and the decision's pool-wide
resolution of local references. No current supported path submits two
independently authored dialogs in one pool. Note it if multi-producer
agentic pools are added later.

**O3. Withheld counts are reported twice (pre-existing, nit).**
`ProductionHandle.association()` reports dropped Book causes from the
owner's producing context in two places: `owner.withheld`, through
`#owner`, and the entry's own `withheld` total. The investigram and its
producing status are the same in both. A reader adding the two messages
overstates the number of hidden details. The baseline had the same
pattern under the `concern` wording.

**O4. Processing cost.** I agree with the report and round 1. Each
exchange, `notifyRestricted` re-derives status once per support receipt.
The `nodes-by-tag` route scans all node assignments on every derivation.
The report's offline measurements show the growth (33,536 rows at 128
repeated reads). It is acceptable for current dialog sizes. Revisit it
before recursive or large-population work. This is not a material
departure from the guideline, because the cost is measured and disclosed.

### Engineering guidelines

I found no material unapproved departure. The authoritative state is
the ledger. Derived status is cached only for immutable boundaries and
discarded on every position change. Snapshots remain intentional captures.
Method validation sits at host acceptance behind the `methods` boundary
injected by `sessionLedger`. Tests mostly exercise public behavior with
real ledgers and controlled producers. Very long single-line expressions
in `ledger.ts` and `dialog.ts` make review harder but follow the existing
file style.

### Verification and limits

- `npm run build`, `npm run check` and `npm test` passed on Node 26.13.0:
  **687 tests, 0 failures, 0 skipped or cancelled**. Authentication
  fixtures ran with local loopback. `git diff --check` over the range is
  clean.
- Probe: one scratch test, built into `_build/test/` and removed afterwards,
  for O2. Nothing else in the worktree changed.
- Offline only. No live inference was run. The hosted evidence is from
  `eb414553` and predates corrections from rounds 1–4. Those corrections
  have controlled coverage only.
- I did not build independent controlled histories for every plan
  comparison. For timing and propagation I relied on reading the derivation
  and on the existing suites. I did not measure performance myself.
  Receipts cannot show reliance, intermediate status or the authorship
  of unarchived repaired submissions.
