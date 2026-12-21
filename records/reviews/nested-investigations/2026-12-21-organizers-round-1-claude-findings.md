# Independent Architectural Survey for both organizers: findings

Record type: findings
Received: 2026-12-21
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Independent Architectural Survey for both organizers](2026-12-21-organizers-handoff.md)
Round: 1
Reviewed target: `2f1effb66bdefc8b0952f5fdea50ef6cb6ef5a12`

## Returned findings

### Scope and method

I reviewed `a95c6a83..2f1effb6`, which is the code, test, documentation and script diff for
milestone 2. HEAD `8616a583` differs from the target only by the handoff record. I read the
plan sections (milestone 2, continuity and controlled cases), the
[independent authorship](../../../docs/decisions/independent-architectural-authorship.md)
decision, the relevant parts of the application specification and architectural
constraints, and the engineering guidelines.

I traced these paths in the source:

- acceptance in `ledger.ts`: `classify`, attribute definitions, item and declaration Domain,
  displacement, designation, grounds, bundled inquiries and `#authorizeOrganizer`;
- catalog capture and admission (`catalog.ts`, `admission.ts`, `investigations.ts`);
- the nested dispatch (`nested.ts`, `evaluation.ts`) and the child's startup and input
  construction (`dialog.ts`);
- the `partial-items` tool, the hosted schema and wire translation
  (`contribution-protocol.ts`);
- the withheld-metadata change in `production.ts`, and the organizer guidance in
  `book-tools.ts`, `book-organizing.ts` and `book-accounts.ts`;
- the three trial scripts.

I ran scratch probes outside the repository against `_build`. I changed nothing in the
repository except to add this record.

### Verification performed

- `npm run build`, `npm run check`: passed.
- The handoff's focused command
  (`node --test _build/test/{book-execution,book-foundation,book-organizing,contribution-hosted,inquiry-establishment,nested-investigations}.test.js`):
  165 passed, 0 failed.
- `npm test -- --test-concurrency=2`: 743 passed, 0 failed, on Node v26.13.0. The
  handoff used v26.11.0.
- `git diff --check a95c6a83 2f1effb6`: clean.
- **Probe A (publication authority, ledger level).** This used a Book organizer contract
  shaped like the new organizers and an independent Architecture producer with an
  architectural entity entry and answer. Each forbidden attempt by the organizer was
  rejected and the ledger position did not change:
  - defining an attribute under `acceptanceContract: 'architectural-survey'`;
  - adding an entry to the Architecture attribute, with Book content and with the
    independent Architecture item;
  - superseding the Architecture entity entry;
  - withdrawing the Architecture answer.

  Three permitted cases were accepted: a Book item under a Book output contract, a
  Book-domain attribute and entry on the same Entity that selects the Architecture item,
  and an Architecture-domain `explain` producer without a contract. The independent
  answer remained `standing` throughout.
- **Probe B (Entity introduction, ledger level).** A Book organizer submission introduced
  an Entity with a free-text `entityKind` and default `implemented` modality, and it was
  accepted. An Architectural Survey inquiry on that Entity resolves to the Architecture
  Domain. Its producer's `entityContext` returns the Book-authored `entityKind`, the
  modality and `introducedBy` (the Book investigram ID). Acquiring that investigram is
  refused. An Architecture answer about the Entity is accepted.
- **Probe C (Entity introduction, real Session, default `applicationCatalog`).** This used
  a scripted participant through `openApplication` and `session.execute({ kind: 'book-survey' })`:
  1. Book Survey submits an intermediate contribution with
     `entities: [{ key: 'lead', entityKind: '<prose lead and page need>' }]`.
  2. It requests `evaluate` of `architectural-survey` on the Entity from its receipt.
  3. The child Architectural Survey ran ("executed", "fulfilled").
  4. Its first `DialogInput` contained the lead text verbatim in the startup
     `entity-context` delivery, together with `modality: implemented` and the Book
     investigram as `introducedBy`. The Book Survey completed normally.

### Findings

#### F1. A Book organizer can still author Entity identities and send Book text through them into the independent survey

**Severity:** material; correct before the live comparison.

**What happens.** Acceptance still lets any production introduce Entities
(`ledger.ts`, the `entities` staging loop near line 655). The only Domain-related check
on Entities applies to predefined attributes of *native* Entities, which need
host-established authority. A non-native Entity can be introduced by a Book-domain
organizer with:

- an arbitrary `entityKind` string, with no length or vocabulary check;
- a modality that defaults to `implemented`.

`subjectDomain` classifies every Entity subject as `architecture`
(`investigations.ts:69-79`), so the Entity is accepted as an Architectural Survey subject.
That holds for the nested route (`nested.ts` → `ledger.resolveInquiry`), for direct
registration and for bundled registration. The child's startup then acquires
`entity-context` for each Entity subject (`dialog.ts:573`). `ProductionHandle.entityContext`
(`production.ts:407-411`) delivers `entityKind`, `modality` and `introducedBy` without a
Domain check. The hosted submit schema (`contribution-protocol.ts:103`) and the shared
investigram guidance (`dialog.ts:196`) still advertise `entities?: [{ key, entityKind }]`
to organizers.

**Why it matters.** This contradicts the governing material that this milestone
implements:

- The specification says the organizer "chooses subjects without supplying prose leads
  or Book context" (app-specification, Book organizing requests).
- The decision requires keeping "Book context out of the architectural conversation" on
  startup and delivery. It also says "Only Architecture producers can publish Architecture
  judgments" ([Separate permissions](../../../docs/decisions/independent-architectural-authorship.md#permissions)).
- [`capability-reference.md`](../../../docs/capability-reference.md) now states that the
  separate conversation "receives the inquiry without a Book lead or page context". Probe C
  shows that this is not enforced.

An Entity with `implemented` modality and a kind is arguably itself an architectural
assertion. Under the new rules it is authored by a Book producer, and Architecture
readers and producers receive it as a subject. The organizer guidance tells the agent to
"Send no lead, hypothesis, Book context or placement advice", but that is only an
instruction. The mechanism the plan relies on for independence does not prevent this
route.

**Consequence for the gate.** The live comparison is meant to show that independent
accounts are free of Book influence (success criteria; trial 2; trial 4 "without a
lead"). It could be confounded:

- An organizer that groups modules into a "cancellation mechanism" Entity and surveys it
  would hand the investigator a Book-chosen framing.
- The archive would record that as an ordinary subject.
- No mechanism would detect or refuse it.

Former organizer workflows that authored architectural accounts may have introduced such
Entities routinely, so this is plausible in live runs, not only adversarial.

**Not exercised.** The controlled cases name content, attribute definitions, entries,
designations, grounds, supersessions and withdrawals, but not Entity introduction. I
found no test in which a Book-domain production introduces an Entity, and none in which a
nested subject is an Entity introduced by a Book producer.

**Possible corrections.** The decision's publication list does not name Entity
introduction explicitly, so the human should choose between them:

1. *(Preferred.)* Treat Entity introduction as Architecture authorship. Reject `entities`
   in Book-domain productions atomically, alongside the other per-producer checks.
   Withhold the option from organizer guidance and schema descriptions. Add negative
   cases: direct, bundled, and in a pool with legitimate Architecture work.
2. At minimum, refuse Architecture-domain subjects (nested, registered or bundled) whose
   Entity was introduced by a Book-domain investigram. Also deny Architecture readers the
   Book-authored `entityKind`. Make sure `introducedBy` is not treated as acquirable
   provenance.

Either way, recheck the capability-reference and specification statements against the
result. Also check whether any retained Book-introduced Entities in historical fixtures
or trial captures need the read-boundary treatment used for other historical mixed
records.

### Observations (not defects)

- **Publication authority otherwise holds.** Domain is now taken from the producing
  invocation's resolved Domain in `classify`. A named output contract must share it, and
  `captureInvestigations` rejects a cross-Domain `outputs` entry. Displacement is checked
  against every displaced use, and designations against the target inquiry's Domain. The
  removed "explicit output in another domain requires its own qualification" checks are
  now unreachable, so removing them is correct. Pools that mix a legitimate Architecture
  production with forbidden organizer work reject atomically. The book-foundation tests
  cover this, and Probe A agrees.
- **Separate permissions are represented explicitly.** `registrations`, `evaluations` and
  `outputs` are separate lists. `#authorizeOrganizer` now uses `registrations`. Bundled
  and direct Architectural Survey registration still work. Organizing Focus registration
  still requires its first answer. `accountAuthoringGuidance(outputs)` no longer offers
  Architectural Survey supply to organizers. Method versions are advanced consistently:
  `contributions@27`, `contribution-dialog@43`, wire protocol `@20`, both organizers
  `@2`, `architectural-survey@2`, and the account-trial organizer
  `account-authoring@2`.
- **Withheld-metadata indication.** `production.ts` no longer counts Book inconsistency
  reports in the "change or cause details" count. It adds a separate
  `Book-domain metadata withheld.` notice instead. `association()` is the only delivery
  path that carries `status.inconsistencies`, so it is the right place for the change. The
  new test checks both targets, standing, no causes and no restricted notice.
- **Historical fixtures.** `historicalOutput` replays mixed ownership with `t.mock.method`
  on `production`, `investigram` and `declarationEntry`. Cause traversal reaches these
  through public method dispatch (`publicationInputs` calls `this.production` and
  `this.investigram`), so the replay exercises the real restricted-disclosure paths.
  This is a justified controlled substitute under the test guidance, since new code
  cannot create that history. It is coupled to internal dispatch: if the ledger later
  reads private maps directly, these tests would stop exercising the replay or would
  fail. A comment noting that dependency would help.
- **Caller attribution on registration notices.** An Architecture reader of the question
  scope sees the organizer's production ID on a registration event. This is the caller
  attribution the plan asks for, the ID is opaque, and I found no tool that resolves it to
  Book content.
- **Validation runners.** The account-trial organizer has no Architecture output
  permission and requests the survey through `evaluate`. It calls `contributionEvaluation`
  directly with an inline catalog, so it bypasses `captureApplicationCatalog`'s
  evaluation-binding checks. That is acceptable for a controlled runner, and it
  introduces no special authorship exemption. The organizing runner's `<stage>-nested.json`
  capture uses `book.acquire`, which is client inspection, and includes reused outcomes.
  The archive's per-attempt startup grouping falls back correctly for older captures that
  lack `attempt`.
- **Pre-existing, unchanged.** A `subjects`-Domain producer, such as Architecture-resolved
  `explain`, cannot name its own operation as `acceptanceContract`. The denial message
  nonetheless lists it as usable. This predates the range.

### Engineering guidelines

I found no material departure apart from what F1 implies about enforcing boundaries
rather than relying on instructions. The changes keep classification in one place, make
the permissions explicit and avoid new dependencies. The mock-based historical fixtures
are a justified departure from the "prefer real objects" default, with the coupling noted
above.

### Unverified areas and residual limits

- I did not run the trial scripts or the archive script. I reviewed their diffs only.
- I relied on the existing tests for cancellation at depth, large-result recovery and
  shared-budget stops, and did not re-derive them.
- I reviewed the `book-execution`, `book-organizing` and `inquiry-establishment` test
  diffs selectively, not exhaustively.
- No hosted inference was used. Provider behavior, quality and cost are outside this
  review.

### Recommendation

Make corrections and review again before the live comparison. F1 is the only actionable
finding. Its fix needs a human choice on whether Entity introduction counts as
Architecture authorship. After the correction, a focused further round should suffice:
check Entity introduction and subject admission on all three routes (nested, direct
registration, bundled), confirm the guidance and schema changes, and add the missing
negative tests. Otherwise the organizer and publication changes look ready.
