# Discover and deliver: round 1 findings

Record type: findings
Received: 2026-12-17
Reviewer: Claude Code (Claude Opus 5.5), independent session arranged by the human
Handoff: [2026-12-17-discover-and-deliver-handoff.md](2026-12-17-discover-and-deliver-handoff.md)
Round: 1
Reviewed target: `13a4d33853585a4bba897469288c95ad8382415f` (scope `0951e880a7cfec9f3478e6be05acf0f199ec20df..13a4d33853585a4bba897469288c95ad8382415f`)

## Returned findings

### Scope and method

I read the whole source diff in the stated range. That covers `acquisition.ts`,
`production.ts`, `dialog.ts`, `ledger.ts`, `model.ts`, `status.ts`,
`inspection.ts`, the hosted `contribution-protocol.ts`, `work-attribution.ts`,
`subject-resolution.ts` and `exports/content.ts`, plus the smaller wording
changes. I read the new and changed tests in `attribute-acquisition`,
`book-execution` and the continuing-submission test. I read the delivery
audit and checked it against the governing sections:

- delivery roles, selecting values and history, the attribute catalogue
  and name lookup in `attribute-acquisition.md`;
- publication inputs and selection and change in
  `publication-dependencies.md`;
- the Discover and deliver checkpoint of the plan.

The handoff's own commit (`5e5881b6`) changes only the handoff and is not
part of the reviewed implementation.

I wrote two probe scripts outside the repository against the built
target. They used the repository's controlled ledger helpers and scripted
participant.

### Verification performed

All checks were offline, at the target, on Node v26.13.0.

- `npm run check` exited 0 and `npm run build` succeeded.
- `git diff --check 0951e880 13a4d338` was clean.
- `node --test --test-concurrency=2 _build/test/*.test.js` gave 644
  passed, 0 failed, 0 skipped and 0 cancelled.
- The focused reproduction in the handoff gave 155 passed and 0 failed.
- Probe 1 (decomposition recovery) reproduced finding 1 below.
- Probe 2 tried to build an intermediate publication with an ordinary
  producer, which the ledger correctly refuses. I relied instead on the
  existing continuing-submission test. It acquires after an intermediate
  publication, then fails, and asserts that the first publication has no
  inputs and no causes.

### Actionable findings

#### 1. Decomposition cannot recover all of its fixed contribution as fixed examination (material)

The decision fixes the whole selected contribution for `decomposition`.
It also states: "Delivering the necessary context separately or in a
larger response must not change the dependencies of the examination."
The implementation fixes only the contribution's items and its
non-withdrawal entries (`dialog.ts`, the startup loop that fills
`fixedItems` and `examine()`). The only recovery tools are
`examine-entry`, `examine-member` and `examine-item`. No fixed-examination
route exists for the other parts of the whole-contribution delivery
(`ProductionHandle.investigram`):

- follow-up options, illustrations and inconsistency reports (metadata);
- withdrawal declarations;
- attribute definitions established by the contribution.

If the whole contribution exceeds the 60,000-character response bound,
the startup response is rolled back. The agent can then recover these
parts only through ordinary `metadata`, `declaration` or `definition`
requests, and these record `support`. A `metadata` or `declaration`
support receipt passes through `inherit()` in `status.ts`. As a result,
later producing-context causes of the fixed owner reach the decomposition
answer.

Reproduction (probe 1):

1. A's producer acquires entry E0.
2. A is published with a large table, a sibling item and an inconsistency
   report.
3. A `decomposition` of A is invoked. Startup is `unavailable` because of
   the size.
4. The agent recovers the sibling with `examine-item`, which records
   `fixed-examination`. `examine-metadata` is rejected as malformed, so
   the agent uses ordinary `metadata`, which records `support`.
5. The agent submits an answer. E0 is then superseded.

Result:

- With only the `examine-item` recovery, the answer has no causes.
- With the `metadata` recovery as well, the answer has one cause:
  `supersede` through the `inherited` route.
- The fixed owner A itself has the same single producing cause in both
  runs.

The checkpoint names this kind of outcome as a risk: status that looks
correct but rests on inaccurate inputs.

A related gap partly predates this range, but the new recovery design
relies on it. When the whole-contribution startup is rolled back, the
`unavailable` response gives no handles for the parts. The agent has no
way to learn the item, declaration or metadata keys it is allowed to
recover. The decision requires bounded context to "distinguish available
handles, unavailable material and omitted content". The existing
fixed-selection test (`attribute-acquisition.test.ts`) passes only because
the scripted agent already knows the keys `table` and `sibling`.

Suggested direction, without prescribing the form: make every part of a
fixed whole contribution recoverable under `fixed-examination`. Make the
bounded startup disclose the part addresses. Test both with an agent
that learns the addresses only from delivered responses.

#### 2. Two divergent derivations of the publication boundary (minor, engineering guidelines)

`ContributionStatus.investigram` (`status.ts`) chooses
`partial?.deliveries ?? submission?.deliveries`.
`ContributionLedger.publicationInputs` chooses the submission first and
then the partial candidate. Today the two sets appear disjoint: an
accepted interim investigram is never a partial-retention candidate. So
I found no wrong result.

However, `publicationInputs` is used only by tests. Status does not use
the recorded submission `evidence` boundary at all. The audit presents
`publicationInputs` as the account of actual receipts, while status
derives its own. This departs from the guideline on maintaining several
representations of one state. The practical consequence is that a later
change to either path can leave the audited inputs and the derived
causes inconsistent without any test noticing. Derive and disclose is
about to build on this boundary, so I recommend that status consume one
derivation.

#### 3. Frozen acquisition pages live for the whole ledger (minor, engineering guidelines)

`AcquisitionPages` (`acquisition.ts`) keeps every captured population in
a ledger-wide map that is never evicted. Each new catalogue or inventory
request at a new ledger position stores a full copy of the visible
population, and every production in the Session shares it.

Correctness is preserved:

- continuations are bound to scope and Domain;
- status uses `capturedAt`;
- after the ledger is rebuilt, a lost population is reported as
  unavailable.

Memory, however, grows without bound with repeated acquisition in a long
hosted Session. The state-lifetime guideline asks for explicit ownership
and an end to the lifetime. Neither the code nor the audit states one,
for example a per-production lifetime or a bounded retention policy.

#### 4. `withheld` has two meanings on inventory responses (nit)

On the paged inventory path, `withheld` is the number of entries left
after this page (`coverage.total - listed.length`). On the unpaged path,
it is the number of entries hidden from the reader's Domain. The dialog
always pages, but `designations()` and direct callers still use the other
meaning. A reader could mistake paging for restriction, or the reverse.

### Non-defect observations

- **Transitional adapters.** No supported production path submits or
  requests identification or topic forms. The mechanical providers use
  `attribute: 'name'` and `'exports'`. The dialog parser rejects `topic`,
  `role: 'identification'` and caller-supplied
  `purposes`/`purpose`/`role`, and hosted decoding returns `null` for
  obsolete member and target spellings. What remains:
  - The projected `role` from `attributeTarget` still drives one
    acceptance check: an identification needs identifying content
    (`ledger.ts`, declaration validation). Its effect matches the data
    contract.
  - The `inScope` role branches are reachable only through direct
    `ProductionHandle.inventory` calls, which fixtures make.
  - Output translation strips the projected `role` and `topic`.
- **Publication cutoff.** `#causes` now slices the actual deliveries at
  the publication boundary, for both exposure and knowledge. This matches
  "E can affect both and K can affect only N". The continuing-submission
  test checks the exclusion of K.
- **Own changes exempted on every route.** The exemption
  (`origin.production === self && origin.position <= publishedAt`) applies
  on every route. Timing rule 5 requires keeping a route through another
  judgment even when the recipient made the change. This belongs to the
  following checkpoint, so I do not report it as a defect here. The
  timing review should check it.
- **Review boundaries hold under the attempts I traced.**
  - The review population is fixed from all prior answers and their
    transitive entry membership.
  - `review-inventory` accepts only cursors issued by this dialog's
    review listings, and the frozen population cannot admit later
    answers.
  - `examine-entry` rejects content for route-only entries.
    `examine-member` rejects unselected siblings outside a fixed entry.
  - Ordinary acquisitions of the same material record `support`
    separately.
  - An identical subject and context selection shares one delivery
    carrying both purposes. Status treats any `support` purpose as
    support, which matches "preserve both roles".
- **Catalogue and inventory scope.**
  - Catalogue causes use `coverage.capturedAt` and the whole visible
    population, even on a bounded page.
  - A current-only inventory now applies removal to unread entries
    present at capture.
  - A `role: 'any'` Entity inventory also carries catalogue causes.
  - Continuations to other scopes or Domains are rejected before
    anything is recorded.
- **Work reports.** The request purposes are carried in work reports,
  and each delivery carries its own purposes. A rolled-back response
  records no delivery.

### Unverified areas and limits

- I did not rerun the measurement script and did not call a live provider.
- For hosted retention, the new conversation and client inspection, I
  read the protocol translation and the audit but relied on the existing
  hosted test. I did not write an independent probe for them.
- For the Architectural Survey comparisons (direct and organizer-supplied,
  restricted warnings) and the Page Situation frozen-page positions, I
  checked by reading the code and the tests, not by independent probes.
- I read the name lookup and the exports method and basis selection but
  did not probe them beyond the existing tests.
- Literal content, route-specific timing, propagation and downstream
  disclosure belong to the following checkpoint and were outside scope.

### Recommendation

Correct finding 1 before proceeding to Derive and disclose. Fixed
examination is an input contract that the next checkpoint's status
calculation will rely on. As it stands, a decomposition of any oversized
contribution with metadata or withdrawals can acquire spurious supporting
dependencies, and it cannot discover the part addresses it may recover.

Finding 1 is localized to the dialog's fixed-population and recovery
tools. Once it is corrected with a test in which the agent learns the
addresses only from delivered responses, I see no other blocker in this
scope. Findings 2–4 can be addressed alongside it or recorded for Derive
and disclose. Whether the correction needs another review round is the
human's decision. If the correction changes the startup delivery shape
for other fixed-object operations, the earlier analysis would no longer
cover it, and I recommend a short rereview.

I found no consequential design question that needs a separate human
decision. The decision already fixes the whole contribution for
decomposition. Only the form of the part-address disclosure is left to
implementation judgment.
