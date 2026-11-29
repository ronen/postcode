# Integrated book organization review: round 1 findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Integrated book organization review](2026-11-29-m5-integrated-handoff.md)
Round: 1
Reviewed target: `422d582cd5aaff822f839f0f3d465f84586b22b9` (baseline `c98f2edd9527155c41832a9390fb29b72b97b5bc`; M5 increment `51cc6e6..422d582`)

## Returned findings

### Scope and method

I reviewed the integrated baseline-to-target result and concentrated on the M5
increment and the behaviour it depends on. The handoff commit (`fba143c`) differs
from the target only by the handoff record, which I read as the assignment.

- **Code.** I read the full M5 source diff:
  - guidance @22 in `book-organizing.ts`;
  - the `identity.ts` method bump;
  - the new organizing, two-answer and invalidation tests;
  - the flat-orientation pagination test.

  I also reread the integrated application boundary: `application/book.ts`,
  `book-result.ts`, the organizing branch of `executor.ts`, `bookCall` in
  `session.ts`, request capture in `requests.ts` and repertoire capture in
  `catalog.ts`. In `book-organizing.ts` I reread `capturePageAnswers`,
  `hasQualifyingSurvey` and the content contracts. In `ledger.ts` I reread the
  domain and authority checks at acceptance and `association()`. I relied on the
  accepted M1–M4 dispositions for deeper ledger and status internals, and rechecked
  only the paths the integrated behaviour uses.
- **Evidence.** I read `m5-integrated.md`, `verification.json` and the runner guide.
  I checked the representative repertoire, `STATUS.md`, and the capability-reference
  book section. From the three `execution.json` archives I extracted and read:
  - every submitted coverage, situation and account body;
  - the investigram composition and qualifications;
  - the survey's registration order;
  - the fresh survey's acquisition requests;
  - every repair and unavailable response.

  I reconstructed the captured map counts from `final/retained.json`. I converted
  `final/results.html` to text and read the map, tag, relationship and qualification
  sections. I checked one specific account claim against captured Cockatiel source in
  the archive.
- **No new inference.** I spent no inference and attempted no browser inspection. The
  only repository change is this record.

### Verification performed

- **Automated checks.** `npm run check` and `npm test` at the target passed: 566
  tests, 0 failed, skipped or cancelled, in about 83 s. `git diff --stat 422d582
  fba143c` shows only the handoff record.
- **Request accounting reconciles.**
  - The archives contain 22 + 8 + 27 = 57 request records with contiguous ordinals
    1–57, all with status `response`.
  - Summed input and output tokens are 2,432,620, matching the record and the
    per-stage table.
- **Provenance.**
  - The initial and direct-account archives record `contribution-dialog@21`. The final
    archive records `@22`. All three record `contributions@9`.
  - The trial `destinationOperations` equal
    `scripts/book-organization/representative-repertoire.json`. All three bindings
    are `stub`.
  - `localRequest` is the `state-behavior` Lens on `circuit-breaker-policy`.
- **Guidance change.** The @22 diff changes only the organizing `shared` text and the
  page-situation guidance. It leaves the account-investigation guidance in
  `book-accounts.ts` untouched. This supports the record's statement that the
  independent account guidance did not change.
- **Corrected availability claim.**
  - The fresh survey (ordinals 51–57) sends `designations` requests covering all
    seven page results plus the account and rationale inquiries.
  - Its final coverage correctly reports one answered transition-model page and six
    empty designation scopes.
  - It says plainly that empty scopes do not establish an empty eventual answer.
  - It keeps the rationale's exact, smaller subject set and says so.

  The initial false claim is preserved in `initial/` and labelled as nonpassing.
- **Map captures.** Survey-complete 6/3/5/0, situation-before 7/3/5/1, and
  situation-complete = fresh-survey 7/3/6/1 match the record's table.
- **Exact input and gate behaviour.**
  - `capturePageAnswers` refuses a withdrawal address via `UnknownReference`; the
    executor maps that to `invalid-designation`.
  - It refuses foreign-inquiry designations and foreign selected items.
  - It accepts displaced designations, and dedupes and sorts canonically.
  - The gate is checked after input validation and before any agent starts.
  - Architecture-domain Lens requests with book-domain subjects or context are
    refused at both the executor and ledger registration.
  - Agent-facing follow-up operations are refused.
- **Invalidation.** The new invalidation test confirms that an interim acceptance
  followed by an input change rejects the call with `SessionInvalidated`. It also
  confirms that work and attempt reports say `invalidated` and that later
  `execute`/`book.map` calls are refused. The retained interim answer does not
  bypass the invalid Session.
- **Account claim spot check.** The direct architectural account claims that in
  half-open mode an unhandled exception is counted as a successful probe and still
  rethrown. The captured `CircuitBreakerPolicy` source in `accounts/retained.json`
  confirms this: the "task failed successfully" branch calls
  `recordHalfOpenSuccess(state)` and then `throw err`.

### Actionable findings

1. **The record does not identify missed connections (plan, Live exercise).** The
   plan requires the retained record to include "stopping outcomes and missed
   connections". `m5-integrated.md` reports unresolved leads and the rationale gap,
   but it never assesses what the guide failed to connect. The final map suggests
   several concrete candidates to record or dismiss:
   - **Retry-contrast page.** "Retry versus circuit breaker" is reachable only from
     "Project responsibilities". It has no relationship to "State ownership and
     lifetime" or to either circuit-breaker page, although its declared question is a
     per-call versus shared-state contrast.
   - **Situation recommendations.** Page-situation recommended the project-state and
     retry-contrast pages for the origin but created only the circuit-state link. That
     is a legitimate recommendation/change distinction. The record should still say
     whether those connections are expected from page composition or are absent.
   - **Policies without focused pages.** Bulkhead, timeout and fallback have no
     focused pages. Bulkhead's shared instance state and its event-path exception
     appear only in leads.
   - **Who supplies the action.** No page is tagged or described specifically around
     caller-supplied work, although "How policies cooperate" covers it in part.

   This is a documentation/evaluation gap, not a mechanism defect. The plan treats it
   as part of the honest live record.

2. **The rationale gap is described as concerning "later" additions, but it arose
   within one survey production.**
   - **What happened.** In the corrected survey, request 37 registered the three
     focused inquiries and the `organizing-rationale` inquiry in one batch. The
     rationale's subject set was therefore fixed before the focused PageNode
     identities had been returned. Request 38 then submitted the focused pages, their
     relationships and the rationale together.
   - **Why the wording matters.** The record says the rationale covers the "initial"
     guide and that the "later focused pages retain separate qualified grounds". That
     framing suggests the gap came from a subsequent run. In fact the survey's own
     ordering left three of its six pages and three of its five relationships without
     a rationale, a gap one more turn could have avoided.
   - **What is fine.** Keeping the rationale in the fresh survey is appropriate.
   - **Remedy.** Either correct the characterisation, or treat it as a guidance
     inadequacy. Guidance could, for example, ask the organizer to register its
     rationale inquiry after its consequential arrangement is settled. The human
     decides which, since it bears on whether item 4's "absence of broad rationale"
     is accepted as a residual.

3. **The human-facing map attaches the architectural account's limitations to
   organizing assertions.**
   - **What happened.** The corrected survey's first submission (request 36, investigram
     `architecture-and-map`) mixed the Architectural Survey item with the account
     description, all three tag definitions, the first three page descriptions, the
     tag assignments and two relationships.
   - **What the reader sees.** In `final/results.html` every one of those tags and
     relationships is followed by a "Producing account qualification". Its text
     concerns the architectural sample: "The account is bounded to the configured
     TypeScript module population … architectural claims are grounded in captured
     source where cited." The same block, with the full method string and definition
     hash, repeats for every assertion. The final HTML is 536 KB, or about 3,100
     text lines.
   - **Why it matters.** A reader of a tag definition such as "Architecture: pages
     explaining the project's division of responsibilities" is told about source
     sampling that does not qualify that organizing judgment. The plan asks for every
     exposed field, including qualification details, to be intelligible as human
     output.
   - **Boundary.** This is not a domain leak, since book content may carry
     architecture material. It is a semantic and representation adequacy issue in
     the producer's choices and in a Presentation that repeats investigram
     qualifications verbatim per assertion.
   - **Remedies.** Two are possible:
     - Organizer guidance could separate account and map submissions, or prefer item
       or declaration qualifications for organizing assertions.
     - The trial Presentation could show an investigram's shared qualification once
       and reference it.

   The record's human-output assessment does not mention this.

4. **Minor: the initial run's repair narrative is incomplete.** The record says the
   initial flow's fresh survey "made two unavailable relationship requests". It does
   not mention that the initial **situation** stage also received two
   "Malformed or unsupported tool request" responses (request 13). The archive
   records them correctly. Only the prose summary is incomplete.

### Non-defect observations

- **Usefulness for the plan's three questions.**
  - *Who supplies a policy's action:* the architectural account answers it, and the
    "How policies cooperate" and "Policy surface and execution classifier" pages give
    plausible routes.
  - *What state calls share:* "State ownership and lifetime" distinguishes per-call
    from policy-instance state.
  - *Breaker context:* the situation's destinations (circuit-state, project-state,
    retry-contrast) are sensible.

  This is useful prospective organization, subject to finding 1 and to every
  destination being an unevaluated stub.
- **The circuit-state page may be redundant.** The "Circuit-breaker state machine"
  (`entity-context`, state) and the origin "Circuit-breaker transition model"
  (`state-behavior`) overlap heavily. Page-situation said so explicitly in its
  uncertainties and still asserted a broader-than link on the grounds of sharing and
  serialization scope. That is defensible, and it is honestly qualified. The fresh
  survey accepted the arrangement without reconsidering the overlap. I agree with
  the record that page composition should test whether the circuit-state page earns
  its place once answered.
- **Conjectural intent wording.** In the direct account, "deliberate-looking" for
  the import cycle is a hedged inference about intent. It sits uneasily with "Do not
  invent historical reasons", but it is limited and is disclosed in the record. I
  found no other motive claims in the account or rationale bodies I read. The
  rationale explicitly separates recorded grounds, recorded absences and contextual
  illustration.
- **Account substance.** The direct architectural account substantively addresses
  its inquiry, and the claim I spot-checked is source-grounded. The rationale answers
  its controlled two-question set without inventing motives.
- **Full-suite rerun.** `verification.json` shows the implementer ran the full suite
  before the final renderer refinements and only focused tests afterwards. My full
  run at the exact target closes that gap.
- **Provenance after @22.** The direct account archive's `@21` provenance is
  accurate for that evidence. At the target, the same account investigations carry
  `@22` method identity with unchanged account guidance; they were not re-executed
  live at `@22`. This is disclosed and acceptable.
- **Context cost.** About 1.25 M tokens for the corrected four-stage flow is
  substantial. The record says so honestly and does not claim economy.
- **Documentation.** The capability reference, `STATUS.md` and runner guide are
  consistent with the code paths I read. That covers the gate semantics, exact
  collections, repertoire and stub boundary, ungated mechanical access, bounds and
  non-goals. They make no claim of substantive destinations, persistence,
  reconsideration execution or page composition.

### Unverified areas and residual limits

- **Browser rendering.** I did not open the HTML in a browser, so actual layout,
  navigation and SVG display remain unverified, as they were for the implementer.
  My check of the HTML was text-level only.
- **Inherited areas.** I did not re-derive the M1–M4 ledger, status and
  domain-boundary internals. The coverage of every acquisition route and of
  reconsideration scoping rests on the accepted dispositions, the passing suite and
  the paths I reread.
- **No independent live run.** The live evidence is a single corrected run per stage.
  No stub destination was evaluated, and no Cockatiel behaviour was executed.
- **Sampled outputs only.** I sampled only the final map's semantic prose and the
  submitted bodies. I did not audit every field in `exposed-fields.json`.

### Gate recommendation

The integrated mechanism appears to meet the plan.
- Direct survey and page-situation, the gate, exact multi-answer collections,
  invalidation, repertoire binding, independent accounts and the immutable map
  behave as described.
- The checks pass at the exact target.
- The live evidence is honest, reconciles numerically and fixes the initial false
  availability claim without widening the rationale.

I recommend that the gate **not** be treated as sufficient until findings 1–3 are
addressed. Each needs either a correction to the evaluation record, a guidance or
Presentation refinement, or an explicit human decision to accept the residual.
Findings 1 and 2 could be resolved in documentation without new inference. Finding
3 would need inference only if the organizer guidance is changed and the live flow
is rerun. Finding 4 is a minor prose correction. Browser visual verification remains
an open gap for the human to accept or arrange.
