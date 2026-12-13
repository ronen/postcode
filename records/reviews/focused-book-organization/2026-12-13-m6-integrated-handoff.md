# Focused book organization — final integrated review

Record type: handoff
Prepared: 2026-12-13
Task: [Focused book organization](../../tasks/2026-12-09-focused-book-organization.md)
Review gate: final integrated independent review before task closure
Review target: `1a0c9a9334f16c51c8b9080e4c315067ab25c9fc` (implementation, verification and archives)
Integrated baseline: `d2a092b1abd6353f7a46f199ae3bb0d16f3f65c3` (immediately before task opening)
M6 baseline: `697263cc58641e43775db0402ab2b7381b85d2d1` (accepted M5 disposition)
Branch: `codex/focused-book-organization`
Worktree: `../app-worktrees/focused-book-organization` relative to the primary checkout
Pull request: [ronen/postcode#17](https://github.com/ronen/postcode/pull/17)

## Verification and open evidence requirement

The type check, build and all 620 tests passed. The page-map Lens exposes the
absence of a current definition while preserving identity, qualified associations,
dependency concerns and prior exact captures.

The one authorized live M6 run selected both standing assignments in its answer.
The API integrator's Calls route and the maintainer's State route had separate
grounds in the sampled code. The controlled regression proves that the runtime
can preserve an assignment omitted from a revised answer. **The live case of
deliberately omitting a still-standing association remains open.** Evaluate
the evidence and its significance for acceptance. The human expressly reserved
that decision for final review. No further hosted run is implied by this handoff.
[Integrated report](../../validation/focused-book-organization/m6-integrated.md)

## Assignment

Review the complete branch against the [approved plan and validation matrix](../../../docs/plans/focused-book-organization.md#validation-requirements), including changes made in response to intermediate reviews. Assess the actual editorial judgments separately from runtime conformance. The [task and follow-ups](../../tasks/2026-12-09-focused-book-organization.md), [application specification](../../../docs/app-specification.md), [core concepts](../../../docs/core-concepts.md), [architectural constraints](../../../docs/architectural-constraints.md) and [engineering guidelines](../../../dev/engineering-guidelines.md) govern this review.

The governing decisions cover [establishment and answer acceptance](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md), [declared dependencies](../../../docs/decisions/declared-association-dependencies.md), [focused book organization](../../../docs/decisions/focused-book-organization.md) and [interim revision authority](../../../docs/decisions/focused-answer-revision-authority.md). The [implemented architecture](../../../docs/architecture/book-organization.md) and [capability reference](../../../docs/capability-reference.md) describe the resulting public and internal surfaces.

## Evidence by plan row

| Plan rows | Implementation and evidence to challenge |
| --- | --- |
| M1 establishment, first-answer boundary, discovery | Check distinct equal-prose identities, same-submission first answers, ordinary lookup and retry, and discovery by the answered operation in [inquiry establishment](../../../test/inquiry-establishment.test.ts). Read the [M1 disposition](2026-12-09-m1-inquiry-establishment-disposition.md) for the corrected registration paths. |
| M2 fulfillment, failure classification, identity and content boundary | In [answer acceptance](../../../test/answer-acceptance.test.ts), challenge invalid alternatives, mixed failure classes and reference closure across owners. A terminal shortfall can retain eligible content with the original qualification and exposure, while new identities and designations are withheld. |
| M2 repair and retention, outcomes and lifetime | Check fresh revision, ordinary reuse of the latest reusable attempt, preservation of standing answers, late responses and invalidation. The [M2 disposition](2026-12-10-m2-answer-acceptance-disposition.md) links corrections and the affected execution and projection paths. |
| M3 declared dependencies, membership and cause limits, alternatives and timing | Inspect [dependency tests](../../../test/association-dependencies.test.ts) alongside [book foundation](../../../test/book-foundation.test.ts). Follow an exact declaration from selection through displacement, nested membership, and historical delivery. Check alternative definitions, bounded cycles and shared-exposure limits against the [M3 disposition](2026-12-10-m3-declared-dependencies-disposition.md). |
| M4 focus continuity, empty outcomes and retained rationale, brief guidance | Compare the supplied and fresh qualified briefs, pure rationale, alternative definitions and unsupported hierarchy in the [M4 direct trials](../../validation/focused-book-organization/m4-direct-accounts.md). A historical brief is guidance, and an explicit fresh execution preserves the inquiry identity. |
| M4 characterization, capabilities and labels, direct publication | Probe role/endpoint and identified-inquiry authority on additions and displaced designations. Check final-only focused publication, explicit withdrawals and earlier standing answers after unsuccessful attempts in [book execution](../../../test/book-execution.test.ts) and the [M4 disposition](2026-12-10-m4-focused-accounts-disposition.md). |
| M5 supplied assessments, coverage, authority and requester | Check a complete multi-inquiry survey submission, including a placed-account assessment. In [book organizing](../../../test/book-organizing.test.ts), try missing, ineligible and wrong-endpoint members, and all three requester-assignment revisions. Check rollback and actual shared exposure. See the [M5 disposition](2026-12-13-m5-survey-situation-disposition.md). |
| M5 assessed arrangement, M5–M6 useful organization | Compare the initial, revised, directed and empty-map surveys in the [M5 trials](../../validation/focused-book-organization/m5-organizers.md) with the direct focus and node runs. Inspect recommended versus applied changes, exact memberships, displaced designations, source grounding and which paths a reader can actually follow. The [integrated report](../../validation/focused-book-organization/m6-integrated.md) records the authorized M6 comparison and its limits. |
| M6 missing definitions and client regression | From a referenced tag with two definitions, withdraw each in turn. Inspect the surviving label, tag identity, both dependent uses and their exact causes. Remove the assignment, then the relationship assertion. Check exact prior maps, filtering of AccountNode paths, read-only access and frozen captures in [book foundation](../../../test/book-foundation.test.ts) and [book application](../../../test/book-application.test.ts). The [presentation tests](../../../test/book-presentation.test.ts) exercise the fallback label with historical content available in support. |

## Reproduction and findings

Run `npm run check` and `npm test -- --test-concurrency=2` with local authentication callbacks available. The normal test entry point builds and runs the whole suite, including native producers and general contribution, answer, exposure, hosted, application and usage tests. Review the retained captures without new provider requests. For the new Lens checks alone, build and run `node --test _build/test/book-foundation.test.js _build/test/book-application.test.js _build/test/book-presentation.test.js`.

Assess the qualified limits in the integrated report and the interfaces for reassessment and page composition. Report any material departures from the engineering guidelines with their consequences. Return the reviewed commit and findings under the [review workflow](../../../dev/review.md) using the [findings template](../../../dev/templates/review-findings.md). With write access, commit only a dated `m6-integrated-round-1-findings.md` in this directory. The human arranges independent review and determines when the final gate is sufficient.
