# Proposed revisions to docs/app-specification.md

## Add under “UX”, after “Workspaces and navigation”

<a id="book-organization"></a>
### Book organization

PostCode presents a project's architecture using a book model: a collection of pages organized through tags identifying topics and perspectives, and a book map. Running the application creates one book for its configured project within the application Session. The book is an organization of questions and accounts, distinct from the Workspace arranging displayed Views. It does not impose a single canonical hierarchy on the software. [[Book model](decisions/book-map-and-qualified-access.md#architecture-overview)]

Book organization develops a justified investigation guide. It surveys enough architecture to recommend useful pages and their relationships without first producing every human-facing explanation. Prospective PageNodes identify supported human-facing inquiries. AccountNodes organize agent-facing architectural findings and organizing rationale; retaining such an account need not place it in the map. All organizing uses remain qualified and revisable, preserving independently standing alternatives and earlier exact answers.

The organizing investigations select destinations from a supplied repertoire of human-facing investigations with signatures, meanings, applicability, parameter guidance and implementation bindings. Other PostCode components can introduce PageNodes for any supported human-facing inquiry. In intended page composition, pages select tags from the shared vocabulary and may request organizing help for tags or navigation destinations. Only book organizing investigations create the vocabulary. Qualified relationships remain separate from page-local navigation links. [[Organizing investigations](decisions/book-organizing-investigations.md#book-organizing-investigations)] [[Authority](decisions/book-map-and-qualified-access.md#tags-relationships-and-editorial-authority)]

Page composition and graphical interaction are subsequent capabilities. The initial organization mechanism does not perform automatic reconsideration, refresh or retagging, or preserve books across application Sessions. Chapters, reading arrangements and multiple-project books require separate design.

## Add under “Requests and capability behavior”, before “Interpreting and resolving requests”

<a id="book-organizing-requests"></a>
### Book organizing requests

Book-survey and page-situation are explicit application-boundary operations. Both return qualified designated answers with separate attempt/status reporting; their accepted accounts and map changes are retained side effects. They operate under ordinary request authorization, attribution, resource limits, cancellation and Session validity. Startup alone authorizes no inference spending. [[Investigation contracts](decisions/book-organizing-investigations.md#book-organizing-investigations)]

Book-survey establishes a bounded project-wide guide and designates a compact agent-facing coverage answer with limitations and unresolved leads. Repeated equivalent requests use ordinary reuse; explicitly fresh execution preserves inquiry identity and retained history. New coverage displaces earlier coverage only through qualified revision that accounts for what it replaces. Later organizers discover the inquiry and acquire its current answers.

Page-situation requires an existing PageNode, one or more exact answer designations or selections from that inquiry, and an organizing need. Each input member belongs to the originating inquiry; displaced exact inputs remain valid. Collection order and duplicate members do not change identity, while changing the selected collection or need does. The origin need not belong to the organizer's supplied destination repertoire. Results can suggest existing tags, suitable destinations and relationships, distinguishing suggestions from accepted changes, searched empty findings from incomplete work, and qualified limited results from failure. Tag suggestions do not themselves assign tags to the requesting page.

Page-situation and subsequent page composition require a qualifying standing book-survey answer for the configured project and basis in the current Session; neither lazily starts the survey. A qualifying answer is a standing designation on that inquiry whose content mechanically fulfills the coverage-answer result contract; any one such designation suffices, including qualified limited coverage. A standing but nonfulfilling designation or incidental artifacts from a failed attempt do not satisfy the gate. A coverage-answer designation may be accepted in an intermediate submission and qualifies while standing regardless of how its producing attempt subsequently terminates or the outcome of a later attempt; termination is reported separately. Ordinary Session-validity restrictions still apply. If no answer qualifies, page-situation returns a distinguishable prerequisite-not-met outcome without starting its agent or lazily running book-survey. Mechanical PageNode registration, map inspection and independent book account execution are ungated; the survey can establish destinations before designating its own answer. [[Survey prerequisite](decisions/book-organizing-investigations.md#book-survey)]

Later page composition invokes page-situation as attributed subsidiary work within its request, not as an overlapping nested public Session call. The caller controls whether existing tags/context warrant that assistance.

## Add under “Application functionality and interface clients”, after the paragraph beginning “Requests distinguish information needs”

All objects returned to clients which comprise or contain retained content have supported, non-mutating access APIs. These expose typed identities, content, qualification and applicable status without requiring storage-internal navigation. Exact captured information remains exact; current associations or status require explicit lookup. Creation and qualified contribution remain separate capabilities. Existing API conformance needs assessment, assigned to the retained-content client-access backlog item; the new book APIs implement the principle from introduction. [[Client access](decisions/book-map-and-qualified-access.md#adoption-and-conformance)]

## Add under “Application architecture and extensibility”, after “Application functionality and interface clients”

<a id="book-integration"></a>
### Book integration and page-map access

Shared internal capabilities register or reuse a PageNode for a supported human-facing inquiry and establish a BookMapRelationship with immutable endpoints. These mechanical operations do not evaluate inquiries or assert usefulness, assignments or relationships. Endpoint lookup supports explicit relationship-object reuse; multiple relationship objects may have the same endpoints. BookMapTag creation belongs to organizing contribution capabilities, not a direct external setter. Qualified accounts and organizing uses are revised through common contribution and designation mechanisms. [[Integration surface](decisions/book-map-and-qualified-access.md#integration-surface)]

Architectural Survey and Organizing Rationale are independently executable internal capabilities. Normal organizing work can designate their first answers without separate execution. Their questions and contracts define retained account identity now; completing that capability includes implementing and evaluating independent execution, even though no current application workflow invokes it directly. Needs-reconsideration flags causes and does not execute those inquiries.

The book-map Lens takes the configured project's book as its subject, designated by the configured project within the Session. It returns the captured qualified organization of the book's pages: all PageNodes with underlying inquiries, answer availability and assignments; the tags referenced by included assignments or relationship perspectives; and relationships whose endpoints are both PageNodes, with current qualified assertions. It has no initial tag-filter or node-kind parameters. AccountNodes, relationships to them and unused tags are omitted. No relationship is inferred through an omitted path. Assessing connectivity gaps and bridging mechanisms is deferred. [[Book-map Lens](decisions/book-map-and-qualified-access.md#book-map-lens)]

The structured book-map result, object access and returned agent-facing organizing answers are machine-facing application delivery. Human renderings, including trial renderings, are human-facing Presentations subject to the [human output boundary](#human-output-boundary). Agent-facing answers carry no human-readability promise; disclose representation limits when adequate human explanation requires further investigation. [[Consumption contract](decisions/book-map-and-qualified-access.md#book-map-lens)]

The result retains standing alternatives, coverage and relevant status. Full underlying answers and support can be acquired separately. Bounded delivery identifies a captured population and discloses incompleteness. An exact earlier Projection is unchanged by later map revision; a new application obtains a current selection. A relationship target with no current assertion is not an active connection.

## Replace the paragraph beginning “The supported analysis subset covers configured TypeScript projects”

The supported analysis subset covers configured TypeScript projects, module-originating prose interpretations, investigations of selected content and book organization within a transient unchanged-input Session. The internal application API is the access point for this subset, including development validation. End-user investigation, investigation of hypothetical or intended accounts, and general participant-material capture fall outside this subset. [[Supported interfaces](decisions/cli-shell-retirement.md#retire-client)] [[Conformance](decisions/cli-shell-retirement.md#adoption)] Adoption of the book-organization contract does not establish its implementation conformance. [[Book-organization conformance](decisions/book-organizing-investigations.md#adoption-and-conformance)]
