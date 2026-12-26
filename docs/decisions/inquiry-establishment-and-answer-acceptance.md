# Inquiry establishment and contract-conforming answers

Status: partially superseded
Decided: 2026-12-09
Arising from: [Focused book organization](../plans/focused-book-organization.md)
Scope: all investigation families; explicit inquiry identity, supplied answers, acceptance and terminal partial-content retention
Superseded in part:

- [Inquiry identity and establishment](#inquiry-identity-and-establishment), first-answer establishment, focus identity, optional registration of a maintainer and authority to supply another inquiry, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#maintenance).
- [Answer acceptance and partial retention](#answer-acceptance-and-partial-retention), [Reference closure of retained content](#reference-closure-of-retained-content) and [Repair ending without an eligible final submission](#repair-ending-without-an-eligible-final-submission), the boundary of successful publication, treatment of incomplete assessments and reference eligibility in repair, preserving qualified terminal content retention, by [Executing and publishing assessments](assessment-execution.md#execution).

Supersedes:

- [Qualified declarations and exact uses](association-organization-and-exposure.md#qualified-declarations-and-exact-uses), only whole-pool retention; declaration acceptance remains submission-wide atomic, by [Answer acceptance and partial retention](#answer-acceptance-and-partial-retention).
- [Result designation and historical selection](association-organization-and-exposure.md#result-designation-and-historical-selection), only designation fulfillment and partial-retention acceptance, by [Answer acceptance and partial retention](#answer-acceptance-and-partial-retention).
- [BookMapNode](book-map-and-qualified-access.md#bookmapnode), only the requirement that every underlying inquiry has defining subjects and parameters and can be registered without an answer, by [Inquiry identity and establishment](#inquiry-identity-and-establishment). One node per inquiry and distinct node identity remain binding.
- [Book account investigations](book-organizing-investigations.md#book-account-investigations), only acceptance of nonfulfilling designated answers, by [Answer acceptance and partial retention](#answer-acceptance-and-partial-retention).
- [Organizing execution and accepted submissions](book-organizing-investigations.md#organizing-execution), only whole-pool retention on shortfall and nonfulfilling designation acceptance, by [Answer acceptance and partial retention](#answer-acceptance-and-partial-retention). The survey prerequisite continues to require a qualifying standing answer.
- [Identified things and inquiry results](common-analysis-contributions.md#identified-things-and-inquiry-results), only universal input-based inquiry identification, by [Inquiry identity and establishment](#inquiry-identity-and-establishment).
- [Immutable analysis contributions](common-analysis-contributions.md#immutable-analysis-contributions), only whole-pool retention on a contract shortfall, preserving content validity and actual provenance, by [Answer acceptance and partial retention](#answer-acceptance-and-partial-retention).
- [Access and outcomes](common-analysis-contributions.md#access-and-outcomes), only acceptance of nonfulfilling designations, whole-pool retention and reusable-outcome classification for terminal coverage/fulfillment shortfalls; actual attribution, qualification and substantive-correctness distinctions remain binding, by [Answer acceptance and partial retention](#answer-acceptance-and-partial-retention).
- [Discovery by registered investigation](investigation-audience-and-domain.md#investigation-discovery), only the assumption of subject/parameter-based identity for every inquiry, by [Inquiry identity and establishment](#inquiry-identity-and-establishment).
- [Answer identity and request reuse](qualified-answers-over-contributions.md#answer-identity-and-request-reuse), only universal input-based inquiry identity; Projection identity, exact selection, fresh attempts and ordinary request reuse remain binding, by [Inquiry identity and establishment](#inquiry-identity-and-establishment).

## Context

An organizing concern may continue while its tags, relationships and explanatory brief change. Defining the inquiry by its present outputs would turn every meaningful adjustment into a different question. The general contribution model must support a deliberately established inquiry whose identity survives those adjustments.

The existing acceptance policy separates valid contributions from request fulfillment and processes all valid declarations even when an answer lacks required content. That preserves useful progress but permits a nonfulfilling answer designation. Supplied first answers and atomic organizing assessments require a stronger answer boundary. Preserving valid content does not require accepting its use as a contract-conforming answer.

## Decisions

### Inquiry identity and establishment

A Query result identifies a continuing inquiry, separately from each execution and its produced answers. Ordinary inquiries remain identified by operation, effective subjects, parameters, explicitly selected context and result requirements. Equivalent requests reuse that identity; explicit fresh execution creates another producing attempt without replacing the inquiry.

Support explicit establishment alongside input-based registration. The system allocates a stable inquiry identity; subsequent executions select it. Its registered operation, result contract and any other identity-bearing context remain fixed. A different operation or contract requires a different inquiry. A mutable brief in an answer is neither an identity parameter nor a general QueryResult attribute.

Explicit establishment is deliberate creation, not semantic deduplication. Equal titles, briefs or output collections do not merge inquiries. Ordinary input-based reuse remains unchanged. A fresh attempt records its actual invocation, producer and acquired inputs separately from the continuing inquiry. Query-result selection and supported subject resolution must work with both identity forms.

When supplying a first answer together with a new inquiry, establish the inquiry and accept the answer atomically. Validate and reuse an already established inquiry rather than allocating another. Submission-local references or an equivalent transaction can express this without exposing a dangling inquiry. A transport retry of the same acknowledged or unacknowledged creation is distinguished from a deliberate second creation; it cannot silently duplicate the inquiry.

An operation's establishment contract can require a supplied first answer. Enforce this across creation paths, not by an operation-name special case. Organizing Focus declares that requirement; its title and brief arrive in the first answer. Node Characterization permits ordinary unevaluated registration. The requirement is about establishment, not perpetual answer standing: later withdrawal preserves inquiry identity and historical answers.

Discovery by registered investigation returns stable inquiry identity and applicable defining information without assuming a subject set. It follows the answered operation, not the actual producer of its answers. Scope, coverage, domain filtering and exposure continue to apply. Titles and briefs retained in qualified answers require answer acquisition; registration discovery is not a delivery of that content. Supplied startup answers record actual exposure just as subsequent acquisition does.

**Rationale and alternatives.** An immutable brief parameter would give ordinary input-based identity but make refinement change the inquiry. A system-generated opaque parameter could technically distinguish ordinary registrations; it would nevertheless have to mean deliberate creation, require retry semantics and be hidden from semantic question inputs. Explicit establishment represents that distinction directly without asking agents to invent dummy UUIDs or unique titles. A free-prose question as a reuse key would invite accidental splits and unjustified merging. Human-facing named investigations remain coherent; an agent-facing organizing brief is a continuing handoff, not an arbitrary new human-facing investigation family.

### Answer acceptance and partial retention

Every accepted answer designation mechanically fulfills its inquiry's result contract, irrespective of the actual producer, family or whether it adds an alternative or replaces an answer. Validate the assembled exact designated membership, including reused content and associations. Eligible references alone do not fulfill a missing required result. A rejected replacement leaves the previous answer standing.

Mechanical fulfillment means conformance to permitted answer forms, not truth or complete resolution of the objective. Contracts explicitly consider partial, inconclusive, unable-to-answer and successful-empty forms. A permitted limited form still discloses its limitations. Content shape, designation fulfillment, producer-reported inability and substantive correctness remain separate observations. Withdrawal alone is not a replacement answer; an unevaluated registration creates no answer.

Classify acceptance failures before choosing an outcome:

| Failed check | Outcome after unsuccessful bounded repair |
| --- | --- |
| Structural or reference validity | Reject the submission; retain no partial content from it. The repair-fallback decision below governs earlier eligible submissions. |
| Capability or authority restrictions | Reject the submission; retain no partial content from it. |
| Required assessment coverage | If otherwise valid and authorized, retain eligible content only. Accept no declarations or identities proposed by the failed submission. |
| Result-contract fulfillment | If otherwise valid and authorized, retain eligible content only. Accept no declarations or identities proposed by the failed submission. |

Checks compose. An authority or structural failure cannot obtain partial retention by also having a contract shortfall. Coverage includes a missing or inadequate required covering assessment; it does not excuse an unauthorized declaration. Preserve the existing narrower authority checks for survey answers, requested-page assignments, domains and supported references.

The rejection unit is all declarations in the submission. If one of ten assessments fails its contract, none of the ten sets of declarations takes effect. Do not partition the submission into independently accepted groups. Earlier accepted submissions remain intact. Broad organizers can submit independent complete assessments separately where independent acceptance is useful.

Attempt bounded repair before partial retention. A corrected successful submission is accepted atomically, without first publishing material from unsuccessful repair attempts. An otherwise valid, authorized terminal submission with a coverage or fulfillment shortfall produces content-only retention. This is a host behavior for mechanical and agentic producers, not a request that an agent resubmit findings after exhausting its repair budget. Direct focused execution gains no intermediate-publication permission.

Report the retained content addresses, unaccepted declarations and mechanically detected shortfalls, separately from producer-reported inability. Do not silently drop a designation and report success. Preserve actual producer, domain, qualification, support, Session validity and exposure. An owning investigram makes retained partial content discoverable without inventing a result designation or topical use. It is not an independently executed answer by the inquiry whose designation failed.

No declaration in a partial-retention outcome takes effect: additions, supersessions and withdrawals are all unapplied. No identity proposed by the failed submission is established, including tags, nodes, relationships, inquiries bundled with first answers and answer-free inquiry registrations. This includes answer-free Node Characterization or human-facing inquiries proposed for PageNodes. Content retention cannot establish book objects or another rejected identity merely to make its references resolvable. Earlier identities remain available under ordinary lifetime rules.

A terminal coverage or fulfillment shortfall with content-only retention is a reusable terminal outcome, including when reference closure leaves no eligible new content. An ordinary equivalent request reuses that outcome and reports the same shortfall and any retained content; it does not silently execute again. Explicit fresh execution bypasses reuse of that completed attempt under the existing fresh-investigation contract, preserving earlier content and history. Reuse neither accepts the rejected designations nor turns the shortfall into a fulfilled answer. A survey shortfall cannot itself open the survey gate; an earlier qualifying standing survey answer remains available unless explicitly displaced by an accepted revision. Exact answer access remains distinct from attempt reporting. This classification does not make communication/service failures, configuration unavailability or Session interruption reusable, or recategorize a structurally invalid/unauthorized final attempt merely because the earlier-submission repair fallback preserves some content; those retain the existing termination-cause policy.

#### Reference closure of retained content

Retain only content and required qualification/provenance support whose typed references can resolve in the retained Session or in that same content-only retention. Compute a reference-closed eligible set: content requiring an unaccepted identity, declaration or omitted item is ineligible, as is content depending on it. Do not rewrite reference meaning, fabricate objects, accept an unauthorized declaration or treat a failed local reference as external prose. Report excluded items and the reference limitation in attempt diagnostics. The complete submitted proposal can remain an attempt diagnostic under existing access/lifetime boundaries; diagnostics are not qualified retained findings.

This policy preserves valid, independently retainable progress, not an unconditional promise to save every item in a failed submission. Content with valid references to earlier retained associations preserves their exact qualification and standing. Domain and ownership checks apply during closure; content from different producers cannot acquire merged provenance through the fallback.

#### Repair ending without an eligible final submission

If repair terminates with no eligible final submission but an earlier attempt supplied a structurally valid, authorized submission with only a coverage/fulfillment shortfall, retain the reference-closed content of the most recent such submission. Do not union content across attempts. If none exists, retain no new findings. This fallback preserves otherwise retainable earlier findings when a later repair fails, while avoiding a union of content from different attempts.

Preserve the chosen submission's actual producer and submission-time knowledge boundary. Do not claim later repair deliveries were known before that submission or erase actual shared production exposure. Evaluate references and Session validity at retention; no late retention after Session invalidation or cancellation is authorized. Report which submission supplied the retained content and why the final attempt was not eligible. Later retry after terminal retention is distinct from repair before retention; it references retained addresses and must not duplicate already accepted effects. The implementation plan must validate the chosen fallback before calling the mechanism complete.

**Rationale and alternatives.** The earlier rule retained and processed valid declarations despite incomplete fulfillment. We retain its protection of useful content but deliberately replace acceptance of nonfulfilling designations. Rejecting the entire contribution forever would lose findings after bounded repair. Selectively accepting successful declaration groups would require inferred independence and partly applied agent submissions. Submission-wide declaration atomicity retains the producer's grouping while terminal content retention preserves evidence. Contract conformance does not turn limited findings into complete or correct answers.

### Adoption and conformance

The current ledger accepts pools atomically and reports fulfillment separately. It has ordinary input-based inquiry registration, but not explicit establishment with contract-required first answers or terminal partial retention. These are known conformance gaps, reconciled by [milestones 1 and 2](../plans/focused-book-organization.md#milestones). Do not advertise the new guarantees before implementation and verification; existing behavior must continue to disclose nonfulfillment accurately during transition. Existing producer authorization, Session validity, exact history and qualification are not relaxed.

Audit all designation producers and result contracts, including mechanical producers and specialized diagram requirements. Update attempt outcomes, reusable-outcome handling, discovery and callers together; do not merely change fixture expectations. Version identity/contract methods whose meaning changes. Session-local retention does not require migration of persisted books.

Adoption of the completed decision does not itself establish implementation conformance or authorize implementation.
