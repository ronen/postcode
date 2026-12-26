# Proposed revisions to docs/core-concepts.md

## Subject

Replace the paragraph beginning “Book-object subjects carry typed identity and defining information…”.

Book-object subjects carry typed identity and defining information, including a node's underlying inquiry. Acquire their qualified attributes separately. Architectural Survey uses an unordered nonempty subject set. Node Characterization and Local Book Survey each identify one BookMapNode. Organizing Focus uses its stable brief key. Its outputs do not define a subject set. [[Book contracts](decisions/book-organization-maintenance.md#book)]

## Inquiry

Replace the passage from “An invocation records a particular request or execution…” through the paragraph beginning “A result designation is an immutable entry in…”.

An invocation records a particular request or execution context. Fresh work preserves identity. Equivalent requests reuse identity. Equal prose cannot merge expressly established inquiries. Changing the operation or result contract changes the inquiry. **Registration** makes an identified inquiry discoverable, including before assessment. Binding a maintainer registers that inquiry. [[Registration](decisions/retained-attribute-maintenance.md#maintenance)]

A **result designation** is an immutable entry selecting exact content or entries, possibly across investigrams. At most one stands in the inquiry's answers concern. It can preserve separately qualified interpretations with exact membership. Every designation satisfies the mechanical result contract. Only the inquiry can establish, supersede or withdraw its designation. Earlier selections, ownership and history survive. Recency conveys no priority. [[Answer assessment](decisions/retained-attribute-maintenance.md#attribute-assessment)] [[Interpretations](decisions/retained-attribute-maintenance.md#data)]

## Relationship

Replace the paragraph beginning “BookMapRelationships situate inquiries in a book. They do…”.

A **Book relationship** situates inquiries in the book. It is a qualified entry maintained at one endpoint. It can express a connection with a direction independent of which endpoint maintains it. Its existence asserts no corresponding relationship in the software. [[Relationship entries](decisions/book-organization-maintenance.md#relationships)]

## Evidence

Replace the paragraph beginning “Evidence is information or material used to support…”.

**Evidence** is information or material used to support or assess a claim. Sources include program text and structure, recorded documentation and history, tests, and runtime observations. Evidence can also bear against an explanation. Its relevance and what it establishes depend on the claim and the method used to assess it.

**Evidence eligibility** is permission to use particular information for support under the recipient's contract. It requires maintained validity within the source's scope and detection limits. For program inputs this rests on the Session assumptions, best-effort checks and invalidation on detected relevant change. For supported inventories the host tracks membership and reported metadata. For a revisable judgment an inquiry maintains its assessment. Eligibility alone cannot establish a conclusion. [[Continued validity](decisions/evidence-and-guidance.md#support)]

## Captured bases, program inputs and Projection requests

Replace the paragraph beginning “Retained content supplied to a producer contributes to…”.

Retained content supplied to a producer contributes to its captured basis with its actual coverage, role, provenance, qualifications and limitations. Delivery alone establishes neither reliance nor evidential support. A reference alone supplies no content. The content, entries and status snapshots selected into a Projection contribute to its captured basis separately from production inputs and captured program states. Answer assembly and retrieval create no production exposure. [[Production and selection](decisions/qualified-answers-over-contributions.md#application-answers-and-captured-bases)] [[Delivery roles](decisions/evidence-and-guidance.md#acquisition-roles)]

## Request resolution

Replace the paragraph beginning “A settled plan identifies resolved subjects, Lens and…”.

A settled plan identifies resolved subjects, Lens and normalized parameters, applicable input context, and information/Presentation requirements and choices. Here settlement means resolving the Lens request. The plan can be settled while a supporting inquiry still has outstanding work. Resolution guarantees neither Evaluation success nor complete materialization. [[Inquiry settlement](decisions/inquiry-settlement.md#status)] Planning has an outcome even when no valid application can be settled. An unsettled planning outcome is delivered as a **resolution result** containing the request, candidates, reasons, consequential choices, qualifications and prerequisite attribution. This returned information can be retained by an interface without a Session-addressable planning object or observation storage. It does not become a Projection merely because it describes why an application cannot proceed. Existing qualified prerequisite results and valid-but-failed/unavailable answer selections retain their own semantics and lifetimes. [[Resolution-result lifetime](decisions/lens-application-and-request-outcomes.md#return-unsettled-applications-as-resolution-results)]

## Request Evaluation and Inquiry Execution

Replace the paragraph beginning “An Inquiry Execution (Execution) is one run of…”.

An **Inquiry Execution** (Execution) is one run of an Investigation addressing an Inquiry. Its **Inquiry Execution Outcome** describes what happened in that run. An Evaluation can involve several runs or none. Reuse adds no run. Only the maintaining inquiry publishes its judgments. An **Inquiry Execution Record** preserves the run's inputs, activity, submissions, assessments, outcome and applicable explanation. Its **Execution Reports** are individually retrievable, typed, immutable accounts of work appended by the investigator. The [nested request report](#investigation-initiation) communicates the operational outcome separately from acquisition of findings. [[Execution history](decisions/assessment-execution.md#execution)] [[Investigator reports](decisions/evidence-and-guidance.md#execution-reports)]

Replace the paragraph beginning “Contribution validity, answer-contract fulfillment, request and execution outcomes…”.

Contribution validity, answer-contract fulfillment, request and execution outcomes and substantive correctness are distinct. Accepted answer designations fulfill their contracts, including explicitly permitted limited forms. Conformance does not guarantee success or truth. Structural/reference and authority/capability failures reject a submission. Otherwise valid and authorized coverage or fulfillment shortfalls permit terminal content-only retention after bounded repair, with none of the submission's declarations or bundled inquiry establishments, dispositions or advisories applied. Report retained findings, rejected declarations, host-detected shortfalls and producer-reported inability distinctly. Earlier accepted work remains intact. [[Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)] [[Publication](decisions/assessment-execution.md#execution)]

## Investigation and producer

Replace the paragraph beginning “An Investigation is a reusable procedure for answering…”.

An **Investigation** is a reusable procedure for answering a question, maintaining information or both. Its contract specifies its task, capabilities, classification and result requirements. In ordinary prose the word can also mean the work performed. A **producer** supplies contributions for validation and retention under its method's guarantees. Several subject-specific mechanical inquiries may share one evaluation. [[Investigation responsibilities](decisions/retained-attribute-maintenance.md#maintenance)] [[Mechanical production](decisions/retained-attribute-maintenance.md#mechanical)]

## Investigation audience and domain

Replace the paragraph beginning “Independently acquirable retained content has the stable Domain…”.

**Mechanism** distinguishes mechanical from agentic investigation. **Book function** distinguishes Survey, Organizing principles, Node characterization and Book presentation. Where inapplicable it is N/A. These dimensions are independent of audience and Domain. Function constrains the evidential roles available to each Book recipient. Independently acquirable material retains its producer's classification through designation, scoping, selection and projection. An Architecture answer excludes Book content. A Book answer can include permitted Architecture content. [[Classification](decisions/evidence-and-guidance.md#support)]

## Projection

Replace the paragraph beginning “A Lens selects engine information according to its…”.

A Lens selects engine information according to its question and method. It may select an inquiry's designation, including several qualified interpretations, or the findings of a particular method with applicable history. There is no required one-to-one mapping among Lens, invocation, investigram and Projection. A new selection captures applicable assessments, support, renewals, citations, qualification and status. A change to those captured inputs can change identity without changing entry standing. An exact Projection keeps its original selection. [[Captured identity](decisions/assessment-execution.md#projection-identity)]

## Investigram

Replace the passage from “An Investigram is an immutable, addressable analysis contribution…” through the paragraph beginning “Organizing metadata: where supplied, dynamic attribute definitions, declarations…”.

An **Investigram** is an immutable, addressable analysis contribution. It contains or resolves to keyed Analysis content, references, evidence context, actual provenance and deliveries, qualifications, and applicable organizing information including definitions and declarations. Its producer may be mechanical or agentic. [[Retained judgments](decisions/retained-attribute-maintenance.md#maintenance)]

A **referent** is explicitly included by reference in a judgment. An investigram or item can list it even without naming it in the body. A prose mention alone creates no reference. A referent can name a continuing identity or exact material. It is independent of the question's subject, evidence acquisition and current dependencies. [[Inclusion by reference](decisions/evidence-and-guidance.md#referents)]

**Accompanying guidance** includes owner-specific follow-up options and illustrations, assessment-specific citations and Execution Reports. It always has the role of guidance. A **citation** identifies material offered in support of a finding or its grounds. A citation is distinct from the cited material and from the statement of grounds itself. [[Guidance records](decisions/evidence-and-guidance.md#accompanying-guidance)] [[Attribution](decisions/evidence-and-guidance.md#citations)]

## Analysis content and content items

Replace the paragraph beginning “A current reference identifies information whose subsequent changes…”.

A **current reference** identifies information whose subsequent changes matter under the content or selection contract. It can select an exact entry, including through answer membership. Qualified uses of the data carry its applicable current references. Historical references, ordinary citations and structural locators carry no such implication. A reference alone does not establish acquisition. A selected current entry must stand in the resulting assessment. The entry can survive confirmation under a new assessment. [[Current references](decisions/assessment-execution.md#execution)]

## Informand and attribute

Replace this definition in full, retaining its heading.

### Informand and attribute

*[decision: [Attribute maintenance](decisions/retained-attribute-maintenance.md#maintenance)]*

An **informand** is the part of an Entity, identified inquiry or book object that contains its identified attributes. It uses the containing object's identity. The object's structural facts remain independent of attribute values.

An **attribute** has a stable key within its informand and a fixed **definition** giving its type, label, meaning, data restrictions and establishment provenance. Labels support discovery and can repeat. An **informand schema** specifies predefined attributes, dynamic extensions, structural compatibility, required definition fields and permitted data shapes. A predefined attribute exists with the applicable object. A dynamic attribute is established explicitly. Its key and definition survive withdrawal of its last entry.

The **maintainer** is the one inquiry responsible for assessing an attribute, including its initial value. Its **responsibility set** comprises all attributes so bound, including its answers concern. Its **review targets** include every current assessment, including collection membership, and every standing entry. Unassessed bindings still require assessment. [[Complete review](decisions/assessment-execution.md#execution)]

A **concern attribute** has at most one standing entry. A **collection attribute** groups independently revisable members. A qualified interpretation within a concern has no separate standing. Selection of one member differs from selection of the collection. [[Cardinality](decisions/retained-attribute-maintenance.md#one-entry)]

An **attribute assessment** records the qualified value, scope, grounds and basis established in a successful assessment. The **value** comprises the standing entries with their qualifications and grounds. **Value data** preserves correspondence and multiplicity. An assessed empty value has grounds and support just as a populated one does. Before assessment there is no established value. The **attribute catalogue** lists visible definitions and maintainers independently of values. [[Assessed values](decisions/retained-attribute-maintenance.md#attribute-assessment)] [[Inventories](decisions/evidence-and-guidance.md#inventories)]

## Entry and declaration

Replace the passage from “A declaration records an operation. Addition establishes an…” through the paragraph beginning “An entry is standing until an accepted supersession…”.

A **declaration** records an operation. **Addition** establishes an entry. **Supersession** establishes one while displacing specified earlier entries. **Withdrawal** displaces entries without replacement. The owning investigram and declaration key address the declaration and any resulting entry. Replacement and membership are distinct. Compatible moves within one informand require authority on both sides. [[Amendment](decisions/retained-attribute-maintenance.md#one-entry)]

An entry is **standing** until superseded or withdrawn. A **displaced** entry never regains standing. Re-adoption creates a new use. Standing is independent of truth, settlement and other uses of the content. [[Standing](decisions/retained-attribute-maintenance.md#one-entry)]

**Confirmation** preserves the judgment, including qualifications, grounds, scope and substantive references, with support established afresh. It can preserve an entry across successive assessments. **Revision** changes the judgment, including a change of grounds alone even for an empty value. Changing only citation attribution need not revise the judgment. [[Confirmation](decisions/inquiry-settlement.md#renewal)]

## Book map and book objects

Replace this definition in full, retaining its heading.

### Book map and book objects

*[decision: [Book objects and placement](decisions/book-organization-maintenance.md#relationships)]*

A **book map** situates inquiries through nodes, tags and qualified relationship entries. The configured project's book belongs to one Session and has an informand for organizing briefs. Nodes and tags are Book objects distinct from software Entities, inquiries and immutable answers. Each carries an informand and typed identity.

A **BookMapNode** represents one inquiry with its defining information and result requirements. Within a book an inquiry determines at most one node. The node can precede assessment and persists through repeated registration, execution and revision. It has description and map-label concerns and collections of assignments and relationships.

- **PageNode:** a node for a supported human-facing inquiry, providing a prospective page destination. Subsequent page composition adds page-specific properties; PageNode is not the immutable result of that composition.
- **AccountNode:** a node for an eligible agent-facing account inquiry. Only book organizing investigations can create AccountNodes. Architectural Survey and Organizing Focus are eligible. Node Characterization is not. Retaining an account does not require map placement. [[Node eligibility](decisions/book-organization-maintenance.md#book)]

A **BookMapTag** identifies an organizing topic or perspective. Its definition and map label are separate concerns maintained by one focus. Assignments and relationship perspectives select exact definitions. Withdrawal preserves identity. [[Tags](decisions/book-organization-maintenance.md#focus)]

A **relationship entry** belongs to one endpoint's collection. It combines both endpoints, type, roles or direction, perspectives and exact definitions, description and display labels where applicable, qualification and grounds. Several judgments can connect the same pair. Each changes as a whole.

## Book organizing and account investigations

Replace this definition in full, retaining its heading.

### Book organizing and account investigations

*[decision: [Organizing investigations](decisions/book-organization-maintenance.md#book)]*

**Global Book Survey** addresses exploration and development across the project. **Local Book Survey** addresses organization around one node. Both are agent-facing Book investigations maintaining their own coverage judgments. Accepted changes and progress reports remain distinct from the coverage answer. [[Coverage](decisions/book-organization-maintenance.md#survey-coverage)]

**Book account investigations** are independently executable agent-facing procedures grouped by their use in organizing. **Architectural Survey** belongs to Architecture and examines established Entities and/or the configured project. **Organizing Focus** is a Book inquiry registered by establishing a brief attribute. Its fixed description states the enduring concern. The **organizing brief** is the revisable framing selected by the focus's answer, which gives the title and rationale. **Node Characterization** is a Book inquiry registered with one node to maintain its placement. [[Brief](decisions/book-organization-maintenance.md#focus)] [[Placement](decisions/book-organization-maintenance.md#relationships)]

The **destination repertoire** limits the human-facing Investigations an organizer can use for new destinations. The **evaluation repertoire** specifies Investigations a running caller may ask the host to evaluate, subject to further authorization. Neither grants the other's permissions. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)] [[Destinations](decisions/book-organizing-investigations.md#human-facing-investigation-repertoire)]

## Exposure and reconsideration

Replace this definition in full, retaining its heading.

### Exposure and reconsideration

*[decision: [Settlement and change](decisions/inquiry-settlement.md#status)]*

An **exposure index** records qualified information actually delivered to each producing execution, including scope, route, position, coverage and purpose. Exposure is distinct from reliance, citation, selection and understanding. Shared acceptance, bare references, identity resolution, human browsing and answer assembly create no exposure.

An acquisition's **investigatory role** describes its purpose, such as fixed examination, required context, review or exploration. Its **evidential role** is guidance or supporting evidence. **Guidance** directs investigation without a supporting dependency. **Supporting acquisitions** contribute to the basis even when uncited. Fixed examination and historical review supply guidance. A current acquisition of the same information has its own role and receipt. [[Acquisition roles](decisions/evidence-and-guidance.md#acquisition-roles)]

**Displacement grounds** explain supersession or withdrawal. They accompany historical examination without supplying replacement content. The same reasoning can form part of current grounds acquired separately. [[Displacement](decisions/inquiry-settlement.md#displaced-support)]

**Publication** fixes each producer's actual supporting acquisitions through acceptance. Each maintained judgment's **current basis** combines the establishing or confirming execution's shared support with its applicable current references and equivalent renewals. Literal reuse alone conveys no dependency on the original producer's inputs. [[Current basis](decisions/evidence-and-guidance.md#basis)]

A **change cause** identifies a change reaching a judgment through an applicable route. A **warning** discloses it within access limits. Preserve historical producing-context causes per investigram and distinguish them from entry standing, membership and other current references. Displacement itself changes standing. Items have no independent standing or warning set.

A **reassessment advisory** is an attributed objection or proposal addressed to the maintainer of an attribute or entry. Its **disposition** records how the maintainer responded and why. Registration alone neither changes standing nor starts execution. [[Advisories](decisions/reassessment-advisories.md#advisories)]

**Inquiry settlement** is the absence of outstanding local and inherited obligations. Local work includes missing assessment, unmet contract, outstanding advice and applicable direct changes. **Needs reassessment** identifies local work on earlier assessments. A reader can be unsettled solely through its supporting dependencies. **Equivalent renewal** connects an existing dependency to equivalent eligible support while preserving original exposure. **Refresh** delivers changed support to an active investigator for reconsideration. [[Obligations](decisions/inquiry-settlement.md#local-work)] [[Renewal](decisions/inquiry-settlement.md#renewal)] [[Refresh](decisions/assessment-execution.md#refresh)]

Knowing of a direct change need not settle its indirect effects. Warnings neither prove error nor initiate work or preclude reuse. Their absence cannot certify currentness. Exact captures preserve earlier status.
