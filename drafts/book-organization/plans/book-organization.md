# Book organization

Status: in preparation
Created: 2026-11-28
Updated: 2026-11-28

<a id="outcome"></a>
## Outcome

Build a justified investigation guide for a configured project's architecture. A project-wide book-survey establishes useful prospective pages, shared tags and grounded relationships; a page-situation request helps place a particular page when existing organization does not meet its needs. Neither depends on first executing every destination investigation.

The completed capability retains architectural findings and organizing rationale, supports qualified revision and discovery, and exposes an inspectable page map. Both organizing investigations and both book account investigations are implemented and evaluated. The account inquiries define retained account identity and contracts now, so completing the mechanism includes testing their independent execution even though its operational caller comes later. Page-composition planning receives a live exercise showing what this mechanism actually produces.

<a id="decisions"></a>
## Governing decisions

- [Book map objects and qualified access](../decisions/book-map-and-qualified-access.md) defines identities, association targets, authority, acquisition scopes, integration operations and the client Lens.
- [Book organizing and account investigations](../decisions/book-organizing-investigations.md) defines the four questions, designated results, retained side effects, survey gate, execution and injected repertoire.
- [Investigation audience, domain and discovery](../decisions/investigation-audience-and-domain.md) defines classification and evidence access, including discovery independent of actual producer.

The existing common-contribution, association/exposure, qualified-answer, attempt/outcome, execution-ownership, human-output and Session-validity contracts continue to apply. The decisions explicitly identify the limited target-model and organizing-execution changes; this is not another migration away from common contributions.

<a id="completion"></a>
## Observable completion

1. A direct application caller can run book-survey and receive its qualified coverage answer and separate attempt reporting. The agent can establish useful destinations and retain independently discoverable architectural accounts and rationale.
2. A direct page-situation request over an existing PageNode and exact answer collection can return qualified tag suggestions and/or context destinations. Its gate, request identity, reuse, fresh execution and partial/failure outcomes follow the declared contracts.
3. Architectural Survey and Organizing Rationale can be designated during organizing work and executed independently through internal capability. Both routes meet mechanical contracts and have evaluated semantic adequacy on exercised cases.
4. Book objects participate in common qualified additions, revisions, withdrawals, subject initialization and cause-bearing reconsideration. New entries after an empty discovery result are not missed; unrelated map changes do not indiscriminately affect acquired scopes.
5. The book-map Lens exposes all eligible PageNodes, their referenced tags and PageNode-to-PageNode relationships as an immutable qualified snapshot, with supported non-mutating client inspection. No AccountNode path is silently converted into a relationship.
6. Audience/domain declarations and every retained-content acquisition route preserve the architecture/book boundary, including mixed producer outputs and designation of another inquiry's answer.
7. A fresh Cockatiel survey and a fresh-agent page-situation request using a real retained breaker answer exercise the actual integration. The retained record includes readable maps, account and destination grounds, limitations, costs and any inadequacies. Mechanism correctness and investigative usefulness are assessed separately.

A structurally accepted but unhelpful survey does not establish useful organization. Material inadequacies require investigation and repair or explicit human acceptance of a narrowed outcome; they are not hidden by schema success.

<a id="scope"></a>
## Scope and boundaries

Implement the four named investigations, their contracts and production guidance; book objects and qualified organizing attributes; injected human-facing declarations and supported question registration; integration operations; discovery/acquisition and exposure tracking; the client book-map Lens and object inspection; tests, live trials and capability documentation.

Use one book per application Session/configured TypeScript project, under the unchanged-input lifecycle. Book objects need no separate Book association target. Mechanical PageNode registration, relationship establishment, map inspection and independent book account execution remain usable before a qualifying survey. Neither registration nor establishment makes an organizing assertion.

The human-facing repertoire is supplied at build time with implementation bindings. Tests and live trials can use declared stub bindings; stubs identify themselves and report their question, subjects and parameter values when evaluated. Choosing and implementing substantive destination investigations belongs to later page-composition work. That work may use all supported human-facing investigations or a selected subset as the organizer's repertoire.

Not included: page composition, page components, graphical interaction, automatic reconsideration execution, automatic refresh or retagging, cross-Session persistence, changing-source continuity, repository-wide root, multiple books/projects, chapters, tables of contents, reading paths, a runtime plugin system or general filtered acquisition predicates. Assessing connectivity gaps caused by omitting AccountNodes, and any bridging mechanism, is explicitly deferred. The broad audit of existing retained-content client APIs is separately assigned to the backlog; the new APIs must conform now.

<a id="dependencies"></a>
## Dependencies and implementation boundaries

Start from the direct application API and the common-contribution implementation. Confirm the implementation baseline includes the application/CLI separation and terminal Session finalization. Reuse the existing configured provider and live-trial infrastructure, subject-based captured evidence, qualification and result contracts, fresh-execution semantics and controlled producer/dialog test helpers.

The inspected implementation has separate invocation registration and production, Query-result reuse on fresh executions, cross-invocation answer designation, Entity/result targets and exact-use/scope exposure. A production’s own `report.answer` must designate its invocation’s Query result; designating account answers for other inquiries does not report those inquiries as executed. Existing mechanical investigations do not register inquiry identities and therefore cannot directly underlie PageNodes. Recheck these implementation leads at the implementation baseline. It does not yet have book subject/target kinds, audience/domain fields, the new scopes or organizing operations. Existing agent-operation signatures distinguish module and selected-content subjects; expand declaration-driven validation for project, book-object and unordered multi-subject contracts rather than bypassing it.

Likely integration areas are the contribution model/ledger, subject and operation contracts, acquisition/status calculation, dialog acceptance, application catalog/request coordination and retained-access/Lens construction. These are responsibility boundaries, not a prescribed file layout. Introduce concrete book responsibilities where needed, keep TypeScript compiler access behind its existing boundary, and keep trial rendering out of core.

Catalogs remain captured before Session opening. Validate injected signatures, result contracts, parameter guidance, audience and implementation bindings there. Do not hard-code the example repertoire or Cockatiel architecture in organizer logic. Concrete schemas, ID allocation, indexes, batching, tools and numerical safeguards are implementation choices within the decisions.

<a id="milestones"></a>
## Milestones

Milestones are ordered to expose the classification and retention risks before investing in agent behavior. Each ends with a working, tested slice. Keep implementation and verification in the same task unless the human chooses a narrower task breakdown.

<a id="m1"></a>
### M1. Classification and qualified book primitives

Add audience/domain declarations and resolved-domain rules to investigation contracts, retained-item and declaration/grounds domain classification, compatible designation validation, and acquisition enforcement. Classify all investigations implemented before adoption of the audience/domain decision, including mechanical investigations, as human-facing and architecture-domain. Mechanical content produced without a registered inquiry receives its domain through its acceptance contract; this adds no classification declarations to Lenses or producer mechanisms. Extend subject and association-target support to book objects and project/multi-subject contracts, preserving exact reference validation and atomic rejection.

Implement stable node identity from Query result, tag identities and independent assignments, and fixed-endpoint relationship identities with complete atomic operative assertions. Provide controlled internal registration/establishment and contribution operations so a controlled producer acting under a book-organizing investigation contract can build a small mixed map without running an agent. Exercise AccountNode and tag-creation authority through that contract, including rejection of unauthorized production, rather than bypassing the restrictions.

Verify identity reuse, multiple relationship objects for the same endpoints, direction reversal, independent withdrawal/alternatives and unchanged exact content. Exercise classification at acceptance, explicit architecture accounts and declarations/grounds from a book producer, incompatible designations and permitted architecture material in book answers. Check all acquisition routes, including startup, mixed whole-investigram requests, support, referents, concern/cause disclosure, displacement grounds and Lens delivery; classification must not rely only on dialog tool names.

**Exit:** a controlled producer can retain and revise a qualified map and mixed-domain accounts with no access bypass, and existing architecture-only behavior passes relevant regression tests.

<a id="m2"></a>
### M2. Discovery, reconsideration and client map access

Implement registered-question lookup, node-by-tag lookup, relationship endpoint/pair lookup and book association acquisition, with captured scopes, coverage and continuation. Extend status derivation for new registrations, objects and qualified uses, including additions after empty results. Keep target discovery separate from current assertion membership and exact content acquisition.

Add the book-map Lens and typed non-mutating client object access through the application boundary. Map selection exposes PageNodes and eligible tags/relationships only; it does not evaluate inquiries or synthesize omitted paths. Verify snapshots remain exact after subsequent mutations while explicit current access reports new standing/status.

Test a full small-map lifecycle through supported APIs: register, contribute, acquire, revise from the opposite endpoint, withdraw, rediscover and obtain a new snapshot. Include incomplete delivery and continuation over a captured population; test all-history inventories independently of current-only scopes.

**Exit:** a fresh consumer can discover retained questions and map material, inspect qualified page-map snapshots and observe correctly scoped reconsideration without an agent or storage-internal access.

Arrange an intermediate review of M1–M2 under the task protocol. This is the shared semantic foundation for the remaining work; resolve identity, access and exposure defects before building organizer behavior on it.

<a id="m3"></a>
### M3. Executable book accounts and organizing contributions

Implement architectural-survey and organizing-rationale as separate internal investigations with stable unordered subject-set identity, acceptance/result contracts and shared relevant guidance. Architectural Survey uses general organizing principles to identify useful architectural information but receives no particular book's judgments as evidence. Rationale uses retained book objects and accounts without inventing historical motives.

Implement declaration-driven registration and answer-designation tools usable by an organizer, plus retained tag/node/relationship contributions. Exercise first answers supplied by a controlled broader producer and independent direct executions through the real dialog/acquisition/acceptance path. A changed rationale subject set uses a new inquiry and grounded withdrawal of the old designation, never cross-target supersession.

Define the accepted-submission/continuation protocol needed by organizing work. Validate submissions atomically, preserve actual producer exposure across accepted side effects, distinguish final fulfillment from interim retention, and recover from interrupted agent sessions by inspecting accepted state. Retain existing late-submission, cancellation and terminal Session protections. Each organizing execution uses a fresh dialog; conversation reuse across requests and multi-operation dialog grouping remain deferred.

**Exit:** both book account investigations run without the survey gate, organizer-produced answers satisfy the same contracts, and focused live/fixture evaluation tests their relevance, support, required aspects and omissions.

<a id="m4"></a>
### M4. Survey and page-situation application operations

Implement book-survey as one bounded agent session owning adaptive exploration, with mechanical subject discovery before source acquisition. Supply compact qualified startup context, vocabulary, rationale/question lookup and prior survey coverage as defined by the decision. Provide injected repertoire selection and parameter guidance without evaluating prospective destinations. Instruct the survey to update its coverage answer on normal completion when work after an intermediate answer materially changes coverage or unresolved leads, using qualified revision rather than extending the earlier answer implicitly.

Implement the qualifying-survey gate using current designated coverage answers, ordinary reuse and explicit fresh attempts. Retain earlier independent coverage and limitations unless deliberately superseded; failure diagnostics alone neither qualify the gate nor displace a prior answer. A qualifying coverage designation may be accepted during an intermediate submission and remains qualifying even if that same attempt later fails, subject to ordinary Session validity. An unmet gate returns a distinguishable prerequisite-not-met outcome before starting the page-situation agent, without lazily running book-survey.

Implement direct page-situation requests for an existing PageNode, one or more exact answer designations/selections and the identity-bearing need. Validate every member against the originating inquiry; normalize collection order/duplicates and permit displaced exact inputs. The origin may be outside the supplied destination repertoire; newly selected destinations may not. Return typed suggestions, accepted changes, coverage and outcomes; suggested tags exist but are not assigned to the requesting page.

Wire authorization, attribution, cancellation and whole-request resource safeguards through existing coordination. Subsidiary invocation is arranged by later page-composition work, not implemented in this plan. No startup spending is authorized merely by opening the application.

**Exit:** controlled end-to-end tests cover successful, empty, limited, failed and interrupted requests; at least two different injected repertoires, including guided steering parameters, work through common validation. Focused live trials exercise changed production instructions and tune startup/default bounds.

<a id="m5"></a>
### M5. Integrated evaluation and handoff

Run the complete validation below, including the live Cockatiel exercise and direct execution of both book account investigations. Repair observed mechanism and substantive guidance defects, rerun affected cases, and document residual limits honestly. Preserve trial inputs, declarations, actual operation versions, provider/model provenance, usage, accepted content and readable results sufficient for review without relying solely on expired Session references.

Update the capability reference, applicable status documentation and implemented architecture to describe delivered operations, supported subjects, audience/domain, exact/current client access and limitations. Distinguish real organizing/account capabilities from stub destination answers and unimplemented reconsideration. Add repeatable test/trial invocation guidance in the appropriate implementation documentation.

Prepare the integrated review handoff under the task protocol, including the completion-criteria evidence, milestone results, current risks and live output. The human arranges review and decides when the final gate is sufficient. Implementation completion does not depend on subsequent page-composition work.

**Exit:** required checks and reviews pass, the organizing capability is usable and honestly evaluated, and the handoff includes realistic repertoire bindings and readable before/after maps.

<a id="validation"></a>
## Validation

Use existing controlled producers and investigator doubles to exercise real acceptance, evidence acquisition, status derivation and application boundaries. Routine tests do not need inference credentials. A qualifying test survey answer must be registered, produced and designated through supported mechanisms; do not bypass the gate or require a live survey for every test.

Run `npm run check` and `npm test`, plus focused live trials whenever production instructions or agent-facing tool/schema guidance change, following the development workflow. Estimate a finite inference-request cap for the planned scenarios, repairs and retries; count failed attempts and stop when the objective is met. Record unavailable live verification as a gap requiring human acceptance, not as a passing check.

### Mechanism and answer validation

Mechanism verification should cover registration without evaluation, reuse, qualified alternatives/revisions, discovery of retained accounts and rationale, empty versus partial results, fresh-session continuity and scoped reconsideration after relevant additions or withdrawals. Include an initially empty incoming lookup populated by an assertion from the opposite endpoint. Inspect relevant work/cost limits; successful schema validation does not establish useful organization.

Verify survey-answer discovery by a fresh organizer and prerequisite checking: any one standing designation mechanically fulfilling the coverage-answer contract suffices, including qualified limited coverage; standing but nonfulfilling designations and incidental retained artifacts do not. Include multiple alternatives where only one qualifies, and an intermediate qualifying designation followed by failure of that same producing attempt. Check that the designation still qualifies and the failed termination is reported separately; Session interruption/invalidation must not be bypassed. Check ordinary survey reuse versus an explicit fresh run preserving the inquiry identity and earlier history.

Check that page-situation is gated while mechanical PageNode registration, relationship establishment and map inspection are not, and that a survey can establish its own destinations before its answer is designated. Distinguish a failed first survey from a failed fresh run with an earlier qualifying answer still standing; preserve that answer's qualifications and report the failed attempt separately. With no qualifying answer, verify a distinct prerequisite-not-met outcome and that neither the page-situation agent nor a lazy book survey starts.

Exercise fresh surveys that replace earlier coverage answers and ones that retain independently relevant alternatives, checking that unresolved leads and limitations are accounted for.

Verify direct application-boundary page-situation calls, request identity distinguishing organizing needs for the same inquiry and answer selection, ordinary reuse and explicit fresh execution. Check both organizing investigations' agent-facing, book-domain declarations.

Include a controlled page-situation case whose need spans two independently designated answers. Verify acquisition of both exact inputs with their qualifications and request identity distinct from the corresponding single-answer request. Check order-independent, deduplicated identity, rejection of members outside the originating inquiry, and acceptance of displaced designations as exact inputs. The live breaker trial need not use multiple answers.

Controlled mechanism tests may establish a qualifying survey answer through supported registration, production and designation mechanisms, using a controlled producer acting under the book-survey contract and a valid coverage answer. They need not run a live survey for each case or bypass the prerequisite check. Verify that independent book account execution does not require a qualifying survey.

Verify that every suggested tag resolves to an existing BookMapTag, including tags newly created by page-situation, and that suggestions do not themselves assign tags to the requesting PageNode. Tag-creation operations belong to the organizing mechanism rather than page composition.

Verify that the book-map Lens includes all PageNodes, their tags and relationships between them, while excluding AccountNodes, relationships to them and tags unused in the page map. Check that it preserves qualified assignments, relationship alternatives and captured status without inferring connections through omitted nodes. Exercise the non-mutating client APIs and distinguish exact retained results from explicit current lookups. Bounded delivery must preserve the stated map coverage. Verify node reuse across repeated registration, new answers and fresh execution, with node kind following audience. Exercise book-object subjects, their baseline context and order-independent subject-set identity.

Exercise the internal PageNode registration capability independently of the survey, checking reuse and that registration neither evaluates the inquiry nor creates organizing assertions. Verify mechanical BookMapRelationship establishment without an operative assertion, explicit reuse of a selected object, and distinct objects sharing the same endpoints. Verify that page-situation accepts an existing originating PageNode whose inquiry is outside the supplied destination repertoire, and rejects requests supplying only an unplaced inquiry or an AccountNode. Destination selection by organizers must still follow their supplied repertoire.

Exercise different injected human-facing repertoires to verify that selection, guidance and registration follow the supplied declarations rather than a hard-coded list. Verify that repertoire validation rejects entries not designated human-facing. Test runners may provide stub implementations with test-specific names and signatures; no stub implementation of a proposed real investigation is required. Include an investigation with guided steering-parameter choices, checking selection from the supplied choices, registration validation and parameter-sensitive inquiry identity. Record which repertoire each live trial used and distinguish organizing quality from untested destination answers.

Verify discovery by registered investigation across different subject sets, including unanswered questions, repeated executions and answers produced by another investigation. Exercise new registrations and changes to acquired answers under scoped reconsideration.

Verify rationale replacement across changed subject sets through addition on the new inquiry and withdrawal of the old designation, with replacement references in the withdrawal grounds. Check discovery of current answers and historical replacement references, and preserve standing accounts with overlapping subjects when no replacement is asserted.

Verify fixed and subject-derived domains, including human-facing audience and architecture-domain classifications for investigations implemented before adoption of the audience/domain decision, acceptance under explicit output contracts, and rejection of incompatible answer designations. Verify domain classification of mechanically produced retained content without a registered inquiry. Include acceptance of permitted architecture-domain content in book-domain answers and rejection of book-domain content in architecture-domain answers. Exercise the domain boundary across supplied context, mixed contributions, whole-investigram requests, support and referent discovery, association and answer acquisition, concern and cause disclosure (including displacement grounds), and Lens delivery. Check that permitted selections disclose their scope and preserve provenance. Registered-question discovery must follow inquiry domain regardless of the registering or producing investigation.

Exercise an organizer's architecture-domain account designations and Entity associations under the Architectural Survey contract, including supersession and withdrawal with architecture-domain grounds. Verify that architecture-domain investigators can discover and acquire those uses and permitted grounds. Include concerns rooted in book-domain changes: acquisition must preserve truthful qualification and disclosed bounds without leaking book-domain grounds or recording withheld content as acquired. Trials assess whether architectural declaration grounds exclude organizing judgments, as they do for account prose.

Build-time evaluation should also assess whether accounts substantively answer their identified inquiries, using live trials with real projects and/or controlled fixtures whose relevant facts and expected coverage are understood. Exercise both accounts designated during the broad survey and answers produced by directly running the book account investigation. Assess relevance, required aspects, support and material omissions, allowing different defensible explanations rather than requiring exact wording. These evaluations can reveal inadequate guidance, mismatched designations or poorly defined inquiries; they provide evidence about the exercised cases, not a runtime guarantee that every accepted answer is adequate. Include whether Architectural Survey accounts keep architectural findings distinct from organizing judgments when produced during book-domain work.

<a id="live-exercise"></a>
### Live exercise for page-composition planning

All human-readable trial renderings, including the book map and any displayed organizing answers, are human-facing Presentations. Verify the human-output boundary for every exposed field, including tag descriptions, relationship grounds and qualification/status details. Machine-facing API delivery and an answer’s agent-facing designation do not exempt its human rendering. Disclose representation limits where additional investigation is needed for adequate explanation.

The live Cockatiel trial uses realistic repertoire declarations with meaningful questions, supported subjects, parameters and selection guidance, backed by stubs that report their question and arguments if evaluated. The declarations must make the proposed destinations intelligible for assessing organizing usefulness; no fixed set of investigation names is required. Retain the declarations and stub bindings with the trial for page-composition planning to reuse or adjust. Separate mechanism tests can use arbitrary test-specific declarations.

If any destination is evaluated using a stub, the trial record and readable map rendering identify that destination and its answer as stub-produced. Answer availability in the map does not by itself establish that a substantive architectural explanation was produced.

Earlier source-inspection explorations suggested useful procedure but were not autonomous discovery tests or live organizer trials. Establish the current Cockatiel basis explicitly; historical Session handles and prior mechanical delivery costs are not current evidence.

To provide the exercise requested for page-composition planning, the implementation must run a live book survey on a fresh Cockatiel map and a page-situation request using a breaker investigation answer. That input must be a real retained answer, which can come from an existing implementation declared human-facing even when candidate destinations use stubs. The trial setup establishes its PageNode before calling page-situation; the originating investigation need not be in the supplied destination repertoire. The page-situation request must be able to use a fresh agent session. Retain the inputs/basis, map before and after, supporting accounts, candidate questions and grounds, acquisition/work choices, stopping outcomes and missed connections. Include a readable rendering of the book-map Lens result for page-composition planning to inspect. Record sparse and unhelpful results honestly. A bulkhead entry is an optional comparison, not a required expected destination.

Assess architectural usefulness separately from mechanism correctness. Can the guide help someone discover who supplies a policy's action, what state calls share, and useful contexts or contrasts for the breaker account? Record the actual named inquiries and subjects found; do not hard-code the illustrative answers into the survey instructions or success criteria.

<a id="risks"></a>
## Risks

| Risk | Treatment |
| --- | --- |
| Book information can escape through an overlooked acquisition route | M1 inventories all delivery paths and tests mixed content, support/referents and captured Lens selections, including negative cases. Do not enable organizing content before the boundary is complete. |
| Incremental side effects extend the existing execution contract | The decision narrowly permits organizing submissions. M3 verifies accepted-state recovery and actual exposure; preserve fresh dialogs and leave conversation reuse and multi-operation grouping deferred. |
| Fine account identities conceal broad producer exposure | Preserve actual shared history. Account partitioning must not invent independent production or promise narrowly targeted reconsideration. |
| Acquisition scopes cause too many or too few warnings | Test additions after empty results, both endpoints, role changes, independent alternatives and unrelated objects. Conservative endpoint tracking is permitted; silent missed changes are not. |
| A survey creates a plausible but unhelpful guide | Evaluate actual question/subject choices, grounds, coverage and missed connections. Use neither prose exact-match tests nor hard-coded Cockatiel destinations. Revisit guidance/contract if semantic evaluations fail. |
| Source and startup expansion dominate cost | Start with bounded qualified hierarchy/vocabulary and on-demand acquisition; measure actual work, repeated acquisition and stopping behavior in live trials. |
| Stub answers create a misleading impression of explanation quality | Mark each evaluated stub destination in records/renderings. Keep substantive repertoire validation assigned to subsequent work. |
| Existing client APIs may not meet the newly adopted access principle | New APIs conform in this plan; the separately drafted backlog item assigns assessment/remediation of existing ones. No retroactive conformance claim. |

Implementation chooses concrete content schemas, operation/tool packaging, batching/index strategy and resource thresholds. Establishing a relationship without an assertion remains valid; batching it with the first assertion is an optional way to reduce avoidable scope noise. Shared general guidance for architectural-survey is deliberate and does not deliver retained book judgments.

<a id="handoff"></a>
## Handoff to page-composition planning

Supply the retained live exercise, readable book-map Lens result, realistic declarations and explicit stub bindings, and any observed integration needs. Subsequent planning owns its initial human-facing repertoire and substantive implementations, including validating that their explanations deliver what their declarations promise.

Recommend a page-composition trial where a broader-than assertion reverses direction: an original Projection preserves its original link while fresh composition considers current roles before offering broader context. This is a recommendation to that work, not an additional completion gate here.

The integration contract already supports creating PageNodes for any supported human-facing inquiry, grounded relationship revision and page-situation requests for origins outside the organizing repertoire. Page composition selects its own tags from the retained vocabulary and suggestions, and cannot independently create BookMapTags.

<a id="document-changes"></a>
## Associated document changes

Promotion adds the three decision records and this plan, revises the application specification, core concepts and architectural constraints, and updates decision/plan indexes. It adds the retained-content client-API audit to the backlog, together with separately scoped follow-up candidates carried from the design. Earlier declaration and producer-execution decisions receive precise partial-supersession mappings.

Implementation updates capability/status and descriptive architecture documentation only as functionality is delivered. No foundation revision is needed. Steering maintenance and disposition of exploratory notes remain separate human-directed work.
