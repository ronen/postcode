# M2 answer acceptance and terminal partial retention

Record type: handoff
Prepared: 2026-12-09
Task: [Focused book organization](../../tasks/2026-12-09-focused-book-organization.md)
Review gate: Intermediate M2 review before M3
Review target: `9eeca29f2eabffa7c4ea976e880ba9d360a6ebbd`
Baseline: `ce075c0c185958af67ede1a9c0207b62415f433f`
Branch: `codex/focused-book-organization`
Worktree: `../app-worktrees/focused-book-organization` relative to the primary checkout
Pull request: [ronen/postcode#17](https://github.com/ronen/postcode/pull/17)

## Review assignment and boundaries

Independently assess whether every supported answer designation has the same fulfillment and authority boundary, and whether a failed submission can publish exactly the content allowed by the decision. Recommend whether M2 is sufficient to proceed. Examine both direct ledger callers and application entry points. M3 association status propagation, the new book operations and their coverage rules, and live book trials belong to subsequent milestones.

## Governing context

- [Approved plan and verification matrix](../../../docs/plans/focused-book-organization.md) and [M1 disposition](2026-12-09-m1-inquiry-establishment-disposition.md)
- [Answer acceptance and partial retention decision](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)
- [Core concepts](../../../docs/core-concepts.md), [architectural constraints](../../../docs/architectural-constraints.md), [application specification](../../../docs/app-specification.md) and [engineering guidelines](../../../dev/engineering-guidelines.md)

## Result under review

The ledger checks each added or superseding designation against the contract of its target inquiry and the exact content selected by that designation. Mechanical production, direct dialogs, supplied answers and organizer dialogs converge there. Withdrawals express no answer. Inquiry registration alone creates no designation. Native module identification and topic uses have no independent path for designating an answer.

The state-diagram contract requires a selected state model with at least one state. Architectural survey and organizing rationale require the account's summary and explicit aspects, which may report limitations. Survey coverage and page situation require their structured content, including supported limited forms and empty destination selections. Uncontracted inquiries preserve their existing designation rules. Content-only submissions remain possible where the operation permits them.

A repairable shortfall stages the submission without publishing it. Successful repair applies the corrected submission atomically. On eligible terminal failure the ledger retains qualified content from a single submission, at its original knowledge boundary, and reports which declarations and items it withheld. Production records expose the actual termination cause independently of any retained content. Ordinary equivalent requests reuse a terminal contract shortfall. Fresh dialog startup can list up to 32 qualified retained item addresses and their total. Subsequent acquisition records actual exposure.

## Verification already performed

`npm run check` and the build passed. The full `npm test` run passed 593 of 596 tests in the sandbox. Its three failures were local loopback sign-in tests. Rerunning `node --test _build/test/chatgpt-auth.test.js` with loopback access passed all 20 tests in that file. The following matrix records implementing-agent checks.

| M2 matrix row | Evidence and reproduction |
| --- | --- |
| Fulfillment | `test/answer-acceptance.test.ts` exercises mechanical repair, mixed alternatives, failed replacement and withdrawal, and permitted partial, inconclusive, unable-to-answer and empty forms. `test/contribution-results.test.ts`, `test/contribution-state.test.ts` and `test/contribution-application.test.ts` cover supplied, specialized and follow-up answers. Prose alone fails the state-diagram contract. |
| Failure classification | The standalone suite combines coverage and authority defects, supplies an ineligible terminal repair, and checks that one failed designation also withholds unrelated valid changes. Dialog and result tests cover missing/reference-invalid input and provider-reported inability. |
| Identity and content boundary | The standalone mixed-producer test follows exact support across owners, checks transitive exclusions and existing association references, and exercises provider identity reuse. The terminal survey test in `test/book-organizing.test.ts` withholds the proposed tag, node, relationship and two answer-free inquiries, and checks immutable access and discovery. |
| Repair and retention | The standalone suite exercises successful repair, several eligible submissions followed by an invalid or unauthorized submission, and a service failure after an eligible submission. Inspect submission index, knowledge, evidence, ownership, reasons and retained addresses. The application tests check the reported partial outcome and retrieval through application routes. |
| Outcomes and lifetime | The standalone suite checks cancellation, Session invalidation, an empty retained set, cache reconstruction, provider call counts, fresh success and transient failure retry. The terminal survey test checks the gate before and after an earlier qualifying answer and fresh access to retained content. `test/investigation-answer-outcomes.test.ts` covers ordinary and fresh requests after communication and configuration failures. |

Earlier tests that used accepted, unfulfilled designations for setup now construct the intended case explicitly. A qualified partial model supports rendering. A valid result followed by a failed attempt exercises prior standing. A contract shortfall exercises failed reporting and content-only retrieval. The offline structured-account trial accepts the revised dialog method identity.

## Review focus and reproduction

1. Build with `npm run build`. Run `node --test _build/test/answer-acceptance.test.js _build/test/book-organizing.test.js _build/test/contribution-application.test.js` for the mechanism, gate and application cases.
2. Trace ledger validation before shortfall selection, including cross-producer and nested uses, declared authority, local identities and a prior standing answer. Try a failed mixed submission with an independent valid group.
3. Inspect the retained reference closure and the capture time of delivery, evidence and knowledge. Check cancellation during repair, a completed interim submission, an ineligible final repair, and ordinary reuse after rebuilding the evaluator.
4. Assess the implementation against the engineering guidelines. Report practical consequences of material departures, including any supported way to bypass validation or publish a withheld identity.

## Findings return

Use the [review findings template](../../../dev/templates/review-findings.md). With repository write access, commit only the record `records/reviews/focused-book-organization/YYYY-MM-DD-m2-answer-acceptance-round-N-findings.md`. Leave implementation and other records intact. With read-only access, return findings and the reviewed commit to the human.

## Review gate

The task remains active at M2. The human arranges independent review and determines sufficiency. Address material findings and return the corrected implementation for further review as required before beginning M3.
