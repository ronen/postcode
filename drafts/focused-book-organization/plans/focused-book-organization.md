# Focused book organization

Status: in preparation
Created: 2026-12-09
Updated: 2026-12-09

## Outcome and use narrative

A survey can develop a useful book map in one agent session while supplying several coherent, independently executable assessments. Related tags and arrangements receive an Organizing Focus inquiry; a node's description, complete tag selection and local relationships receive a Node characterization inquiry. Later internal execution can revisit one of those concerns without repeating the entire survey. Actual initial authorship and broad production exposure remain unchanged.

This plan extends the implemented [book organization](book-organization.md) capability. It also delivers its general prerequisites: explicitly established inquiries, contract-conforming designated answers with terminal partial-content retention, and declared association dependencies that propagate through answer membership. General mechanisms are validated before the book contracts use them.

## Decisions and constraints

The package contains these decisions for coordinated adoption:

- [Inquiry establishment and contract-conforming answers](../decisions/inquiry-establishment-and-answer-acceptance.md): fixed inquiry contracts, supplied first answers, submission-wide declaration acceptance and terminal content retention.
- [Declared association dependencies](../decisions/declared-association-dependencies.md): exact qualified-use dependencies, narrow cause propagation, timing and tag-definition application.
- [Focused book organization investigations](../decisions/focused-book-organization.md): Organizing Focus, Node characterization, coverage, capabilities and page integration.

Unchanged obligations include [survey-answer/repertoire authority](../decisions/book-organizing-authority.md), [audience and domain access](../decisions/investigation-audience-and-domain.md), qualified history, the application/interface boundary, source acquisition through established subjects, Session validity and execution ownership. The package revises the application specification, core concepts and constraints together with precise partial-supersession metadata. Earlier decisions retain their historical text and unaffected requirements; completed plans and task records are not rewritten.

Planning and plan approval do not authorize implementation. Use the task and review protocols when implementation is separately authorized.

## Observable completion

1. Explicit inquiry establishment and selection coexist with input-based reuse. Fixed operation/result contracts and operation-declared first-answer requirements are enforced across creation paths. Retry does not duplicate an inquiry; mutable briefs do not change identity.
2. Every accepted designation fulfills its contract. Mixed submission failure applies no declarations or bundled inquiry establishments. Eligible content survives terminal coverage/fulfillment shortfall with exact provenance, valid references and discoverability, without agent resubmission. Invalid or unauthorized submissions do not obtain this fallback.
3. Contract-declared association dependencies work outside the book model and for tag assignments/perspectives. Definition changes reach dependent uses and answer membership without fabricated acquisition or copying unrelated producer concerns. Known changes and later changes remain distinguishable.
4. Organizing Focus and Node characterization are implemented with substantive guidance, supplyable first answers and independently evaluated internal execution. AccountNode eligibility, contribution capability restrictions and same-submission coverage are enforced mechanically.
5. A fresh survey and a fresh-agent page-situation request continue to produce useful organization, with coherent focused answers, retained architectural accounts and an inspectable page map. A page-situation assessment cannot mutate its requesting page's tag assignments. Direct focused executions revise judgments through ordinary qualified mechanisms.
6. Existing book behavior remains valid where applicable, including survey-gate authority, outside-repertoire page reuse, immutable endpoints, client snapshots and architecture/book separation. Revised outcomes and contract versions are reflected throughout callers, tests and trial runners.
7. A qualified implementation report separates mechanical correctness from live investigative usefulness, records limits and cost, and hands off the interfaces needed for later reassessment without claiming that maintenance binding or automatic reassessment is implemented.

## Scope and non-goals

Implement the general mechanisms above, extend/rename Organizing Rationale as Organizing Focus, add Node characterization, adapt the two broad organizers, and update their schemas, guidance, tool contracts, startup, discovery, status, trial runners and capability documentation. Keep the operative map as qualified associations; exact answer membership expresses the retained arrangement being assessed and explicitly distinguishes unapplied recommendations.

Architectural Survey retains its architecture-domain account and unordered nonempty subject-set contract. It receives shared organizing principles where useful, not book-domain evidence. No new maintenance obligation is assigned to Entity associations exposing its accounts.

Do not implement maintenance ownership, advisory-only revision, automatic reassessment/refresh, omission-based withdrawal, a general delegation/transfer system, or an operational application entry point for direct book account execution. Do not implement page composition, graphical interfaces, a new substantive human-facing repertoire, persistent-book migration or changes to source capture. Direct account execution remains an internal capability tested here for later operational use.

The client Lens still omits AccountNodes and incident relationships. It does not synthesize bridges; a referenced tag with no standing definition remains visible with that absence and applicable concerns. Existing non-organizing book-domain producers keep their existing-object permissions and remain outside the broad-organizer coverage gate. Do not describe coverage as universal maintenance binding.

## Implementation baseline and boundaries

The inspected baseline at `c1d777e` provides common contribution acceptance in `src/lib/contributions/ledger.ts`, fulfillment reporting and bounded repair in `outcomes.ts`, status derivation in `status.ts`, book content/operations/tools and application book access. These are starting points, not a prescribed final file layout.

- Acceptance currently applies a whole pool and assesses fulfillment separately. Coordinate acceptance, repair, retained outcomes and application callers; changing only a validator would lose valid findings or misreport success.
- Existing invocation registration is input-based; explicit inquiry establishment must remain distinct from producer invocation history and answer selection.
- Content dependencies currently use item addresses; membership status detects displacement. Add general qualified-association dependency contracts and narrow transitive status behavior before changing book payloads.
- Existing Organizing Rationale can modify existing node attributes. Its successor's narrower permissions are intentional; do not treat them as pre-existing enforcement.
- Book account execution already prohibits interim submissions. Preserve that guarantee while extending coverage and terminal partial retention.

Use existing domain adapters, controlled contribution producers and investigator doubles. Keep actual communication participants replaceable for deterministic tests while using real acceptance, acquisition and exposure. Ordinary tests require no inference credentials. Reuse the book trial infrastructure and supplied repertoire; stubbed human-facing destinations can identify their question and arguments. Focused book investigators themselves are not stubs.

## Acceptance and repair design

**Repair fallback.** Retain the most recent eligible earlier submission if the final repair is structurally invalid or unauthorized, rather than combining attempts or discarding all earlier eligible content. Retention requires the same content-only reference closure, Session validity and recorded submission-time knowledge boundary. An ineligible final submission contributes no findings.

The decision defines reference closure and the report semantics. Implementation determines concrete schemas and storage steps while preserving those meanings. Validate which content is excluded when it depends on unaccepted declarations or newly proposed identities; expose exclusions as attempt diagnostics rather than silently rewriting findings. Preserve actual production exposure and distinguish the chosen submission's knowledge boundary from later repair deliveries. No terminal retention after Session invalidation or cancellation is introduced.

## Milestones

### M1 — Inquiry identity and establishment

Implement explicit establishment, stable selection and fresh execution alongside ordinary input-based identity. Bind the immutable operation and contract; add the general establishment-contract requirement for an initial answer. Establishment with a supplied first answer is atomic, with resolvable local references and retry identity distinct from intentional new creation. Extend typed subject/result inspection and registered-investigation discovery without delivering briefs as metadata.

**Evidence:** controlled non-book contracts as well as focused inquiry signatures; equal prose/different identities; ordinary reuse; fixed-contract rejection; first-answer requirements across creator paths; failed/retried mixed creation; discovery before/after answers and withdrawal; domain filtering and empty-scope additions. No new production attribution or performed-work claim follows from registration alone.

**Exit:** focused inquiries can be represented without relying on mutable keys; general atomic establishment and discovery contracts hold. Stage publication of new inquiries so later acceptance integration cannot leave answer-required inquiries orphaned. Obtain intermediate review of the identity contract before building the higher-level book behavior.

### M2 — General answer acceptance and terminal partial retention

Implement mechanical fulfillment at designation acceptance for all producers. Audit every existing result contract and designation producer, including mechanical output and state-model answers. Preserve permitted limited/empty forms and report host shortfall separately from producer inability.

Implement the failure classification, submission-wide declaration rejection, bounded repair before retention, reference-closed content-only retention and the specified repair fallback. No successful group from a failed mixed submission is applied; previous accepted submissions remain. Integrate immutable access/discovery, attempt reporting, reuse and fresh execution. Rejected replacements preserve previous answers; a newly proposed inquiry with a failed first answer is not established.

**Evidence:** test each failure category and combined failures; final valid-but-incomplete result; successful repair with no early retention; exhausted repair; chosen earlier-attempt fallback; mechanical producers; retained content without declarations; withheld local identities/references; cross-owner content; domain/qualification; retry after terminal retention; cancellation/invalidation and actual submission-time knowledge. Check application reporting and exact history, not just internal outcome labels. Existing `unfulfilled` fixtures must be revised according to their intended semantic case, not globally renamed.

**Exit:** a standalone general mechanism regression suite passes, including the specified fallback and no unauthorized retention. Obtain intermediate review of acceptance and outcomes before enabling the book coverage gate. Do not advertise the new general guarantee while any supported designation path bypasses it.

### M3 — General dependencies and membership propagation

Extend content contracts to declare typed exact-association dependencies. Implement status traversal, cause identity/path reporting, timing and narrow membership propagation without book-name branches. Preserve existing item dependencies, citations, actual acquisition, shared exposure and scope behavior.

**Evidence:** non-book fixtures; definitions and uses in one submission; later change from the same producer and a different one; nested membership/dependencies; multiple paths and traversal termination; unchanged standing and immutable answers; additional alternatives versus supersession; known prior displacement versus later change; producer/content concerns excluded from the new routes yet visible and still inherited through actual acquisition. Measure representative traversal behavior enough to catch accidental unbounded repeated work, without speculative optimization thresholds.

**Exit:** general contracts and regressions pass independently of book logic. Obtain intermediate review of dependency/timing semantics. M1–M3 can be refactored into implementation slices where needed, but their separate verification and gates precede dependent book integration.

### M4 — Focused book contracts and internal execution

Implement `organizing-focus` and `node-characterization` with agent-facing/book-domain classification. Define account/assessment content and exact association membership contracts, permitted limited/empty forms, labels and qualified support. Organizing Focus's title and brief are answer fields; establishment requires its first answer. Node characterization identifies one node, uses existing tags/destinations and can create endpoint-bound relationships. Implement capability checks for creates, adds, supersedes and withdrawals, checking old targets as well as replacements.

Apply exact tag-definition dependencies to assignment and relationship-perspective contracts; version content/status/identity methods as appropriate. Keep Architectural Survey unchanged except for integration with the general acceptance mechanism. Preserve AccountNode eligibility only for Architectural Survey and Organizing Focus; characterize AccountNodes like PageNodes without recursively creating nodes for their characterizations.

Independent executions use real guidance and qualified startup/history with final atomic publication. Handle competing briefs, historical answers and unavailable required history explicitly. Guidance explains coherent grouping, continuity, whole assessed arrangement, deliberate alternatives and when to report the need for a new concern. Mechanical checks do not pretend to prove semantic coherence.

**Evidence:** capability matrix negatives, including cross-operation supplied-answer bypass attempts; initial and revised focus with multiple tags/relationships; rationale-only and empty conclusions; explicit withdrawal; node-local relationships versus other incident edges; independent tag-selection revision; label coverage; historical brief alternatives; AccountNode eligibility and two-assessment placement. Live direct executions must be run on supplied initial answers using the actual integration, not only test doubles.

**Exit:** both operations execute substantively and independently, with reviewed contracts and trial evidence before relying on them in full survey integration.

### M5 — Survey and situation integration

Teach book-survey and page-situation to establish/select focused inquiries and supply their answers while organizing. Enforce same-submission coverage for every specified addition/supersession, including labels, new and existing objects. Do not require separate agent calls for initial assessments. Reuse existing focuses based on acquired qualified briefs; ordinary registration discovery is not content exposure. Establish new tags, definitions and covering answer coherently without invalid empty tags.

Preserve repertoire constraints, reuse of existing outside-repertoire pages, survey-result authority, survey prerequisite, request identity and fresh-session startup. Page-situation may characterize its requesting page without changing that page's assignments; separate retained arrangement from unapplied recommendations. Existing unassessed organization can gain focused assessments when current work needs it, without a global migration sweep.

**Evidence:** one survey supplies broad rationale, narrower tag focus, several node assessments and a placed account assessment; one session creates multiple complete submissions; mixed missing coverage rejects all declarations; wrong node/endpoint coverage; withdrawals and bare registration exemptions; requester assignment rejection; outside-repertoire reuse versus new creation; inherited broad actual exposure. Gate behavior must distinguish accepted earlier coverage from later failed attempts and terminal content-only retention.

**Exit:** controlled integration checks and bounded live survey/situation trials demonstrate useful map organization and coherent focused accounts. Any material inadequacy is repaired or brought to the human as a proposed scope/outcome change, not hidden behind schema success.

### M6 — Regression, documentation and integration evidence

Run applicable existing book foundation, application, execution, organizing and presentation checks with adapted contracts; add exact missing-definition Lens behavior. Run the general contribution/answer/native producer suites affected by M1–M3, then `npm run check` and `npm test`. Record genuine environmental limits and failed checks without silently treating them as passes.

Update descriptive architecture, capability references and implementation conventions where the completed behavior changes their current claims. Update investigation catalogue context only when authorized with adoption; historical plans/reviews remain unchanged. No new human-facing application, browser UI or general monitoring framework is part of completion.

Archive a concise qualified trial report and provide a review handoff covering mechanism correctness, agent judgment, retained maps, limitations and actual usage. Obtain final integrated independent review under the task protocol; the human determines when the review gate is sufficient. Hand off the interfaces below to subsequent reassessment and page-composition planning.

## Live validation and resource bounds

Use the existing Cockatiel fixture and `scripts/book-organization` runners, adapted to the new contracts, plus small controlled fixtures for rare states. The minimum live exercise covers:

1. A fresh survey producing coherent focus and node assessments with architectural accounts and prospective human-facing destinations.
2. A fresh-agent page-situation request over real retained architectural answer material, including useful tags or context and the requester assignment restriction.
3. Direct Organizing Focus execution on a supplied multi-tag focus: coherent refinement/addition/withdrawal, continuity of concern and explicit alternatives.
4. Direct Node characterization on a supplied assessment: whole tag selection, endpoint-bound relationships and use of retained rationale without another broad survey.
5. A subsequent assessment in each focused family sufficient to evaluate whole-arrangement membership versus an incremental delta, and purposeful supersession versus retained alternatives. Cases can share trial setup; no separate execution is required for every mechanical edge case.

Check actual production instructions and integration. Fixture doubles establish mechanics but not agent quality. Assess usefulness, architectural grounding, appropriate qualification, coherent assessment granularity and whether the selected membership matches the retained arrangement. Do not claim empirical certainty from a single successful run. Human-facing destination stubs test repertoire mechanics only and must disclose that they are stubs.

Estimate finite request limits for the concrete trial set with headroom for normal multi-request interactions and repairs. Count failures and retries; stay within authorized limits and stop when the verification objective is met. A limit insufficient for the added capability is evidence for deliberate revision, not permission to exceed it. Preserve existing behavioral guarantees rather than requiring parity with earlier execution cost. Compare cost against capability and avoid unnecessary duplicate delivery where equivalent mechanisms suffice.

Use retained artifact and map inspection to evaluate results; do not require browser layout work unrelated to changed presentation. Preserve source qualifications and the human-output boundary in any trial rendering. Missing live verification requires explicit human resolution before completion.

## Risks and evaluation follow-ups

Acceptance/reference closure is cross-cutting and can otherwise lose content or publish unauthorized identities. Explicit inquiry creation can duplicate concerns if retry and reuse are confused. Definition changes can cause legitimate large cascades. Shared producer exposure remains broad even with narrow inquiry identities. Qualified judgments and alternative briefs can drift; runtime shape checks do not establish usefulness or continuity.

Practical follow-ups are coherent assessment size, organization churn, continuity of briefs across several executions, discovery acquisitions by scope and volume of redeclarations/redesignations after definition changes. These are learning questions, not additional acceptance thresholds or a requirement for monitoring infrastructure. Carry them into maintained evaluation notes when the package is promoted; trial evidence can inform them, while operational reassessment needs later evidence of its own.

## Reassessment integration

Maintenance binding, advisory-only revision, cause settlement, automatic refresh and successful omission handling remain subsequent design. The focused inquiries and general mechanisms are complete without those operational facilities. The compatibility handoff follows; it does not pre-adopt another proposal.

- **Coverage versus maintainer:** several assessments may select one newly created association. A later responsibility contract must identify the assessment on whose behalf it was established, independently of other memberships. Validate the binding; never choose the first/latest covering answer. Regrouping membership does not transfer stable responsibility. No exclusive coverage or transfer mechanism is implemented here.
- **Historical versus current support:** an ordinary current-map tag assignment depends on a current organizing judgment. Reissuing a reference to old definition d₀ after d₁ supersedes it, with disclosure, does not itself complete reassessment. The current definition/change needs assessment, without forcing blind acceptance of the newest definition. Historical interpretation follows a contract or identified question, not an exact address used as an escape hatch. The known-change status rule remains; no warning does not mean substantive settlement. Validate d₀/d₁/x₀/x₁ and pending advisories in the operational mechanism.
- **Dependency integration:** settle concerns from declared dependencies even without prior acquisition. Define which retained dependency paths participate in circular-support checks and keep them when known-change filtering suppresses a current warning. Unchanged delivered inputs do not alone justify mechanical confirmation; source-renewal equivalence preserves dependency behavior. Do not turn narrow dependencies into generic exposure or confuse immutable literal content with qualified associations that declare dependencies. Ordinary citations remain ordinary citations.
- **Identity and history:** select retained inquiry identity, fixed operation/contract and exact prior briefs. Apply any later historical-information dependency policy without erasing actual delivery history; handle alternatives and withdrawn answers without newest-wins or fresh identity.
- **Completion and omission:** content-only retention is not successful reassessment and cannot trigger withdrawal or advisory rejection by omission. A permitted limited answer does not alone decide attempt success. Maintained review-target disposition is distinct from answer membership: explicit confirmation can concern a maintained association outside the answer; independently maintained uses are not withdrawal targets. Earlier accepted submissions survive later failure.
- **Advisories and publication:** distinguish recording an advisory during an open execution from publishing standing outputs. Preserve final-only focused publication, broad-organizer complete submissions and any adopted post-publication refresh rules. No tags-only intermediate exception follows from adding advisories.
- **Discovery associations:** assess the maintenance scope and access needed for Entity uses exposing Architectural Survey accounts. Organizers originally authoring such uses do not by themselves define the right future maintainer. Existing acquisition tools may suffice; no new lookup requirement is presumed here.
- **Integrated evidence:** evaluate shared exposure, refresh loops and cost/convergence with the operational coordinator. Independent focused trials cannot establish these. Update subsequent names/contracts and supersession references to the implemented focused repertoire.

## Promotion and implementation handoff

Obtain package review and human approval, then promote the plan, decisions and coordinated canonical revisions together. Follow the lifecycle instructions for metadata, indexes, links and note disposition. Steering scope maintenance is separate; the package contains no steering changes. Adoption records known implementation gaps and this plan as their reconciliation path, not a completed-capability claim.

After promotion, keep the reviewable validation matrix and authoritative requirements accessible to the implementing agent without requiring discussion notes. Concrete schema, tool-handshake and storage choices belong to implementation within those contracts. Any additional consequential change requires human direction rather than silently narrowing this plan.
