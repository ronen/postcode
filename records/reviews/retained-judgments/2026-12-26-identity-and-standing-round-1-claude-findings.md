# Identity and standing before assessment publication: findings

Record type: findings
Received: 2026-12-26
Reviewer: Claude Opus 5.6 (Claude Code), independent agent session arranged by the human
Handoff: [Identity and standing before assessment publication](2026-12-26-identity-and-standing-handoff.md)
Round: 1
Reviewed target: `c8cafb3def1ee823dce4a9e02ac10b5b3d0e9aa6` (diff range `5570a3581c5bc24cc3757547e613ca62a1385976..c8cafb3def1ee823dce4a9e02ac10b5b3d0e9aa6`)

## Returned findings

### Recommendation

**Correct and review again before slice 2.** The core of the slice held up:
exclusive authority at acceptance, pool atomicity, exact historical selection
and restricted reverse discovery. Four paths around that core do not yet
meet the adopted rules. Findings 1 and 2 matter most, because slice 2 needs
organizer registration and mechanical assessments to build on them.

| # | Severity | Finding |
| --- | --- | --- |
| 1 | High | A refused organizer registration leaves the inquiry registered |
| 2 | High | A second, different provider outcome on an occupied method concern is rejected along with its finding |
| 3 | Medium | Interim publication survives in the controlled contracts and can empty a required answer |
| 4 | Medium | A stale replacement of a collection member is accepted and leaves two successors standing |

### Actionable findings

#### 1. A refused organizer registration leaves the inquiry registered

`registerInquiry` calls `invoke` first and `registerPage` second
([`ledger.ts:546-551`](../../../src/lib/contributions/ledger.ts)). In a
maintained Session `registerPage` always throws (line 267), after `invoke`
has already committed.

**Reproduced.** The catalog held a `book-organizer` inquiry and a human-facing
destination, both with `maintenance`. `registerInquiry` for the destination
threw `UnauthorizedContribution` ("Page registration requires a characterization
binding"). Before the call the ledger had position 1, one registration and one
establishment. Afterwards it had position 2, two of each, and the destination
was listed by `questions`. By inspection `invoke` also marks the producer as
continuing.

**Consequence.** The caller is told the action was refused, but a new inquiry
with a bound answers attribute is permanent and discoverable. This is the
partial publication the handoff asks about. It conflicts with
[registration](../../../docs/decisions/retained-attribute-maintenance.md#maintenance):
"roll back the entire establishment on failure".

**Suggested correction.** Refuse before `invoke`, and add a test that compares
the whole registration state before and after the refusal.

#### 2. A second, different provider outcome on an occupied method concern is rejected along with its finding

The provider adapters always publish an organizing use with `operation: 'add'`
([`modules.ts:154`](../../../src/lib/contributions/modules.ts),
[`native.ts:149` and `194`](../../../src/lib/contributions/native.ts)). They skip
only an outcome with an identical provider key. For a method concern that
already has a standing entry, `StandingChanges` rejects the add. The finding
and its use share one atomic pool, so the finding is lost too.

**Reproduced** with the real TypeScript project and altered outcomes, as the
existing controlled exports case does:

| Sequence on one Session | Legacy | Maintained |
| --- | --- | --- |
| Exports partial, then full | Both retained | Second pass throws "Replacement must supersede the standing entry" |
| Exports full, then partial | Both retained | Same |
| Exports failed, then full | Both retained | Same |
| Dependencies partial (one of two coverage records), then full | Not run | Same, and again on a repeat of the full pass |

**Consequence.** After a failed or partial first attempt, a later successful
pass cannot be recorded for the rest of the Session. The exception leaves
`recordModuleEvaluation` or `evaluateDependencies` after the evaluation record
has been stored, so the store and the ledger disagree about what was
contributed. This conflicts with [mechanical inquiries](../../../docs/decisions/retained-attribute-maintenance.md#mechanical),
which requires access to each finding on its own evaluation basis and has a
failed subject receive no new assessment. A failed exports outcome currently
takes the concern's one standing place.

**Limits.** I did not see the installed provider produce such a sequence
unaided. One sweep of this repository (8,556 Entities, 21,780 registrations)
completed in a maintained Session. The decision also says the controlled case
warrants no special ranking machinery, and this finding asks for none.

**Suggested correction.** Retain the finding independently of whether its
organizing use can stand, and decide explicitly what the policy does when the
concern is occupied. If that choice belongs to slice 2, obtain human direction
and record the limit. The validation record and architecture account do not
mention it now.

#### 3. Interim publication survives in the controlled contracts and can empty a required answer

`captureInvestigations` rejects `firstAnswer` and `outputs` beside `maintenance`
([`investigations.ts:40`](../../../src/lib/contributions/investigations.ts)) but
admits `authority: 'book-organizer'`. That authority still permits
`accept(..., { intermediate: true })`. The required-answer check is skipped for
intermediate submissions (`ledger.ts:1313`). Only dynamic attributes are refused
there (line 879).

**Reproduced.** An organizer inquiry with `answers: 'required'` had a standing
answer. A fresh run withdrew it in an intermediate submission and was then
abandoned. No answer stood afterwards.

**Consequence.** A failed run removes an earlier successful answer. The decisions
say a [failed run leaves earlier successful assessments intact](../../../docs/decisions/retained-attribute-maintenance.md#attribute-assessment),
require the assessment to be [published once](../../../docs/decisions/assessment-execution.md#execution)
and retire intermediate assessment publication. It is also a superseded
permission mixed with maintenance authority, which the
[delivery rule](../../../docs/plans/retained-judgments.md#delivery) says to
reject at assembly and at acceptance.

**Suggested correction.** In a maintained Session refuse declarations in
intermediate submissions, or refuse those submissions entirely. Keep separately
accepted registration available for slice 2.

#### 4. A stale replacement of a collection member is accepted and leaves two successors standing

`StandingChanges.check` returns early for collections
([`maintenance.ts:56`](../../../src/lib/contributions/maintenance.ts)). It never
checks whether a displaced entry still stood.

**Reproduced.** One maintainer superseded member X with X2. A later run by the
same inquiry superseded X again. It was accepted, and two members stood where
there had been one. The same sequence on a concern was correctly rejected.
Withdrawing the already displaced X was accepted for both types and changed no
standing.

**Consequence.** An investigator working from an old selection silently duplicates
a member instead of learning that its target has moved on. The
[one-entry rules](../../../docs/decisions/retained-attribute-maintenance.md#one-entry)
reject "a stale replacement naming only a displaced predecessor while a
successor stands". I read that as covering collection members.

**Uncertainty.** The same section keeps compatible amendment, which preserves
historical targets. If collections were meant to allow this, the human should
confirm it and a test should state it. The no-effect withdrawal is arguably
permitted history, and I do not ask for a change to it on its own.

**Suggested correction.** For any replacement, reject a set of displaced entries
in which none still stands while a successor does. Cover collections in the
stale-displacement test.

### What held up

- **Authority.** Peers, agents without an inquiry, mechanical producers without a
  policy, swapped grants and cross-maintainer moves were all refused. Answers and
  local attribute references were refused in both pool orders. Named outputs are
  rejected at assembly.
- **Atomicity in `accept`.** Malformed content late in a pool that also created an
  Entity and its method registrations left position, registrations, Entities and
  method contracts unchanged.
- **Bindings.** `dependency` and `dependency-occurrence` share one maintainer.
  `name` has its own. Answers are bound to their inquiry at registration.
- **Reverse discovery.** An inclusive search through an answer found owner, item and
  component references. It withheld all three Book matches as a count and exposed
  no Book owner. A restricted target and an unknown target gave the same error.
  By inspection, discovery records a guidance delivery and no supporting input.
- **Dependency evidence.** The real augmentation case distinguishes assessed-empty
  project collections from the excluded owner, as the validation record says.
- **Validation record.** A rerun of the peer and successor sequence matched the
  recorded refusal, positions 3 and 4, and five receipts at position 4. The recorded
  identifiers belong to the original run and were not reproduced.
- **Supported callers.** The new behavior is gated on the captured catalog, and the
  existing suite passes.

### Observations that need no correction now

- `dependencyBases` returns an empty list for any pass that is not fully
  materialized. A caller cannot tell that from a pass with no subjects. Slice 2
  needs per-subject outcomes for partial passes.
- Capturing an inquiry that has never been answered records no establishment, so
  the projection omits the answers binding. Slice 2 should make "unassessed"
  explicit there.
- Referents can name only retained records, apart from local Entities. Bundled
  advice that refers to a tag established in the same submission will need local
  resolution.
- The maintained projection and inspection method versions are string literals in
  `answers.ts` and `inspection.ts`. The other method versions are in `identity.ts`.

### Engineering guidelines

I found one material departure. Finding 2 leaves
[two representations of the same state](../../../dev/engineering-guidelines.md#state-and-resource-lifetimes)
inconsistent after an exception, with no stated rule for recovery. I found no
rationale or human direction for it. Otherwise the new modules have coherent
responsibilities, and the tests use the real ledger and compiler. They do not
cover the four sequences above.

### Method and verification performed

- Read the full source and test diff, the surrounding acceptance, registration,
  delivery and provider code, the governing plan, the maintenance decision, and the
  relevant parts of the evidence and execution decisions.
- `npm run check` passed. `npm test` passed all 775 tests on Node 26.13.0 with an
  unchanged checkout. The checkout was at the handoff commit, which adds only the
  handoff to the target. I used the installed dependencies and did not run `npm ci`.
- Ran separate controlled probes against the compiled build for the reproductions
  and checks above. They were kept outside the repository.

### Not verified

- I did not read the advisory, settlement and Book decisions in full. I consulted
  them only where they bear on this slice.
- No live inference, hosted instructions or application client path was exercised.
- Memory and time costs of registration were seen in one sweep and not measured
  systematically.

### Gate

Do not proceed to slice 2 on this target. Findings 1, 3 and 4 look like contained
corrections. Finding 2 may need a human decision about where the behavior belongs.
A further round under the same handoff is enough if its scope is unchanged.
