# Proposed revisions to docs/core-concepts.md

## Lifecycle terminology

Apply these units without changing permissions, identity, acceptance or reuse policy. Keep existing section anchors.

### Subject

Replace the paragraph beginning “An investigation of selected content…”.

An investigation of selected content preserves the exact selected investigram/content/designated answer as its subject, with its originating Inquiry and applicable standing available separately. It does not silently follow the Inquiry's current designations. A selected phrase need not be registered as an Entity. [[Exact prior information](decisions/qualified-answers-over-contributions.md#exact-prior-information-as-a-subject)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Query result

Replace the definition, including the heading. Preserve any preceding anchor.

<a id="query-result"></a>
<a id="inquiry"></a>
### Inquiry

*[decision: [Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity); [Inquiry identity and establishment](decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment); [Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]*

An **Inquiry** is a continuing identified application of an [Investigation](#investigator). It includes the informand retaining its answers and persists when the answers attribute is empty. The older term **Query result** denotes this same identity, distinct from a software Entity, each execution and any Projection. Ordinary inquiry identity uses operation, effective subjects, parameters, selected context and result requirements. Required analysis content participates in request equivalence. Sharing useful supporting information does not make different requests the same. Explicit establishment allocates an identity for a continuing inquiry. Later executions select it rather than reconstructing it from mutable answer content. The registered operation and result contract stay fixed for the inquiry's lifetime. [[Inquiry identity](decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment)]

An invocation records a particular request or execution context. A new action or fresh execution does not by itself change the continuing inquiry. Equivalent ordinary requests reuse identity. Equal prose does not merge explicitly established inquiries. Changing an operation or result contract identifies a different inquiry. When supplied together, a new inquiry and its first answer are established atomically. An operation's establishment contract can require that first answer. Discovery supplies identity and applicable defining information, while qualified briefs in answers require acquisition.

A **result designation** is an immutable entry in the inquiry's answers concern attribute. It selects exact content or entries, possibly across investigrams. Every accepted designation mechanically fulfills the inquiry's result contract without establishing truth or full semantic adequacy. Preserve actual authorship and publication inputs for supplied answers. Later declarations can add alternatives, supersede or withdraw exact designations. They preserve earlier selections and content ownership. Recency gives no priority. A failed replacement leaves earlier answers standing. [[Inquiry attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] [[Answer acceptance](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]

An application Lens may select designated information into a Projection under its own contract. Projection identity, exact historical access and ordinary reuse of supporting work remain distinct from inquiry identity. [[Qualified answers](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse)]

### Claim

Replace the paragraph beginning “A Claim is the information…”.

A **Claim** is the information asserted by an analysis result. Its content is distinct from the Claim context that qualifies it and the outcomes of the request and any executions that helped produce it. Information about an entity and an assertion of a relationship are examples of claim content. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

### Relationship

Replace the paragraph beginning “BookMapRelationships situate investigations in a…”.

**BookMapRelationships** situate inquiries in a book. They do not assert relationships in the software under study. Their fixed endpoint identities are distinct from qualified assertions of type, direction and applicable perspectives. [[Book map](decisions/book-map-and-qualified-access.md#architecture-overview)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Evaluation

Replace the definition, including the heading. Preserve any preceding anchor.

### Request Evaluation and Inquiry Execution

*[decision: [Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]*

**Request Evaluation** (Evaluation) is PostCode's attempt to obtain requested information through applicable analyses, reuse and executions, including subsidiary work. Information requirements include those arising from lenses and standard expansions requested by Presentations or by explicit or default content requirements of the request. These requirements do not require a Presentation to be instantiated. [[Direct content requirements](decisions/internal-application-api.md#requirements-and-presentations)] Execution constraints describe the conditions under which the attempt is made, rather than the question the lens asks.

Requirements can also arise from system-initiated investigation serving an explicit parent request or authorized autonomous work. [[Investigation initiation](decisions/research-question-driven-observation.md#investigation-attribution)]

Applicable analyses include mechanical and agentic production of qualified investigrams through a shared contribution boundary. Operational protocols can differ. Acceptance does not flatten their method guarantees. [[Production and execution](decisions/common-analysis-contributions.md#production-and-execution)]

A **Request Evaluation Outcome** describes the overall attempt, including applicability, availability, execution state, materialization, resource use and reasons for failure or stopping. **Materialization** is how much of the requested information has been produced.

An **Inquiry Execution** (Execution) is one run of an Investigation addressing an Inquiry. Its **Inquiry Execution Outcome** describes what happened in that run. An Evaluation can involve several runs or none. Reuse adds no run. A single run can publish answers for other inquiries without executing them.

An outcome can exist without a produced claim or entity, and an incomplete attempt can have usable qualified results. An established empty result is therefore different from the absence of a result. Operational outcomes and Claim context describe different things even when an outcome helps explain a projection's coverage or limitations.

Contribution validity, answer-contract fulfillment, request and execution outcomes and substantive correctness are distinct. Accepted answer designations fulfill their contracts, including explicitly permitted limited forms. Conformance does not guarantee success or truth. Structural/reference and authority/capability failures reject a submission. Otherwise valid and authorized coverage or fulfillment shortfalls permit terminal content-only retention after bounded repair, with none of the submission's declarations or bundled inquiry establishments applied. Report retained findings, rejected declarations, host-detected shortfalls and producer-reported inability distinctly. Earlier accepted work remains intact. [[Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]

### Investigation and producer

Replace the complete definition following the heading.

*[decision: [Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity); [Production and execution](decisions/common-analysis-contributions.md#production-and-execution)]*

An **Investigation** is a reusable procedure for answering a kind of question. Its contract specifies capabilities and classification rules. In ordinary prose, investigation can also mean investigative work. A **producer** is the operational role that supplies analysis contributions for validation and retention. Mechanical and agentic mechanisms are current examples, not an exhaustive taxonomy or mandatory shared execution protocol.

An **investigating agent** conducts a dialog with PostCode, uses supplied context, requests supported evidence and submits contributions. Interpretation describes the epistemic character of explanatory judgment, not every investigation's result. The agent boundary retains its restricted evidence access, resource and credential contracts. A mechanical producer retains its own analysis and failure contracts. The common mechanism accepts immutable investigrams with truthful method provenance and qualification.

### Investigation audience and domain

Replace the paragraph beginning “An investigation contract's audience declares…”.

An Investigation contract declares its **audience** as human-facing or agent-facing. Audience is independent of the caller or production mechanism and does not certify readability. Human-facing delivery remains subject to the human output boundary. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Replace the paragraph beginning “An investigation contract's domain distinguishes…”.

An Investigation contract declares **Domain** directly or gives a rule for resolving it from supported subjects. Each Inquiry has a resolved Domain. Architecture concerns software architecture. Book concerns organization of accounts and pages. A supported mixed-content explanatory inquiry is in Book. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Session

Replace the paragraph beginning “A Session is a continuing…”.

A **Session** is a continuing context for investigation, retaining subject-reference bindings, captured evidence, analysis results, request and execution outcomes, and Projections. Its accumulated information can grow as requests require additional analysis or inputs. A session is not an immutable description of a fixed, completely observed input set, a workspace of managed views, or a following binding for changing program inputs. [[Input bindings and Session context](decisions/coordinated-views-and-qualified-results.md#define-request-inputs-and-captured-states)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Replace the paragraph beginning “References bound to investigrams, items…”.

References bound to investigrams, items, attributes, entries, Inquiries and result designations retain their exact meanings. Later declarations change derived standing while preserving identity and captured content. [[Entries](decisions/attributes-and-entries.md#entries-and-declarations)] [[Immutable contributions](decisions/common-analysis-contributions.md#immutable-analysis-contributions)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Projection

Replace the paragraph beginning “A Projection is an object…”.

A Projection is an object in PostCode's analysis model, addressable within its Session, identifying its subject, Lens, Lens parameters and session context, with references to selected claims, their captured supporting basis and method context, and relevant request and execution outcomes. Session membership and a branch designation do not themselves establish that basis. A Projection is distinct from the Evaluation and from a rendering of its result. [[Domain terminology](decisions/investigation-audience-and-domain.md#projection-terminology)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Replace the paragraph beginning “Investigation-attempt failure or unavailability diagnostics…”.

Retain failure or unavailability diagnostics in request or execution history and attributed reporting. Failure to supply an answer does not make the diagnostics part of a Projection. A no-current-answer selection is distinct from established empty findings. Outcomes that qualify selected information, including mechanical unavailability and applicable limitations of partial content, remain part of the qualified answer. Exact answer presentation does not replay an attempt-only diagnostic. [[Attempt and answer outcomes](decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Replace the paragraph beginning “A Lens selects engine information…”.

A Lens selects engine information according to its question/method contract. It can select answer designations of an Inquiry, but these are not Projections and there is no required one-to-one Lens/invocation/investigram mapping. Preserve exact content, entries, qualification and status selected for the answer. Current designated answers retain equally standing alternatives. Method-specific answers retain that method's findings with applicable history available. An exact Projection does not acquire later changes. [[Lens selection](decisions/qualified-answers-over-contributions.md#lens-answers-and-engine-selection)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Investigram

Replace the paragraph beginning “An investigram is not globally…”.

An investigram is not globally replaced. Later declarations can displace particular uses, leaving original items, metadata, qualifications and identity intact. The contribution is not an Inquiry, a Projection, a program Entity merely by being addressable, or an accepted architectural intention merely because it was retained. Arbitrary participant-supplied documents are not automatically investigrams. Their intake and use remain separately qualified. Analysis content retains the actual epistemic guarantees of its method. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Book map and book objects

Replace the paragraph beginning “A book map situates investigations…”.

A **book map** situates inquiries through nodes, tags and qualified relationships. Its **book objects** are identities in PostCode's organizing model, distinct from software Entities, Inquiries and immutable answers. Each includes an informand and can serve as an investigation subject. The initial book belongs to one application Session and configured project. It needs no separate informand. [[Book attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Replace the paragraph beginning “A BookMapNode identifies a supported…”.

A **BookMapNode** identifies a supported inquiry with its applicable defining information and fixed result requirements, whether ordinarily input-identified or explicitly established. Within a book, an Inquiry determines at most one node, which is an object with its own informand. Repeated inquiry registration, new answer designation and fresh execution reuse that node. It can exist before evaluation where the inquiry's establishment contract permits it. [[Node attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] PageNode and AccountNode are the two supported kinds. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Replace the AccountNode list item.

- **AccountNode:** a node for an eligible agent-facing account inquiry. Only book organizing investigations can create AccountNodes. Architectural Survey and Organizing Focus are eligible. Node Characterization is not. Retaining an account does not require map placement. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Replace the paragraph beginning “A BookMapTag is an identified…”.

A **BookMapTag** is an identified organizing topic or perspective with qualified names and descriptions. It is referenced by independently qualified node assignments and relationship perspectives. It describes the mapped inquiries, not a classification imposed on software Entities. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Exposure and reconsideration

Replace the paragraph beginning “An investigram bears producing-context causes…”.

An investigram bears producing-context causes from its producer's supporting inputs through publication. Each entry, including each answer designation, has its own standing and exposes the producing-context causes of the declaring investigram separately from causes through membership and other current references. Its own displacement alone changes its standing. An Inquiry has no single combined warning set. A content item has no independent standing or reconsideration status. Its owner's history remains available. [[Status bearers](decisions/publication-dependencies.md#status-and-disclosure)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

## Behavioral changes and combined units

In the combined Book definition, the distinction between procedures, inquiries and actual producers is terminology. Independent authorship and the evaluation repertoire change behavior. Initiation retains its existing meaning and now covers nested requests.

### Investigation initiation

Replace the paragraph beginning “Request-scoped work serves its parent…”.

Request-scoped work serves its parent. Work outside that purpose or continuing after the parent's satisfaction or cancellation is autonomous. A nested request from a running investigator initiates request-scoped work within the originating Evaluation. The calling execution, the inquiry requested and any execution that supplies an outcome are distinct. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)] [[Attribution](decisions/shared-request-budgets-and-stopping.md#attribution)]

A **nested request report** tells the waiting caller what happened to that subsidiary request, including any refusal, reuse or execution. It is distinct from an execution record, the overall outcome and acquisition of qualified findings. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)] [[Reports and acquisition](decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)]

Resource governance and attribution obligations are in the [architectural constraints](architectural-constraints.md#investigation-initiation-and-request-attribution). These meanings do not prescribe a scheduler or separate visible View.

### Investigation audience and domain

Replace both paragraphs beginning with the one that starts “Independently acquirable retained content has…”.

Independently acquirable retained content has the stable Domain of its producing Inquiry. For mechanical production without a registered inquiry, the acceptance contract supplies the Domain. Designation, scoping, selection and Projection construction preserve classification. An Architecture answer excludes Book content. A Book answer can include permitted Architecture content. [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

An attribute's definition and entries share the Domain fixed by its acceptance contract. Declarations and their grounds must satisfy that Domain, including on displacement. Only producers in that Domain may author or revise them. An Entity can carry distinct attributes in both Domains. [[Attribute Domain](decisions/attributes-and-entries.md#domain-of-an-attribute)] [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

### Investigram

Replace the paragraph beginning “Successful submission acceptance is atomic…”.

Successful submission acceptance is atomic, with flat contribution ownership even in a nested request. A terminal coverage or fulfillment shortfall may instead retain only valid, reference-closed content after repair. No declaration, identity or attribute definition proposed by that failed submission takes effect. Report partial retention separately. Structural, reference and authority failures permit no partial retention from that submission. [[Acceptance boundary](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)] [[Establishment](decisions/attributes-and-entries.md#informands-and-definitions)] [[Establishment and ordering](decisions/nested-evaluation-and-acquisition.md#ordering)]

### Book organizing and account investigations

Replace the complete definition following the heading.

*[decision: [Book investigations](decisions/book-organizing-investigations.md#book-organizing-investigations); [Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity); [Separate permissions](decisions/independent-architectural-authorship.md#permissions)]*

**Book organizing investigations** develop organization. Book Survey establishes a project-wide guide. Page Situation addresses a need concerning an existing PageNode. Both are agent-facing and have Book as their Domain. Accounts, tags, nodes and relationships retained during organizing work are distinct from the coverage or situation answer.

**Book account investigations** are independently executable agent-facing procedures grouped by their use in organizing the book. The group name confers no Domain, authorship or placement rights. Architectural Survey is in the Architecture Domain. It independently investigates an unordered nonempty set of established Entities and/or the configured project. Organizing Focus addresses an explicitly established Book inquiry with a title, continuing brief and rationale in its answer. It can jointly assess tag definitions and relationships. Node Characterization addresses a Book inquiry identified by one BookMapNode, assessing its organizing description, whole tag selection and local relationships. [[Focused book investigations](decisions/focused-book-organization.md#investigation-contracts)] [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

Organizers can supply and revise Organizing Focus and Node Characterization answers. Book-survey and page-situation additions/supersessions of specified map judgments require same-submission covering assessments. Membership and actual authorship remain distinct. Other book-domain producers retain the permissions explicitly specified by their capabilities. Organizing Focus requires a first answer at establishment. Its title and brief belong to that answer. Changing the brief does not change identity. Changing the operation or result contract does. [[Separate permissions](decisions/independent-architectural-authorship.md#permissions)]

The **destination repertoire** limits the human-facing Investigations an organizer can use for new destinations. The **evaluation repertoire** specifies Investigations a running caller may ask the host to evaluate, subject to further authorization. Neither grants the other's permissions. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)] [[Destinations](decisions/book-organizing-investigations.md#human-facing-investigation-repertoire)]
