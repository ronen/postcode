# Proposed revisions to docs/decisions/book-map-and-qualified-access.md

Replace the document heading and lifecycle metadata (leave all historical substantive text unchanged) with the following complete unit. Preserve its existing explicit anchor IDs.

# Book map objects and qualified access

Status: partially superseded
Decided: 2026-11-28
Arising from: [Book organization](../plans/book-organization.md)
Scope: book identities, organizing authority, qualified discovery, page-map delivery and client inspection
Superseded in part:

- [BookMapNode](#bookmapnode), only the requirement that every underlying inquiry has defining subjects and parameters and can be registered without an answer, by [Inquiry identity and establishment](inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment). One node per inquiry and distinct node identity remain binding.
- [AccountNode](#accountnode), only blanket book-account eligibility, by [Investigation contracts](focused-book-organization.md#investigation-contracts).
- [Tags, relationships and editorial authority](#tags-relationships-and-editorial-authority), only the account repertoire, tag-creation capabilities and exclusive page-composition tag control, by [Independent execution and access](focused-book-organization.md#independent-execution-and-access).
- [Book objects as association targets and subjects](#book-objects-as-targets-and-subjects), only the Organizing Rationale subject contract and blanket unordered-subject-set rule, by [Investigation contracts](focused-book-organization.md#investigation-contracts).
- [Integration surface](#integration-surface), only the two-account repertoire and its creation permissions, by [Independent execution and access](focused-book-organization.md#independent-execution-and-access).
- [Reconsideration across relationships and tags](#reconsideration-across-relationships-and-tags), only the absence of acquisition-independent tag-definition dependencies, by [Tag definitions and qualified uses](declared-association-dependencies.md#tag-definitions-and-qualified-uses).

Supersedes:

- [Qualified declarations and exact uses](association-organization-and-exposure.md#qualified-declarations-and-exact-uses), only its restriction of association targets to Entity and Query result, by [Book-object targets and subjects](#book-objects-as-targets-and-subjects). All declaration, qualification, displacement and ownership rules remain in force.

---
