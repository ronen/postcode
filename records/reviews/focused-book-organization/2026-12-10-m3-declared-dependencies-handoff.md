# M3 declared association dependencies and membership propagation

Record type: handoff
Prepared: 2026-12-10
Task: [Focused book organization](../../tasks/2026-12-09-focused-book-organization.md)
Review gate: Intermediate M3 review of dependency and timing semantics
Review target: `aef014d98368afbb86b5f5d8af8da156d92b3c7f`
Baseline: `cbd8caf2b4855a3de62e023c2428c92ad2563a87`
Branch: `codex/focused-book-organization`
Worktree: `../app-worktrees/focused-book-organization` relative to the primary checkout
Pull request: [ronen/postcode#17](https://github.com/ronen/postcode/pull/17)

## Review assignment and boundaries

Independently assess whether a content contract can declare a dependency on an exact qualified use, and whether its later displacement reaches each applicable answer through the correct routes. Verify timing, domain access, qualified history and the distinction between retained references and actual exposure. Recommend whether the general mechanism is sufficient for the next milestone.

M3 includes a controlled book-domain contract. M4 applies the mechanism to production tag assignments and relationship perspectives. Later milestones cover live investigations and book-map integration.

## Governing context

- [Plan and verification matrix](../../../docs/plans/focused-book-organization.md) and [M2 disposition](2026-12-10-m2-answer-acceptance-disposition.md)
- [Declared dependencies and answer membership](../../../docs/decisions/declared-association-dependencies.md), [exposure and reconsideration](../../../docs/decisions/association-organization-and-exposure.md#exposure-and-reconsideration), and [answer acceptance](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)
- [Core concepts](../../../docs/core-concepts.md), [architectural constraints](../../../docs/architectural-constraints.md), [application specification](../../../docs/app-specification.md), [engineering guidelines](../../../dev/engineering-guidelines.md) and [implemented contribution architecture](../../../docs/architecture/contributions.md)

## Result under review

A content contract supplies the expected target and the meaning of its dependency through `resolve.dependency`. The ledger resolves the exact local or retained use, checks its target and domain across the assembled pool, and records the edge on the item. An ordinary association reference continues to carry only its reference semantics.

Status follows exact displacement events through item-declared dependencies and association membership. Each affected use records the displacing declaration once, with its immediate routes. Following those routes reveals nested paths. Each use filters changes at its own acceptance boundary. Production exposure continues to use actual deliveries and the knowledge recorded for that submission. Captured answer support includes historical dependency uses, qualifications and grounds. Acquiring a dependent item discloses dependency standing and records any exact prior displacements that were communicated.

## Verification already performed

Type checking and build passed. The dependency, book foundation and exposure suites passed all 48 tests. In the full `npm test` run, 600 of 603 passed in the sandbox. The three failures required a loopback sign-in callback. Running `node --test _build/test/chatgpt-auth.test.js` with loopback access passed all 20 tests in that file.

| M3 verification row | Evidence |
| --- | --- |
| Declared dependencies | `test/association-dependencies.test.ts` exercises forward references, wrong result targets, withdrawal references, citations, revised uses and reference closure after unsuccessful acceptance. The controlled book assessment in `test/book-foundation.test.ts` checks wrong objects and roles, and compares a later withdrawal within the original organizer production against one by a separate producer. The original production acquired no information by declaring the dependency. |
| Membership and cause limits | The standalone suite exercises a converging membership graph, nested dependencies, immutable answer selection, precise immediate routes and a cycle. The exclusion test separates exposing the declarer and the referenced item owner from selecting their association. The actual reader inherits the change through both owners. The existing exposure suite covers shared production, knowledge and notices. |
| Alternatives and timing | The standalone suite distinguishes an alternative added inside an acquired inventory from displacement of a specific definition. An already displaced definition remains explicitly selected on a historical use. The tests inspect the disclosed change and qualifications, check older causes on the original uses, and follow a new displacement across both outer route kinds. |

## Review focus and reproduction

Run `npm run build`, then `node --test _build/test/association-dependencies.test.js _build/test/book-foundation.test.js _build/test/contribution-exposure.test.js`. Review the acceptance and projection paths as well as the graph traversal.

1. Compare a contract-declared dependency with an ordinary citation and an actually acquired association. Inspect forward references, domain checks, target validation and terminal partial retention.
2. Try a displacement before and after each receiving use's publication, including in one continuing production. Inspect a prior displacement disclosed through a bounded item excerpt. Verify that fixed membership and exact access still reproduce the earlier answer.
3. Check a graph with cycles and converging paths. Inspect immediate routes, their originating items and their target associations, and the cache across ledger positions. The 14-layer fixture queried all 29 uses and counted 58 displacement lookups including standing reads. This measures the controlled case only.
4. Assess adherence to the engineering guidelines and identify the practical consequence of any material departure.

## Findings return

Use the [review-findings template](../../../dev/templates/review-findings.md). With repository write access, commit only `records/reviews/focused-book-organization/YYYY-MM-DD-m3-declared-dependencies-round-N-findings.md`. With read-only access, return the findings and exact reviewed commit to the human.

## Review gate

The task remains active. The human arranges independent review and determines whether M3 is sufficient. Address material findings and return the corrected target for further review when needed before beginning M4.
