# Proposed revisions to docs/core-concepts.md

Replace only the units identified below. Keep surrounding text and existing anchors.

## Replace the paragraph beginning “A common identity preserves explicit reference…” under “Entity”

A common identity preserves explicit reference within the supported Session independently of names and descriptions. An Entity can have no attributes. Qualified names can coexist and their origins distinguish assigned labels from names in the system under study. Reusing identity does not endorse any description. [[Informands](decisions/attributes-and-entries.md#informands-and-definitions)] [[Names](decisions/attribute-acquisition.md#name-lookup)]

## Replace the paragraph beginning “A result designation is an immutable…” under “Query result”

A **result designation** is an immutable entry in the inquiry's answers concern attribute. It selects exact content or entries, possibly across investigrams. Every accepted designation mechanically fulfills the inquiry's result contract without establishing truth or full semantic adequacy. Preserve actual authorship and publication inputs for supplied answers. Later declarations can add alternatives, supersede or withdraw exact designations. They preserve earlier selections and content ownership. Recency gives no priority. A failed replacement leaves earlier answers standing. [[Inquiry attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] [[Answer acceptance](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]

## Replace the paragraph beginning “Investigram relationships organize retained contributions through…” under “Relationship”

**Investigram relationships** organize retained contributions through provenance, exposure and amendment information. **Entries** assert qualified uses of information in attributes. Both differ from relationships in the described architecture. Shared representation does not merge their meanings. [[Entries](decisions/attributes-and-entries.md#entries-and-declarations)]

## Replace the paragraph beginning “Retained content supplied to a producer…” under “Captured bases, program inputs and Projection requests”

Retained content supplied to a producer contributes to its captured basis with its actual coverage, role, provenance, qualifications and limitations. Delivery alone establishes neither reliance nor evidential support. A reference alone supplies no content. The content, entries and status snapshots selected into a Projection contribute to its captured basis separately from production inputs and captured program states. Answer assembly and retrieval create no production exposure. [[Production and selection](decisions/qualified-answers-over-contributions.md#application-answers-and-captured-bases)] [[Delivery roles](decisions/attribute-acquisition.md#delivery-roles)]

## Replace the paragraph beginning “Declarations and their grounds take the…” under “Investigation audience and domain”

An attribute's definition and entries share the Domain fixed by its acceptance contract. Declarations and their grounds must satisfy that Domain, including on displacement. The Architectural Survey contract permits architecture-domain answers and Entity entries, including revisions by a book-domain organizer. Their grounds exclude book-organizing judgments. Selected content retains its own domain. [[Attribute Domain](decisions/attributes-and-entries.md#domain-of-an-attribute)]

## Replace the paragraph beginning “References bound to investigrams, items, associations,…” under “Session”

References bound to investigrams, items, attributes, entries, Query results and result designations retain their exact meanings. Later declarations change derived standing while preserving identity and captured content. [[Entries](decisions/attributes-and-entries.md#entries-and-declarations)] [[Immutable contributions](decisions/common-analysis-contributions.md#immutable-analysis-contributions)]

## Replace the paragraph beginning “A Lens selects engine information according…” under “Projection”

A Lens selects engine information according to its question/method contract. It can select Query-result designations, but these are not Projections and there is no required one-to-one Lens/invocation/investigram mapping. Preserve exact content, entries, qualification and status selected for the answer. Current designated answers retain equally standing alternatives. Method-specific answers retain that method's findings with applicable history available. An exact Projection does not acquire later changes. [[Lens selection](decisions/qualified-answers-over-contributions.md#lens-answers-and-engine-selection)]

## Replace the “Organizing metadata” item under “Investigram”

- **Organizing metadata:** where supplied, dynamic attribute definitions, declarations, qualified follow-up options, illustrations and inconsistency reports. [[Definitions](decisions/attributes-and-entries.md#informands-and-definitions)]

## Replace the paragraph beginning “Successful submission acceptance is atomic, without…” under “Investigram”

Successful submission acceptance is atomic, without parent/child nesting. A terminal coverage or fulfillment shortfall may instead retain only valid, reference-closed content after repair. No declaration, identity or attribute definition proposed by that failed submission takes effect. Report partial retention separately. Structural, reference and authority failures permit no partial retention from that submission. [[Acceptance boundary](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)] [[Establishment](decisions/attributes-and-entries.md#informands-and-definitions)]

Different producers in one pool retain separate provenance and exposure. Content can be referenced across owners without copying or strengthening it. A declaration-only contribution needs no artificial root. Addressable items without entries remain discoverable through their owning investigram and available for later acquisition and use. [[Qualified uses](decisions/attributes-and-entries.md#entries-and-declarations)]

## Replace the paragraph beginning “Content contracts may explicitly declare dependencies…” under “Analysis content and content items”

A **current reference** identifies information whose subsequent changes matter under the content or selection contract. It can select an exact entry, including through answer membership. Qualified uses of the data carry its applicable current references. Historical references, ordinary citations and structural locators carry no such implication. A reference alone does not establish acquisition. [[Selection and change](decisions/publication-dependencies.md#selection-and-change)]

## Replace “Content association” with the following two definitions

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

## Replace the paragraph beginning “A book map situates investigations through…” under “Book map and book objects”

A **book map** situates investigations through nodes, tags and qualified relationships. Its **book objects** are identities in PostCode's organizing model, distinct from software Entities, Query results and immutable answers. Each includes an informand and can serve as an investigation subject. The initial book belongs to one application Session and configured project. It needs no separate informand. [[Book attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)]

## Replace the paragraph beginning “A BookMapNode identifies a supported inquiry…” under “Book map and book objects”

A **BookMapNode** identifies a supported inquiry with its applicable defining information and fixed result requirements, whether ordinarily input-identified or explicitly established. Within a book, a Query result determines at most one node, which is an object with its own informand. Repeated inquiry registration, new answer designation and fresh execution reuse that node. It can exist before evaluation where the inquiry's establishment contract permits it. [[Node attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] PageNode and AccountNode are the two supported kinds.

## Replace the paragraph beginning “Node Characterization assesses a node's description,…” under “Book map and book objects”

Organizing description and map label are separate concern attributes on a node. Its tag assignments form a collection. A tag's definition and a relationship's assertion are concern attributes on their respective objects, each separate from its map label. Node Characterization assesses a node's description, tag selection, optional labels and local relationships. Organizing Focus assesses a coherent rationale and any tags or relationships expressing it. Their exact selections neither duplicate the operative map nor assign maintenance responsibility. [[Book attributes](decisions/attributes-and-entries.md#inquiry-and-book-attributes)] [[Focused assessments](decisions/focused-book-organization.md#investigation-contracts)]

## Replace “Exposure and reconsideration” in full

### Exposure and reconsideration

*[decision: [Publication inputs](decisions/publication-dependencies.md#publication-inputs)]*

An **exposure index** records qualified information actually delivered to each producing execution, including scope, route, position, coverage and purpose. Exposure is distinct from reliance, citation, selection and understanding. Shared acceptance, bare references, identity resolution, human browsing and answer assembly create no exposure.

A **supporting acquisition** supplies input whose changes can affect subsequent publications. **Historical review** supplies earlier work to inspect or guide investigation. A **fixed object of examination** is the exact material the question addresses. Review and examination preserve receipt without establishing supporting dependencies. The same material can separately be acquired for support. [[Delivery roles](decisions/attribute-acquisition.md#delivery-roles)]

**Publication** fixes the supporting inputs of each output when its producer's submission is accepted. Outputs from the same producer in that submission share supporting acquisitions through that point. Later receipts do not extend them. Current references, including designated entry membership, can establish dependencies independently of delivery. Literal data alone does not convey its producer's input dependencies. [[Selection and change](decisions/publication-dependencies.md#selection-and-change)] [[Literal data](decisions/publication-dependencies.md#literal-data)]

**Needs reconsideration** is derived separately for each investigram and each entry. A **cause** identifies an accepted change that reaches one of them through an applicable dependency. A **warning** discloses the cause to the extent permitted. [[Status and disclosure](decisions/publication-dependencies.md#status-and-disclosure)]

An investigram bears producing-context causes from its producer's supporting inputs through publication. Each entry, including each answer designation, has its own standing and exposes the producing-context causes of the declaring investigram separately from causes through membership and other current references. Its own displacement alone changes its standing. A Query result has no single combined warning set. A content item has no independent standing or reconsideration status. Its owner's history remains available. [[Status bearers](decisions/publication-dependencies.md#status-and-disclosure)]

Knowing about a change can account for its direct effect on a subsequent publication without settling its effects through another affected entry. A warning neither proves error nor prevents reuse or initiates investigation. Absence of a warning does not certify currentness. Exact captures preserve earlier status. [[Timing](decisions/publication-dependencies.md#timing-by-route)]
