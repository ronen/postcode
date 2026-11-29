# M1–M2 book foundation: findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [M1–M2 book foundation review](2026-11-29-m1-m2-foundation-handoff.md)
Round: 1
Reviewed target: `62ce9202cde6bdd2af25889623d0282225380e3e` (baseline `c98f2edd9527155c41832a9390fb29b72b97b5bc`)

## Returned findings

### Scope and method

I reviewed the full baseline-to-target diff (39 files), including the opening task
record. I read the handoff commit `ccb404f` only as the assignment; it adds nothing but
the handoff. I judged the implementation against the approved plan (M1–M2 and validation),
the three governing decisions (book map and qualified access, investigation audience and
domain, book organizing investigations) and the architecture/capability documentation
it adds. I read the new and changed sources in full: `contributions/{investigations,
book-content,discovery,ledger,production,status,dialog,inspection,answers,answer-support,
support-identity,operations,modules}.ts`, `application/{book,session,executor,catalog}.ts`,
and the new and changed tests. I treated the handoff and the verification record as claims
to check, not as evidence.

I then ran standalone probes against the built implementation (`_build`), using the
repository's controlled producers and declarations shaped like the test fixtures, to
confirm or refute specific hypotheses. The probes were scratch scripts outside the
repository, and I made no repository change other than this record.

### Verification performed

- `npm run check`, `npm run build`: passed.
- `node --test _build/test/book-*.test.js _build/test/contribution-*.test.js _build/test/evidence-access.test.js`: 144 passed, 0 failed.
- `npm test` (loopback permitted): 517 passed, 0 failed.
- Probe results are cited under each finding. P1–P5 refer to probe cases.

### Actionable findings

#### F1 (important, access/integrity): book-domain declarations can displace architecture-domain uses

`ledger.ts:723` refuses architecture declarations that displace book uses, but nothing
stops the reverse. Under the book-survey contract's default book domain, the probe
accepted both of these (P2):

- a book-domain **withdrawal** of another producer's architecture-domain answer designation
  on an architecture inquiry. Afterwards an architecture investigator calling
  `designations()` on that result gets an empty current listing with no disclosure, and
  the listing reports itself complete (`complete: true`, `withheld: 0`).
- a book-domain **supersession** that replaces an architecture Entity topic use with a
  book-domain use on the same Entity and role.

So architecture-domain current state (answers and Entity associations) can be changed by
organizing judgments whose grounds are, by design, withheld from every architecture
investigator. The governing decision says declarations and their grounds "take the domain
of the contract under which they are accepted, including … supersessions and withdrawals".
It permits organizer revisions of architectural uses under the Architectural Survey
contract, with grounds that "must satisfy that architectural contract and exclude
book-organizing judgments". The plan's M1 validation asks for "supersession and withdrawal
with architecture-domain grounds". The plan's "concerns rooted in book-domain changes" is
satisfied by transitive production exposure: an organizer's architectural account whose
producer acquired book content that later changed. It does not require book-domain
displacement of architectural uses.

Two tests currently enshrine this behaviour as intended: `test/book-foundation.test.ts:113–130`
("Book-private editorial reasoning" withdrawal) and `:351–365`.

Suggested resolution: require every supersession or withdrawal that displaces an
architecture-domain use to be accepted under an architecture-domain contract (the
producer's own architecture inquiry, or a permitted architecture output with its own
qualification and architectural grounds). Refuse it atomically otherwise. Rework the two
tests to cover a permitted architecture-contract revision and a refused book-domain one.
If the human instead intends book-domain displacement of architectural uses, that needs an
explicit decision. The silent complete empty designation listing would still need
disclosure.

#### F2 (important, authority/identity): permitted output contracts are not bound to the inquiry they designate

`acceptance()` (`ledger.ts:509`) only checks that the named `acceptanceContract` is among
the producer's `outputs`. The designation check (`ledger.ts:731`) only compares domains. So
an organizer whose only permitted output is `architecture-account` designated
organizer-written content as the answer to an unrelated **human-facing** architecture
inquiry (`overview`), labelling it with the `architecture-account` contract (P1). The
designation was accepted.

`captureInvestigations` (`investigations.ts:36`) accepts any catalog entry as a permitted
output. A human-facing destination investigation therefore qualifies, which is not limited
to a `book-account` contract.

The decisions say organizers "register book account investigations and designate retained
accounts as their answers". They also say "the book account investigation's contract
determines the account's audience and domain". As implemented, an output permission acts
as a general architecture-domain answer authority over any inquiry. That includes
human-facing destinations whose answers are meant to come from their own investigations.
This also weakens the meaning of the `acceptanceContract` label recorded on retained
content.

Suggested resolution:
- When a result designation is accepted under an explicit output contract, require the
  target inquiry's operation to equal that contract.
- Restrict `outputs` at capture to agent-facing `book-account` contracts.
- Decide, and test, how Entity associations under such a contract relate to the
  account they describe.

Add negative tests for both the designation case and the capture case.

#### F3 (moderate, authority): architecture-domain and mechanical producers can create book objects in submissions

Only tags and AccountNodes are authority-checked (`ledger.ts:435`). An architecture-domain
production (`architecture-account` invocation) established a BookMapRelationship between
two PageNodes (P3). A mechanical producer with no invocation created both a PageNode and a
relationship (P3b). Each object receives a book-domain registration event attributed to
that architecture production.

The decision assigns relationship establishment to organizing investigations and future
page composition. It treats PageNode introduction as a registration capability. Nothing in
it gives architecture-domain contracts a way to write book state. The plan asks M1 to
exercise authority "including rejection of unauthorized production".

Suggested resolution: refuse submission-borne book objects from producers that are not
book-domain. The mechanical `registerPage` and `establishRelationship` capabilities remain
the non-producer route. Add negative tests.

#### F4 (moderate, disclosure): restricted causes vanish from mid-production notices without any indication

`ProductionHandle.pending()` (`production.ts:393`) filters restricted causes out entirely.
In P5, an architecture producer had acquired an architecture use, and a book-domain change
then displaced that use. `pending()` returned nothing, while the unfiltered status held one
cause. The dialog therefore delivers no notice, not even a bounded one. The participant
submits without learning that a concern arose on input it received, and its answer
silently acquires a cause.

Acquisition-time deliveries do disclose withheld counts (`#owner`, `association()`). The
notice route does not. The decision requires that "when book-domain cause details are
withheld, disclose that the concern exists and the bounds of the disclosure without
delivering the restricted details or recording withheld content as acquired". The test at
`book-foundation.test.ts:364` asserts the silent behaviour.

F1's correction would remove the specific trigger used here. Transitive concerns on
organizer-produced architecture accounts would still reach this path.

Suggested resolution: include a bounded restricted-concern indication (existence/count and
the affected acquired reference) in dialog notices. Do not mark the change as known or
deliver its details.

#### F5 (minor, disclosure): referent discovery filters book handles silently

`discover(referent)` (`production.ts:366`) drops book-domain handles without saying so.
Book-domain items can name Entity referents; the `mixed` fixture's book item does. The
architecture participant therefore receives a filtered handle list that looks complete.
Association inventories report `withheld` and `complete: false`; referent discovery should
disclose its omission in the same way. The decision forbids filtered collections being
"silently presented as complete". The architecture document's "makes no completeness
claim" wording does not change what the participant receives.

#### F6 (minor, identity): mechanical registration records repeated invocations that read as performed investigations

`registerPage` (`ledger.ts:151`) goes through `invoke`, so each call appends a new
non-fresh Invocation and indexes it under its subjects. Repeated registration of the same
inquiry creates one record per call. `investigationsOf` describes itself as the
"investigations performed on an exact subject", and contribution inspection
(`inspection.ts:53`) exposes it. A PageNode registration therefore appears as performed
investigation work. Registration is meant to be a mechanical identity operation that does
not evaluate the inquiry. Suggested resolution: reuse the registered inquiry without
creating another invocation record, or exclude production-less registrations from
"performed" reporting.

#### F7 (minor, verification): the book-map program-evidence refusal test is vacuous

The test at `test/evidence-access.test.ts:81` builds a separate standalone ledger. Book-map
projections are held only in the `bookAccess` closure and never enter the program record
store. `inspect` therefore returns `unavailable` because the ID is unknown, not because of
any boundary. The property may still hold structurally, because no investigator route
accepts projections. Either state that the property holds structurally, or exercise the
real Session ledger and store together with whatever record lookup could plausibly
resolve the ID.

#### F8 (nit): capture accepts contracts that can never be invoked

`captureInvestigations` accepts architecture-domain contracts whose subjects include
`book-object`, and every such invocation then fails at `invoke`. It also accepts
non-account outputs (see F2). Contracts captured before the Session opens should reject
these.

#### F9 (nit, robustness): the Session ledger catalog depends on call order

`sessionLedger(store, session, operations)` (`modules.ts:46`) ignores `operations` when the
memoized ledger already exists. Application initialization gets the catalog only because
`contributionEvaluation(…, sessionLedger(store, id, catalog.operations), …)` happens to run
before any other `sessionLedger` call. If a call is reordered or an earlier consumer is
added, the declarations are silently dropped and every `registerPage` fails. Assert or pass
the catalog explicitly.

### Non-defect observations

- Acceptance atomicity holds in the paths I traced and probed. Validation and identity
  allocation precede the commit block, and refused pools leave position, investigrams and
  book objects unchanged.
- Node identity is derived from the Query result. Unordered subject sets are
  canonicalized before identity. Fresh invocations reuse the result and add no
  registration. Relationship endpoints are fixed and frozen. Direction reversal by
  supersession keeps earlier exact content unchanged.
- Discovery captures immutable populations bound to scope and domain. The delivery
  position is the capture position, so continuations are tracked conservatively.
  Empty-scope additions, opposite-endpoint introduction, nodes-by-tag addition and removal,
  and unrelated-endpoint exclusion behave as the tests claim.
- Book-map snapshots are frozen captures with no callbacks into the ledger. They omit
  AccountNodes and do not contract paths through them. Relationship targets without
  assertions remain listed with empty associations, as the decision requires. `exactMap`
  is stable after mutation and Session closure.
- Registration events from `invoke` and `registerPage` carry `production: null`. When M3
  adds organizer registration tools, attribute them, or a producer will acquire its own
  registration as a cause, unlike its own declarations.
- Book-domain Entity topic associations are permitted (the test uses `book-placement`).
  The decisions do not forbid them, but the human may want to confirm that book judgments
  attached to software Entities are intended, given the "not classifications imposed on
  software Entities" framing for tags.
- `session.book` errors are raw rejections (generic `Error` or `InvalidContribution`), not
  typed outcomes. This is acceptable at the checkpoint, but worth settling before page
  composition becomes a client.
- Eager cost: `map()` builds a separate answer support per page, tag and relationship and
  hashes the whole payload for its identity. Status derivation for `nodes-by-tag`
  deliveries scans every node's all-history assignments per delivery. Every
  `discovery-scope` delivery scans all registrations. None of this is a defect at this
  scale; it simply isn't bounded.
- The documentation (STATUS, capability reference, architecture) accurately describes
  M3–M5 as unimplemented and makes no usefulness claims.

### Unverified areas

- I did not exhaustively test every pre-existing dialog and evidence-tool route (for
  example module `inspect` over contribution subjects) with mixed-domain content. I relied
  on reading that they route through `ProductionHandle`.
- I did not examine the Session's behaviour when the project input changes, including
  re-initialization and `exactMap` retention across it.
- I measured no scale or latency, and ran no live inference. I only read the dialog-14
  runner change and did not run it separately beyond the suite.
- No hosted tool or reference translation exists yet, so the agent-visible packaging of
  these boundaries remains for M3.

### Gate recommendation

**Not ready.** F1 and F2 are the access and authority defects that the plan says to
resolve before building organizer behaviour on this foundation. F3 and F4 should be
corrected in the same pass, because M3's hosted tools will expose these paths to agents.
F5–F9 are small and can go with that correction. I recommend a further review round under
this handoff after correction. I expect it to focus on the changed acceptance rules, the
reworked tests and the notice disclosure.
