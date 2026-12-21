# Core Concepts

This document states PostCode's governing cross-cutting architectural terminology and the relationships necessary to define it. It says what the terms mean now; accepted [decision records](decisions/) preserve why the concepts were adopted or changed. It conforms to the adopted [product design](../foundation/product-design.md), which establishes research concepts and commitments. The [application specification](app-specification.md) governs intended behavior and high-level application design. Binding cross-cutting rules that implementations must follow are stated separately in [architectural constraints](architectural-constraints.md).

This document is not an exhaustive ontology or an inventory of implementation types. It defines only concepts and distinctions that need to remain stable across plans and slices. Definitions do not prescribe classes, interfaces, schemas, storage, module boundaries, or language-specific representations. Examples illustrate meanings, not a list of implemented capabilities.

Semantic changes require explicit human agreement and a corresponding accepted decision record, with both updated in the same commit. For every defined term, include a term-level `*[decision: ...]*` link to the decision that established or most recently changed its general definition. When a later decision makes a localized semantic addition or change without replacing that term-level provenance, add a `[[...]]` decision link at the end of the affected sentence or paragraph. Follow the [development workflow](../dev/workflow.md#documentation) when changing this document. If this document and an accepted decision disagree, treat the inconsistency as an unexpected finding rather than silently choosing or reconciling them.

## Subjects and program information

### Entity

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

An **Entity** is an explicitly identified thing in the system under study, distinct from claims made about it. Modules, symbols, groups, states, instance roles and deliberately identified architectural relationships or patterns can be Entities. Not every relationship claim, edge, content item or addressable record is an Entity. Identification of a relationship does not establish its occurrence or behavioral conditions.

A common identity preserves explicit reference within the supported Session independently of names and descriptions. An Entity can have no attributes. Qualified names can coexist and their origins distinguish assigned labels from names in the system under study. Reusing identity does not endorse any description. [[Informands](decisions/attributes-and-entries.md#informands-and-definitions)] [[Names](decisions/attribute-acquisition.md#name-lookup)]

Provider-native identity is resolved under its method and scope before common identity allocation. Existing mechanical identity guarantees remain method-specific; interpreted identity is an explicit qualified identification, not a guarantee of unique discovery. Hypothetical and intended Entities inherit the account's modality and provenance. Correspondence across independent accounts or program states requires qualified analysis; matching names alone does not establish it.

Exact reference, native identity, implementation identifier, displayed label and continuity of human attention are distinct. Displacing identifying information does not change what an exact Entity ID denotes. Historical-name lookup preserves qualification and ambiguity rather than silently turning a remembered name into an authoritative current description.

### Subject

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

A **Subject** is what a Lens investigates or a claim concerns. It is a role, not another Entity kind. Entities, book objects, collections, architectural relationships, qualified changes, investigrams and exact selected information can be subjects where the method supports them. A configured project can be an inventory subject without denoting an executable entry point or a Workspace. [[Book-object subject extension](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)]

Subject designation does not establish a captured basis, input binding or correspondence. A question about a module across states preserves those separately identified states; a question about an identified removal preserves its change and supporting evidence. Subjects can concern implemented, hypothetical or intended architecture within the capability's supported modalities. [[Open-ended subjects](decisions/coordinated-views-and-qualified-results.md#keep-subject-open-ended-and-state-designation-explicit)]

An investigation of selected content preserves the exact selected investigram/content/designated answer as its subject, with its originating Inquiry and applicable standing available separately. It does not silently follow the Inquiry's current designations. A selected phrase need not be registered as an Entity. [[Exact prior information](decisions/qualified-answers-over-contributions.md#exact-prior-information-as-a-subject)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Book-object subjects carry typed identity and defining information, such as a node's underlying inquiry or a relationship's immutable endpoints. Their qualified attributes and support are acquired separately. Architectural Survey uses an unordered nonempty subject set. Node Characterization identifies one BookMapNode. Organizing Focus is explicitly established and its book-object outputs do not form an identity-bearing subject set. [[Focused book inquiries](decisions/focused-book-organization.md#investigation-contracts)] [[Book subjects](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)]

<a id="query-result"></a>
<a id="inquiry"></a>
### Inquiry

*[decision: [Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity); [Inquiry identity and establishment](decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment); [Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]*

An **Inquiry** is a continuing identified application of an [Investigation](#investigator). It includes the informand retaining its answers and persists when the answers attribute is empty. The older term **Query result** denotes this same identity, distinct from a software Entity, each execution and any Projection. Ordinary inquiry identity uses operation, effective subjects, parameters, selected context and result requirements. Required analysis content participates in request equivalence. Sharing useful supporting information does not make different requests the same. Explicit establishment allocates an identity for a continuing inquiry. Later executions select it rather than reconstructing it from mutable answer content. The registered operation and result contract stay fixed for the inquiry's lifetime. [[Inquiry identity](decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment)]

An invocation records a particular request or execution context. A new action or fresh execution does not by itself change the continuing inquiry. Equivalent ordinary requests reuse identity. Equal prose does not merge explicitly established inquiries. Changing an operation or result contract identifies a different inquiry. When supplied together, a new inquiry and its first answer are established atomically. An operation's establishment contract can require that first answer. Discovery supplies identity and applicable defining information, while qualified briefs in answers require acquisition.

A **result designation** is an immutable entry in the inquiry's answers concern attribute. It selects exact content or entries, possibly across investigrams. Every accepted designation mechanically fulfills the inquiry's result contract without establishing truth or full semantic adequacy. Preserve actual authorship and publication inputs for supplied answers. Later declarations can add alternatives, supersede or withdraw exact designations. They preserve earlier selections and content ownership. Recency gives no priority. A failed replacement leaves earlier answers standing. [[Inquiry attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] [[Answer acceptance](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]

An application Lens may select designated information into a Projection under its own contract. Projection identity, exact historical access and ordinary reuse of supporting work remain distinct from inquiry identity. [[Qualified answers](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse)]

### Claim

*[decision: [Architectural subjects](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

A **Claim** is the information asserted by an analysis result. Its content is distinct from the Claim context that qualifies it and the outcomes of the request and any executions that helped produce it. Information about an entity and an assertion of a relationship are examples of claim content. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Claim does not mean proven fact. PostCode's qualified information distinguishes mechanically derived facts, recorded assertions, scoped observations, and interpretations. Establishing that documentation records a statement is different from establishing that the statement is true; establishing its association with a subject is another claim. This vocabulary does not require these distinctions to form one exhaustive record taxonomy.

### Property

*[decision: [Subject facets](decisions/association-organization-and-exposure.md#properties-facets-and-derived-status)]*

A **Property** is a characteristic of a subject about which information can be requested or asserted. A claim supplies information about such a characteristic in a particular context; naming the property alone does not establish its value or whether it holds. For example, rejection of duplicate identifiers may be investigated as a behavioral property, while test evidence and interpretation support different claims about it.

Property is descriptive vocabulary here. It does not imply a source-language field, an accessor, a separately addressable record, or a universal property schema.

### Relationship

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

An **architectural relationship** is a connection in the system under study, such as containment, dependency, a call or documentation about a subject. A relationship claim asserts a connection with its own Claim context; participants need not all be Entities. Its meaning is distinct from depiction as an edge.

A relationship may be deliberately identified as an Entity for continued reference, while claims about its occurrence, participants and conditions remain qualified content. A mechanical edge does not automatically receive that identity. References between records alone assert no architectural relationship.

**Investigram relationships** organize retained contributions through provenance, exposure and amendment information. **Entries** assert qualified uses of information in attributes. Both differ from relationships in the described architecture. Shared representation does not merge their meanings. [[Entries](decisions/attributes-and-entries.md#entries-and-declarations)]

**BookMapRelationships** situate inquiries in a book. They do not assert relationships in the software under study. Their fixed endpoint identities are distinct from qualified assertions of type, direction and applicable perspectives. [[Book map](decisions/book-map-and-qualified-access.md#architecture-overview)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Facet

*[decision: [Subject facets](decisions/association-organization-and-exposure.md#properties-facets-and-derived-status)]*

A **Facet** is a property used as a compact classification dimension for describing, filtering, grouping, or comparing subjects, including entities and investigrams. A claim supplies its value, and Claim context supplies its qualification. Different facets may overlap and need not share one representation or value type. For example, a module may be both external and declaration-only.

Facet names a role played by a property, not a separate record category or a special epistemological status. It does not imply a universal facet schema.

A conceptual facet describes the subject in terms useful to the investigation. A source facet describes its source-level representation or implementation mapping. Language-specific knowledge can establish a conceptual facet; language-specific does not by itself mean source-level. Facet names do not determine the strength of the supporting claim.

## Evidence and qualification

### Evidence

*[decision: [Initial core concepts](decisions/initial-core-concepts-decisions.md#distinguish-claim-content-evidence-qualification-and-evaluation)]*

**Evidence** is information or material used to support or assess a claim. Sources include program text and structure, recorded documentation and history, tests, and runtime observations. Evidence can also bear against an explanation. Its relevance and what it establishes depend on the claim and the method used to assess it.

Evidence is distinct from the conclusion drawn from it. A source reference identifies supporting material; it is not itself a guarantee that the material establishes the claim. Source evidence includes implementation mappings and locations, which are different from conceptual entity names or labels. Source acquisition and agent access are distinct from human presentation. Human-facing attribution, intelligible source-derived assertions and implementation mappings preserve provenance and epistemological status without requiring source-language literacy; captured source can remain available through defined machine evidence interfaces. [[Human output boundary](decisions/human-facing-architectural-representations.md#human-output-boundary)]

### Claim context

*[decision: [Initial core concepts](decisions/initial-core-concepts-decisions.md#distinguish-claim-content-evidence-qualification-and-evaluation)]*

**Claim context** is the qualification of a claim: its evidence or source references, provenance and method, scope, epistemological status or guarantee, and limitations. Context can apply to a result set, including a projection, with narrower context for particular claims or subjects.

**Provenance and method** describe where information came from and how it was obtained. **Scope** describes the program state, population, execution, or other circumstances to which the claim applies. **Epistemological status or guarantee** describes what can safely be concluded. **Limitations** describe relevant bounds on that conclusion. These are related aspects of qualification, not interchangeable measures of confidence.

Where a claim or result concerns multiple program states, its context preserves which captured states support which information, their meaningful order or roles, and capture or observation limitations. Presenting results together does not establish that they describe a synchronized snapshot. [[Bindings and refresh](decisions/coordinated-views-and-qualified-results.md#preserve-immutable-results-under-bindings-and-refresh)]

An observation about the investigated program concerns a particular observed execution or circumstance. An observation of PostCode use records an interaction or resulting view. The latter is evidence of that experience, not automatically a current claim about the investigated program.

<a id="architectural-modality"></a>
### Architectural modality

*[decision: [Architectural modalities](decisions/specialized-architectural-investigation.md#architectural-modalities)]*

**Architectural modality** distinguishes what an account concerns: implemented architecture describes actual software, supported and qualified by implementation evidence; hypothetical architecture describes alternatives without implying acceptance, feasibility or realization; intended architecture describes accepted requirements or design decisions. Modality is distinct from provenance, method and epistemological status. An implemented account can be interpretive, and exact recording of a proposal establishes neither its acceptance nor its feasibility. Observed behavior is execution-scoped evidence, not a further modality.

Lens applicability depends on method. A transition from proposal to intention preserves its provenance and history; sharing an account does not establish participant agreement or confer authority on PostCode's interpretation.

## Evaluation and analysis context

<a id="program-inputs-bindings-captured-states-and-projection-requests"></a>
<a id="captured-basis"></a>
### Captured bases, program inputs and Projection requests

*[decision: [Inputs and captured bases](decisions/qualified-answers-over-contributions.md#application-answers-and-captured-bases)]*

A **captured basis** identifies the specific input material used for a Lens application. It may contain one or more program states, observations, participant-supplied architectural material, earlier Projections or other retained qualified contributions. Preserve the contributions' provenance, scope and limitations, their associations with the information they support, and meaningful roles or order. Including material does not establish its truth or agreement with other material. Earlier PostCode output remains a qualified artifact, not independent repository evidence.

A **program input** is a designated source of program information, such as a repository revision, working tree, index, execution or observation stream. Its **binding policy** determines which state is used when a request is performed. For revision-oriented inputs, following resolves a changing input again and pinned continues to use the same captured program state.

A **captured program state** is program information captured from a designated input, with attributable scope, capture timing and limitations. It is one possible basis contribution and need not be exhaustive or atomic. An input designation or Session identifier alone is not a captured basis.

A **Projection request** designates applicable inputs, a subject, a Lens and Lens parameter values. Execution identifies the material actually used as the result's captured basis. Binding policies apply where the input supports them; participant material and earlier Projections do not acquire following or pinned policies by analogy. Repeating a request is distinct from presenting an exact retained Projection. A Session supplies analysis and reference context, not an input binding.

Retained content supplied to a producer contributes to its captured basis with its actual coverage, role, provenance, qualifications and limitations. Delivery alone establishes neither reliance nor evidential support. A reference alone supplies no content. The content, entries and status snapshots selected into a Projection contribute to its captured basis separately from production inputs and captured program states. Answer assembly and retrieval create no production exposure. [[Production and selection](decisions/qualified-answers-over-contributions.md#application-answers-and-captured-bases)] [[Delivery roles](decisions/attribute-acquisition.md#delivery-roles)]

### Request resolution

*[decision: [Lens application and request outcomes](decisions/lens-application-and-request-outcomes.md#coordinate-qualified-subject-resolution-outside-lens-implementations)]*

**Subject designation** is how a request identifies its subject, such as a literal name, precise Session reference, configured project or repository. It is distinct from the resolved subject and from Lens parameters. Request coordination uses qualified population information and Lens applicability/cardinality to resolve a valid application; it obtains missing program information through Evaluation and core construction.

A settled plan identifies resolved subjects, Lens and normalized parameters, applicable input context, and information/Presentation requirements and choices. Settlement does not guarantee Evaluation success or complete materialization. Planning has an outcome even when no valid application can be settled. An unsettled planning outcome is delivered as a **resolution result** containing the request, candidates, reasons, consequential choices, qualifications and prerequisite attribution. This returned information can be retained by an interface without a Session-addressable planning object or observation storage. It does not become a Projection merely because it describes why an application cannot proceed. Existing qualified prerequisite results and valid-but-failed/unavailable answer selections retain their own semantics and lifetimes. [[Resolution-result lifetime](decisions/lens-application-and-request-outcomes.md#return-unsettled-applications-as-resolution-results)]

These definitions do not prescribe materialized planning stages, a general planner or a universal output schema. Reference validity remains governed by the Session lifecycle; keeping returned information does not extend it.

<a id="evaluation"></a>
### Request Evaluation and Inquiry Execution

*[decision: [Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]*

**Request Evaluation** (Evaluation) is PostCode's attempt to obtain requested information through applicable analyses, reuse and executions, including subsidiary work. Information requirements include those arising from lenses and standard expansions requested by Presentations or by explicit or default content requirements of the request. These requirements do not require a Presentation to be instantiated. [[Direct content requirements](decisions/internal-application-api.md#requirements-and-presentations)] Execution constraints describe the conditions under which the attempt is made, rather than the question the lens asks.

Requirements can also arise from system-initiated investigation serving an explicit parent request or authorized autonomous work. [[Investigation initiation](decisions/research-question-driven-observation.md#investigation-attribution)]

Applicable analyses include mechanical and agentic production of qualified investigrams through a shared contribution boundary. Operational protocols can differ. Acceptance does not flatten their method guarantees. [[Production and execution](decisions/common-analysis-contributions.md#production-and-execution)]

A **Request Evaluation Outcome** describes the overall attempt, including applicability, availability, execution state, materialization, resource use and reasons for failure or stopping. **Materialization** is how much of the requested information has been produced.

An **Inquiry Execution** (Execution) is one run of an Investigation addressing an Inquiry. Its **Inquiry Execution Outcome** describes what happened in that run. An Evaluation can involve several runs or none. Reuse adds no run. A single run can publish answers for other inquiries without executing them.

An outcome can exist without a produced claim or entity, and an incomplete attempt can have usable qualified results. An established empty result is therefore different from the absence of a result. Operational outcomes and Claim context describe different things even when an outcome helps explain a projection's coverage or limitations.

Contribution validity, answer-contract fulfillment, request and execution outcomes and substantive correctness are distinct. Accepted answer designations fulfill their contracts, including explicitly permitted limited forms. Conformance does not guarantee success or truth. Structural/reference and authority/capability failures reject a submission. Otherwise valid and authorized coverage or fulfillment shortfalls permit terminal content-only retention after bounded repair, with none of the submission's declarations or bundled inquiry establishments applied. Report retained findings, rejected declarations, host-detected shortfalls and producer-reported inability distinctly. Earlier accepted work remains intact. [[Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]

<a id="investigation-initiation"></a>
### Investigation initiation

*[decision: [Investigation attribution](decisions/research-question-driven-observation.md#investigation-attribution)]*

**System-initiated investigation** is additional investigation PostCode initiates without a separate human or external-agent request for that work. It can be **request-scoped**, serving an explicit parent request, or **autonomous**, with no parent request. The initiating actor is distinct from the actor authorizing the parent. Selecting unspecified elements to answer an expressed information need is request interpretation; the selected answer remains explicitly requested work. Obtaining additional qualified information needed to resolve the request can be system-initiated investigation.

Request-scoped work serves its parent. Work outside that purpose or continuing after the parent's satisfaction or cancellation is autonomous. A nested request from a running investigator initiates request-scoped work within the originating Evaluation. The calling execution, the inquiry requested and any execution that supplies an outcome are distinct. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)] [[Attribution](decisions/shared-request-budgets-and-stopping.md#attribution)]

A **nested request report** tells the waiting caller what happened to that subsidiary request, including any refusal, reuse or execution. It is distinct from an execution record, the overall outcome and acquisition of qualified findings. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)] [[Reports and acquisition](decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)]

Resource governance and attribution obligations are in the [architectural constraints](architectural-constraints.md#investigation-initiation-and-request-attribution). These meanings do not prescribe a scheduler or separate visible View.

<a id="investigator"></a>
### Investigation and producer

*[decision: [Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity); [Production and execution](decisions/common-analysis-contributions.md#production-and-execution)]*

An **Investigation** is a reusable procedure for answering a kind of question. Its contract specifies capabilities and classification rules. In ordinary prose, investigation can also mean investigative work. A **producer** is the operational role that supplies analysis contributions for validation and retention. Mechanical and agentic mechanisms are current examples, not an exhaustive taxonomy or mandatory shared execution protocol.

An **investigating agent** conducts a dialog with PostCode, uses supplied context, requests supported evidence and submits contributions. Interpretation describes the epistemic character of explanatory judgment, not every investigation's result. The agent boundary retains its restricted evidence access, resource and credential contracts. A mechanical producer retains its own analysis and failure contracts. The common mechanism accepts immutable investigrams with truthful method provenance and qualification.

<a id="investigation-audience-and-domain"></a>
### Investigation audience and domain

*[decision: [Investigation designations](decisions/investigation-audience-and-domain.md#investigation-designations)]*

An Investigation contract declares its **audience** as human-facing or agent-facing. Audience is independent of the caller or production mechanism and does not certify readability. Human-facing delivery remains subject to the human output boundary. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

An Investigation contract declares **Domain** directly or gives a rule for resolving it from supported subjects. Each Inquiry has a resolved Domain. Architecture concerns software architecture. Book concerns organization of accounts and pages. A supported mixed-content explanatory inquiry is in Book. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Independently acquirable retained content has the stable Domain of its producing Inquiry. For mechanical production without a registered inquiry, the acceptance contract supplies the Domain. Designation, scoping, selection and Projection construction preserve classification. An Architecture answer excludes Book content. A Book answer can include permitted Architecture content. [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

An attribute's definition and entries share the Domain fixed by its acceptance contract. Declarations and their grounds must satisfy that Domain, including on displacement. Only producers in that Domain may author or revise them. An Entity can carry distinct attributes in both Domains. [[Attribute Domain](decisions/attributes-and-entries.md#domain-of-an-attribute)] [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

An investigation can produce a new account for another audience without changing the domain of the information explained or relabeling the original account.

<a id="session"></a>
### Session

*[decision: [Transient analysis sessions](decisions/transient-analysis-sessions.md#session-as-the-analysis-and-reference-context)]*

A **Session** is a continuing context for investigation, retaining subject-reference bindings, captured evidence, analysis results, request and execution outcomes, and Projections. Its accumulated information can grow as requests require additional analysis or inputs. A session is not an immutable description of a fixed, completely observed input set, a workspace of managed views, or a following binding for changing program inputs. [[Input bindings and Session context](decisions/coordinated-views-and-qualified-results.md#define-request-inputs-and-captured-states)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Within a session, a reference once bound to an entity cannot be rebound. Evidence and published results retain their content, supporting context, and qualifications when later work adds information. Session membership alone does not establish a claim's evidence, completeness, or guarantee.

References bound to investigrams, items, attributes, entries, Inquiries and result designations retain their exact meanings. Later declarations change derived standing while preserving identity and captured content. [[Entries](decisions/attributes-and-entries.md#entries-and-declarations)] [[Immutable contributions](decisions/common-analysis-contributions.md#immutable-analysis-contributions)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

The initial session opens one configured project and assumes its relevant inputs remain unchanged. Detection of a relevant change invalidates the session for further investigation; detection is best-effort and capture remains non-atomic. This does not establish earlier contents of an input first observed later.

A transient session ends with its process. References have meaning within the active session. Research records may use a Session identifier to correlate captured interactions; it does not establish the evidential basis or consistency of architectural claims. Research recording is distinct from the provenance and qualification required by retained results and may be absent in ordinary non-research use. Persistence and any future validity policy for reopening a session are separate decisions. [[Research capture](decisions/research-question-driven-observation.md#research-capture)]

Immutability is a property of retained information, distinct from retention duration, disposal, persistence, and availability after restart. It does not imply immutability of focus, layout, or derived current status. See the [retained-information constraints](architectural-constraints.md#session-references-and-retained-information) for the obligations. [[Immutability and retention](decisions/application-specification-boundaries.md#distinguish-immutable-information-from-retention-policy)]

## Investigation and representation

### Lens

*[decision: [Results over captured bases](decisions/research-question-driven-observation.md#results-over-captured-bases)]*

A **Lens** describes the aspect of a subject being investigated: the question being asked. Lens parameters refine the information requested, such as direct versus transitive callers. A Lens may use multiple analyses, evidence sources, reusable operation outcomes or qualified Projections to produce its answer. Its method preserves the provenance, qualifications and limitations of those contributions. “Composite Lens” is descriptive language for a method, not a separate architectural category or a requirement to use other Lenses for every analysis contribution.

A Lens is distinct from the operations supplying its information and from the Presentation coordinating its result with other results. Combining several Projections in a View need not produce another Lens answer. A summary Lens produces a qualified account; a summary View may instead coordinate separately qualified answers. [[Summary Views and navigation](decisions/coordinated-views-and-qualified-results.md#allow-summary-views-independently-of-summary-lenses)]

A Lens definition makes its question, applicability/cardinality, parameter meaning, requirements and prospective result contract explicit. The question is a conceptual information need rather than necessarily a user-supplied prose question. Subject-specific implementations can realize one Lens through different work and result contracts. The selected implementation remains attributable through its versioned method and provenance, separately from the Lens identity. Shared authoring declarations may define a Lens and its default operation conveniently; requirements and reusable operation identity remain distinct. [[Explicit Lens meaning](decisions/lens-application-and-request-outcomes.md#represent-lens-meaning-independently-of-lookup-and-implementation)]

A Lens invoking a follow-up option can delegate its specific question to an exact retained qualified follow-up option. The default result contract permits qualified supported content; a promised specialized form, such as a diagram, is explicit. The option's owner/key and meaning remain attributable. [[Guidance](decisions/structured-architectural-explanation.md#qualified-guidance-and-illustrations)]

### Projection

*[decision: [Results over captured bases](decisions/research-question-driven-observation.md#results-over-captured-bases)]*

A **Projection** is the qualified information produced by applying a Lens to a subject and a captured basis, with particular Lens parameter values. It includes its content and the qualifications needed to understand what that content establishes. The subject may be a collection. Requests designate applicable inputs; the result identifies the specific material actually used. Associations of basis contributions with claims and evidence, and meaningful ordering or roles among contributions, are part of interpreting the result.

A Projection is an object in PostCode's analysis model, addressable within its Session, identifying its subject, Lens, Lens parameters and session context, with references to selected claims, their captured supporting basis and method context, and relevant request and execution outcomes. Session membership and a branch designation do not themselves establish that basis. A Projection is distinct from the Evaluation and from a rendering of its result. [[Domain terminology](decisions/investigation-audience-and-domain.md#projection-terminology)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Retain failure or unavailability diagnostics in request or execution history and attributed reporting. Failure to supply an answer does not make the diagnostics part of a Projection. A no-current-answer selection is distinct from established empty findings. Outcomes that qualify selected information, including mechanical unavailability and applicable limitations of partial content, remain part of the qualified answer. Exact answer presentation does not replay an attempt-only diagnostic. [[Attempt and answer outcomes](decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

A produced Projection retains the information selected for that result. Later accumulation or input changes do not mutate its captured basis, selected content or qualification. For revision-oriented inputs, a following binding resolves a changing input again on subsequent requests; a pinned binding continues to use the same captured program state. A result from newly captured input identifies that new basis without changing earlier results. Pinning the input does not mean redisplaying an exact retained Projection. Reusing or rendering a retained Projection need not establish a different answer. For mechanical analyses, equivalent inputs, methods, requirements and completed evaluation preserve deterministic semantic content. Later evaluation may add information missing from incomplete work without changing the earlier Projection or outcome. Presentation choices describe how supplied information is shown and do not redefine the Lens question. [[Immutable information](decisions/transient-analysis-sessions.md#immutable-information-within-an-accumulating-session)] [[Bindings and refresh](decisions/coordinated-views-and-qualified-results.md#preserve-immutable-results-under-bindings-and-refresh)]

A Lens selects engine information according to its question/method contract. It can select answer designations of an Inquiry, but these are not Projections and there is no required one-to-one Lens/invocation/investigram mapping. Preserve exact content, entries, qualification and status selected for the answer. Current designated answers retain equally standing alternatives. Method-specific answers retain that method's findings with applicable history available. An exact Projection does not acquire later changes. [[Lens selection](decisions/qualified-answers-over-contributions.md#lens-answers-and-engine-selection)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Otherwise identical qualified answers have repeatable logical identity within the supported Session, independently of subject designation or lookup route. Equality uses the decision’s [canonical effective-input set](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse), including Session context, method version and meaningful subject order/roles. Invocation-specific resolution information has a separate owner; answer-relevant qualification remains in the Projection. This preserves full immutable payload consistency without requiring physical memoization or cross-session identity. [[Qualified answer identity](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse)]

### Investigram

*[decision: [Immutable analysis contributions](decisions/common-analysis-contributions.md#immutable-analysis-contributions)]*

An **Investigram** is an immutable, addressable analysis contribution produced mechanically, agentically or by another supported mechanism. It contains or resolves to:

- **Analysis content:** keyed content items containing findings and explanations, including prose and specialized structured information.
- **Referent information:** explicitly identified things the contribution concerns, separately from its selected subject and evidence. A prose mention alone is not a referent reference. A separate free-form description of the investigation subject is not required; exact selected content and its recorded context identify a selected-content subject.
- **Evidence context:** supporting material and its claimed relationship to the information.
- **Provenance:** producing operation, selected subject/context, method, basis and actual input deliveries.
- **Qualifications:** attributable Claim context for content and organizing judgments, including narrower scope and limitations.
- **Organizing metadata:** where supplied, dynamic attribute definitions, declarations, qualified follow-up options, illustrations and inconsistency reports. [[Definitions](decisions/attributes-and-entries.md#informands-and-definitions)]

Successful submission acceptance is atomic, with flat contribution ownership even in a nested request. A terminal coverage or fulfillment shortfall may instead retain only valid, reference-closed content after repair. No declaration, identity or attribute definition proposed by that failed submission takes effect. Report partial retention separately. Structural, reference and authority failures permit no partial retention from that submission. [[Acceptance boundary](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)] [[Establishment](decisions/attributes-and-entries.md#informands-and-definitions)] [[Establishment and ordering](decisions/nested-evaluation-and-acquisition.md#ordering)]

Different producers in one pool retain separate provenance and exposure. Content can be referenced across owners without copying or strengthening it. A declaration-only contribution needs no artificial root. Addressable items without entries remain discoverable through their owning investigram and available for later acquisition and use. [[Qualified uses](decisions/attributes-and-entries.md#entries-and-declarations)]

An investigram is not globally replaced. Later declarations can displace particular uses, leaving original items, metadata, qualifications and identity intact. The contribution is not an Inquiry, a Projection, a program Entity merely by being addressable, or an accepted architectural intention merely because it was retained. Arbitrary participant-supplied documents are not automatically investigrams. Their intake and use remain separately qualified. Analysis content retains the actual epistemic guarantees of its method. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

<a id="interpretation-content"></a>
<a id="analysis-content"></a>
### Analysis content and content items

*[decision: [Content contracts](decisions/structured-architectural-explanation.md#content-and-catalogue-responsibilities)]*

**Analysis content** is an investigram's substantive information. A **content item** is an addressable keyed portion of it. Its **content type** identifies a supported structure; its **content-type contract** specifies meaning, required information, references, qualifications, dependencies and partiality. A **schema** describes mechanically checkable shape. Neither structure nor schema validation establishes truth.

Items can contain several related claims; not every sentence is an independent proposition record. Local component keys enable exact references without introducing global Entities. A qualified prose item remains valid, but does not silently satisfy a requested specialized form. Architectural concepts guide interpretation; diagram types map compatible supplied information to pictures without adding architectural claims.

A **current reference** identifies information whose subsequent changes matter under the content or selection contract. It can select an exact entry, including through answer membership. Qualified uses of the data carry its applicable current references. Historical references, ordinary citations and structural locators carry no such implication. A reference alone does not establish acquisition. [[Selection and change](decisions/publication-dependencies.md#selection-and-change)]

### Informand and attribute

*[decision: [Informands and definitions](decisions/attributes-and-entries.md#informands-and-definitions)]*

An **informand** is the part of an Entity, identified inquiry or book object that contains its identified attributes. It uses the containing object's identity. The object's structural facts remain independent of attribute values.

An **attribute** has a stable key within its informand and a fixed **definition** giving its type, label, meaning, data restrictions and establishment provenance. Labels support discovery and can repeat. An **informand schema** specifies predefined attributes, dynamic extensions, structural compatibility, required definition fields and permitted data shapes. A predefined attribute exists with the applicable object. A dynamic attribute is established explicitly. Its key and definition survive withdrawal of its last entry.

A **concern attribute** holds qualified judgments about one concern. Using one makes standing alternatives relevant. A **collection attribute** groups individually qualified members. Using a member and using the set have different consequences. The attribute type determines sensitivity to change independently of the data type. [[Selection and change](decisions/publication-dependencies.md#selection-and-change)]

An attribute's **value** consists of all standing entries with their respective qualifications and grounds. It can be empty. **Value data** preserves correspondence and multiplicity across entries. The **attribute catalogue** lists visible definitions independently of values. [[Attribute catalogue](decisions/attribute-acquisition.md#attribute-catalogue)]

<a id="content-association"></a>
### Entry and declaration

*[decision: [Entries and declarations](decisions/attributes-and-entries.md#entries-and-declarations)]*

An **entry** is an immutable qualified contribution to one attribute. It preserves attributable grounds, provenance and qualifications. Its data can select separately retained content, components or entries. The original owner, evidence and qualifications remain intact.

A **declaration** records an operation. **Addition** establishes an entry. **Supersession** establishes an entry and explicitly displaces specified earlier entries. **Withdrawal** displaces specified entries without replacement. The owning investigram and declaration key address the declaration and any entry it establishes. Replacement and attribute membership are distinct relationships. A compatible replacement can cross attributes on the same informand. [[Compatible amendment](decisions/attributes-and-entries.md#compatible-amendment)]

An entry is **standing** until an accepted supersession or withdrawal targets it. It then remains **displaced**, even if the replacement is withdrawn. Equally standing alternatives have no implicit priority. Standing is independent of truth, reconsideration and the standing of other uses of the same content.

<a id="book-map"></a>
### Book map and book objects

*[decision: [Book map objects](decisions/book-map-and-qualified-access.md#architecture-overview)]*

A **book map** situates inquiries through nodes, tags and qualified relationships. Its **book objects** are identities in PostCode's organizing model, distinct from software Entities, Inquiries and immutable answers. Each includes an informand and can serve as an investigation subject. The initial book belongs to one application Session and configured project. It needs no separate informand. [[Book attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

A **BookMapNode** identifies a supported inquiry with its applicable defining information and fixed result requirements, whether ordinarily input-identified or explicitly established. Within a book, an Inquiry determines at most one node, which is an object with its own informand. Repeated inquiry registration, new answer designation and fresh execution reuse that node. It can exist before evaluation where the inquiry's establishment contract permits it. [[Node attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] PageNode and AccountNode are the two supported kinds. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

- **PageNode:** a node for a supported human-facing inquiry, providing a prospective page destination. Subsequent page composition adds page-specific properties; PageNode is not the immutable result of that composition.
- **AccountNode:** a node for an eligible agent-facing account inquiry. Only book organizing investigations can create AccountNodes. Architectural Survey and Organizing Focus are eligible. Node Characterization is not. Retaining an account does not require map placement. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

A **BookMapTag** is an identified organizing topic or perspective with qualified names and descriptions. It is referenced by independently qualified node assignments and relationship perspectives. It describes the mapped inquiries, not a classification imposed on software Entities. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

A **BookMapRelationship** has its own identity and two immutable endpoint-node references. Several objects can share an endpoint pair. A qualified operative assertion contains the type, direction/roles, perspectives and grounds as one revision unit. Its assertions may change or be withdrawn; endpoints cannot. A target without a standing assertion establishes no current connection. Both endpoints expose the same assertions; lookup direction does not reverse their meaning. Exact earlier uses preserve their earlier meaning, including after direction reversal.

Organizing description and map label are separate concern attributes on a node. Its tag assignments form a collection. A tag has separate concern attributes for its definition and map label. A relationship has three independently revisable concern attributes for its organizing description, operative assertion and map label. [[Book attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] [[Relationship descriptions](decisions/book-relationship-descriptions.md#separate-relationship-attributes)]

Node Characterization assesses a node's description, tag selection, optional labels and local relationships. Organizing Focus assesses a coherent rationale and any tags or relationships expressing it. Their exact selections neither duplicate the operative map nor assign maintenance responsibility. [[Focused assessments](decisions/focused-book-organization.md#investigation-contracts)]

<a id="book-investigations"></a>
### Book organizing and account investigations

*[decision: [Book investigations](decisions/book-organizing-investigations.md#book-organizing-investigations); [Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity); [Separate permissions](decisions/independent-architectural-authorship.md#permissions)]*

**Book organizing investigations** develop organization. Book Survey establishes a project-wide guide. Page Situation addresses a need concerning an existing PageNode. Both are agent-facing and have Book as their Domain. Accounts, tags, nodes and relationships retained during organizing work are distinct from the coverage or situation answer.

**Book account investigations** are independently executable agent-facing procedures grouped by their use in organizing the book. The group name confers no Domain, authorship or placement rights. Architectural Survey is in the Architecture Domain. It independently investigates an unordered nonempty set of established Entities and/or the configured project. Organizing Focus addresses an explicitly established Book inquiry with a title, continuing brief and rationale in its answer. It can jointly assess tag definitions and relationships. Node Characterization addresses a Book inquiry identified by one BookMapNode, assessing its organizing description, whole tag selection and local relationships. [[Focused book investigations](decisions/focused-book-organization.md#investigation-contracts)] [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

Organizers can supply and revise Organizing Focus and Node Characterization answers. Book-survey and page-situation additions/supersessions of specified map judgments require same-submission covering assessments. Membership and actual authorship remain distinct. Other book-domain producers retain the permissions explicitly specified by their capabilities. Organizing Focus requires a first answer at establishment. Its title and brief belong to that answer. Changing the brief does not change identity. Changing the operation or result contract does. [[Separate permissions](decisions/independent-architectural-authorship.md#permissions)]

The **destination repertoire** limits the human-facing Investigations an organizer can use for new destinations. The **evaluation repertoire** specifies Investigations a running caller may ask the host to evaluate, subject to further authorization. Neither grants the other's permissions. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)] [[Destinations](decisions/book-organizing-investigations.md#human-facing-investigation-repertoire)]

### Exposure and reconsideration

*[decision: [Publication inputs](decisions/publication-dependencies.md#publication-inputs)]*

An **exposure index** records qualified information actually delivered to each producing execution, including scope, route, position, coverage and purpose. Exposure is distinct from reliance, citation, selection and understanding. Shared acceptance, bare references, identity resolution, human browsing and answer assembly create no exposure.

A **supporting acquisition** supplies input whose changes can affect subsequent publications. **Historical review** supplies earlier work to inspect or guide investigation. A **fixed object of examination** is the exact material the question addresses. Review and examination preserve receipt without establishing supporting dependencies. The same material can separately be acquired for support. [[Delivery roles](decisions/attribute-acquisition.md#delivery-roles)]

Qualified grounds supplied with a displaced entry share its delivery role. A supporting read includes the judgment explaining why the entry was displaced. Receiving those grounds alone does not acquire the replacement entry, its content or its membership. [[Displacement grounds](decisions/displacement-grounds.md#role-of-displacement-grounds)]

**Publication** fixes the supporting inputs of each output when its producer's submission is accepted. Outputs from the same producer in that submission share supporting acquisitions through that point. Later receipts do not extend them. Current references, including designated entry membership, can establish dependencies independently of delivery. Literal data alone does not convey its producer's input dependencies. [[Selection and change](decisions/publication-dependencies.md#selection-and-change)] [[Literal data](decisions/publication-dependencies.md#literal-data)]

**Needs reconsideration** is derived separately for each investigram and each entry. A **cause** identifies an accepted change that reaches one of them through an applicable dependency. A **warning** discloses the cause to the extent permitted. [[Status and disclosure](decisions/publication-dependencies.md#status-and-disclosure)]

An investigram bears producing-context causes from its producer's supporting inputs through publication. Each entry, including each answer designation, has its own standing and exposes the producing-context causes of the declaring investigram separately from causes through membership and other current references. Its own displacement alone changes its standing. An Inquiry has no single combined warning set. A content item has no independent standing or reconsideration status. Its owner's history remains available. [[Status bearers](decisions/publication-dependencies.md#status-and-disclosure)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Knowing about a change can account for its direct effect on a subsequent publication without settling its effects through another affected entry. A warning neither proves error nor prevents reuse or initiates investigation. Absence of a warning does not certify currentness. Exact captures preserve earlier status. [[Timing](decisions/publication-dependencies.md#timing-by-route)]

<a id="presentation-and-view"></a>
### Presentation and View

*[decision: [Results over captured bases](decisions/research-question-driven-observation.md#results-over-captured-bases)]*

A **Presentation** describes how one or more Projections are rendered, interacted with or exposed through a PostCode interface. Presentation parameters describe choices such as layout, sorting, grouping, filtering and disclosure of detail. A Presentation can be graphical, human-readable text or structured machine-readable data.

A **View** is an instantiated Presentation of a nonempty collection of Projections. Each Projection retains its identity, subject, Lens, parameters, captured basis, content and qualification. Different Presentations or parameter values can give different Views over the same Projection or collection. Presentation context supplies rendering circumstances, such as available space or the surrounding investigation; it does not change the supplied answers.

One coordinating Presentation can relate several Projections through shared alignment, axes, anchoring or linked selection. Several independent Views placed together remain several Views; a common container or visual proximity alone does not make them one. Presentation relationships do not establish new architectural relationships. Alignment requires established correspondence or an exact identity guarantee supplied by the inputs; deriving further correspondence or a new architectural claim requires core analysis and a qualified Projection. [[Architectural scope](decisions/research-question-driven-observation.md#results-over-captured-bases)] [[Interface boundary](decisions/coordinated-views-and-qualified-results.md#coordinate-supplied-information-without-deriving-new-program-claims)]

Adding or removing an underlying Projection changes View composition, rather than merely rendering context. Such changes must be visible. Replacing displayed information with a result based on newly captured material must likewise expose the change of basis. Preserve the lineage needed by the investigation; research recording of these changes depends on the research question. These distinctions preserve investigation lineage and define meaning rather than requiring independently stored stages, a managed-View lifecycle or a universal View identity formula.

Presentation-only actions, including paging and reformatting, preserve the selected answer and its qualifications. If an interaction instead refreshes the answer, its refresh behavior must be apparent and consequential changes in the answer, selection or qualifications disclosed. Disclosed reselection is distinct from the continuity of presenting the exact retained result with different presentation inputs. This does not require a warning for every identifier change or a comparison notice for every independently requested fresh investigation. [[Presentation continuity](decisions/coordinated-views-and-qualified-results.md#preserve-the-selected-answer-during-presentation-changes)]

When the human has not expressed a more specific information need, PostCode may suggest a summary View as an initial View. Summary can also support recursive navigation; it is not a required default. A summary View may coordinate existing qualified results, show a synthesized summary Projection, or combine both. It does not require a summary Lens. [[Summary Views and navigation](decisions/coordinated-views-and-qualified-results.md#allow-summary-views-independently-of-summary-lenses)]

Result/Presentation compatibility is an explicit contract between the qualified content a Lens implementation exposes and the inputs, options, preconditions and standard expansions a Presentation supports. Compatibility includes semantic meaning and qualified partial/unavailable cases, not only data shape or Lens identity. Planning uses it before Evaluation and validates the materialized result before arrangement. A missing compatible Presentation or failed materialization-dependent precondition without a permitted fallback returns a resolution result with a presentation-failure reason and references to any retained answers; it does not make the Lens inapplicable. Further required information returns through request coordination. Usage reports and resolution results are not Views merely because they are rendered. [[Compatibility](decisions/lens-application-and-request-outcomes.md#match-qualified-results-to-presentations-explicitly)] [[Reporting](decisions/research-question-driven-observation.md#request-reporting)]

<a id="investigation-context"></a>
### Investigation context

*[decision: [Application specification boundaries](decisions/application-specification-boundaries.md#start-with-a-workspace-as-a-collection-and-arrangement-of-views)]*

An **investigation context** comprises the Views accumulated while following subjects, relationships, and questions, together with their captured bases and relevant lineage. It identifies what each View shows and how it relates to the investigation. It can span Workspace arrangements and does not imply a separately stored context object, common captured state, or persistent Session. The [application specification](app-specification.md#workspaces-and-navigation) states the retained-lineage contract.

This is local application terminology for Views, bases and lineage, not the definition of all [retained architectural understanding](../foundation/product-design.md#retained-architectural-understanding-and-continuity). It is distinct from an observation archive and the context supplied during an execution by an investigating agent. Those responsibilities may refer to overlapping information without requiring one shared object. [[Retained understanding and context](decisions/research-question-driven-observation.md#retained-understanding-and-context)]

<a id="workspace"></a>
### Workspace

*[decision: [Application specification boundaries](decisions/application-specification-boundaries.md#start-with-a-workspace-as-a-collection-and-arrangement-of-views)]*

A **Workspace** is a collection and arrangement of Views. It is a UX organization, distinct from a Session, a program subject, and a single View coordinating several Projections. Views in a Workspace need not share a subject, captured state, or evidence. Placement is distinct from discovery, derivation, and program relationships.

The initial model does not require a permanent root subject, name, formal task, shared-context object, or persistence. Shared Workspace purpose and defaults remain future UX possibilities, distinct from the investigation context already represented by Views, their bases, and lineage. Ordinary interface focus is sufficient for the initial model.

### Expansion

*[decision: [Subject-kind standard expansion](decisions/subject-kind-standard-expansion-decision.md#define-standard-expansions-for-kinds-of-subject)]*

An **Expansion** exposes additional detail within a Presentation. A **standard expansion** is related information defined for a kind of subject that can be requested as supporting content without applying another Lens, and that a Presentation can include as inline detail. Standard expansion requirements may come from a Presentation or from explicit or default content requirements of the request. A direct content requirement selects only expansions supported by the answer's content contract; it does not instantiate a Presentation. [[Direct content requirements](decisions/internal-application-api.md#requirements-and-presentations)] Effective exported-symbol relationships and associated in-source documentation assertions are initial module-entity examples. Module composition and a dependency relationship's organization context are examples added by the module-dependency slice.

Standard expansions concern the subject kind's related-detail semantics, independently of the Lens that selected the subject or the interface consuming the result. Supporting implementation detail can include evidence attribution and mappings, subject to the human output boundary. [[Human output boundary](decisions/human-facing-architectural-representations.md#human-output-boundary)] Exposing another Lens's answer may add its Projection to a coordinating Presentation or embed another View. Requesting that answer goes through Evaluation and core construction; presenting an already supplied result does not require reevaluation. Inline placement alone does not make an additional Lens question a standard expansion. Dependency children and dependency parents, for example, remain separately meaningful Lens questions rather than standard module expansions. [[Coordinated expansion](decisions/coordinated-views-and-qualified-results.md#keep-evaluation-and-qualified-construction-independent-of-presentation)]
