# M4 organizing review corrections and live verification

Date: 2026-11-29
Task: [Book organization](../../tasks/2026-11-29-book-organization.md)
Review: [M4 round 1 findings](../../reviews/book-organization/2026-11-29-m4-organizing-round-1-findings.md)
Assignment: [M4 organizing handoff](../../reviews/book-organization/2026-11-29-m4-organizing-handoff.md)
Implementation corrections: `3f0bbdb` and `b372177`
Authority direction recorded before affected implementation: `2454fa3`

## Findings addressed

1. **Accepted with human direction.** Only book-survey productions can add,
   supersede or withdraw designations on survey results. Atomic acceptance checks
   the actual producer's operation, including the targets of withdrawn uses.
   Regression cases cover both ungated organizing-rationale and page-situation
   producers, refusal before a qualifying answer, refusal to displace an existing
   answer, and legitimate survey revision. Existing interim/failure/gate cases
   continue to pass.
2. **Accepted with human direction.** Repertoire authority restricts new inquiry
   registrations and new PageNodes. Existing map pages can be reused, recommended
   and related even outside the repertoire. Repeated registration may reuse an
   existing page; an unplaced inquiry is insufficient. Tests cover survey-side
   relationship creation and assertion, submission-borne reuse, registration reuse,
   refusal without mutation for new destinations, and situation recommendations
   involving existing outside-repertoire pages. The prior strict-reference test
   was changed to reflect the human's accepted choice.
3. **Accepted.** Host-observed accepted changes include declaration operation and
   exact targets, resolving withdrawal targets from displaced uses. Registrations
   include their subjects. The report preserves answer designations while making
   them distinguishable from map declarations without additional lookups. Tests
   exercise an answer-only request, description addition and withdrawal, and object
   registration. Producer-reported `changes` remains separate.
4. **Accepted.** A page-situation cannot recommend its own requesting page, whether
   or not its inquiry belongs to the repertoire. Both cases have atomic-refusal
   regressions.

The [accepted authority decision](../../../docs/decisions/book-organizing-authority.md)
preserves the two consequential choices. Earlier decisions, the original handoff
and the returned findings remain unchanged. Contribution acceptance is version 9;
the revised organizing instructions use common dialog version 21. Hosted wire
format remains version 14.

## Mechanical verification

- `npm run check` passed.
- `npm test -- --test-concurrency=2` passed: **562 tests**, zero failures, skips or
  cancellations; approximately 72 seconds. Authentication tests ran with loopback
  permitted.
- `node --check` passed for both changed trial runners.
- `git diff --check da95ee7 b372177` passed.
- New documentation links resolve; captured JSON parses; artifact references
  reconstruct the original public outputs and map inspections exactly.

An initial focused run exposed an existing negative test that supplied an invalid
configured-project subject to the module-only functionality operation. Previously
repertoire rejection preceded normalization. The revised existing-page lookup
normalizes the question first. The test now supplies a valid declared project
investigation outside the repertoire, isolating the intended authority refusal.
The final full suite includes that corrected case.

## Focused live trial

The actual configured ChatGPT integration used `gpt-5.6-sol`, medium reasoning,
ChatGPT Responses adapter version 7, OpenAI SDK 7.25.0, and wire version 14. No model
override or scripted inference participant was used. The trial used an isolated Git
copy of the four-module assessment fixture, whose complete source and hashes are
retained. Credential-lock access and network access were permitted for this run.

The estimated workload was 21 provider requests; the finite cap was 40, with failed
requests and retries counted. Exactly **21** were dispatched, all with successful HTTP responses and no transport
retry. The local-answer stage required one submission repair; both organizing
stages completed without repair. The earlier M4 trial ledger remains unchanged at
67/70; this was a separate verification objective and budget. Ordinary repeated
requests reused retained work without provider calls.

| Stage | Requests | Total tokens | Cached input tokens | Elapsed seconds | Outcome |
| --- | ---: | ---: | ---: | ---: | --- |
| Survey | 13 | 428,166 | 203,264 | 237.0 | Accepted, fulfilled |
| Local counter answer | 4 | 77,348 | 21,376 | 52.0 | Accepted; no required result contract |
| Page situation | 4 | 84,557 | 22,400 | 52.6 | Accepted, fulfilled |
| Total | 21 | 590,071 | 247,040 | 341.6 | All stages successful |

The local-answer submission preceding request 17 cited evidence not supplied to
that production. Atomic acceptance refused it with “Evidence must identify program
material supplied to this production in this Session.” The ordinary repair turn
corrected the submission and produced the accepted local answer. That request is
included in the ledger and usage totals. The first verification summary omitted
this repair; the follow-up evidence audit corrected that statement and preserved
the exact refusal in the execution artifact.

Token totals include cached input; they are provider usage reports, not confirmed
billing. Context cost remains material and these numbers do not establish a
representative-program cost improvement.

The only injected new destination is `explain-account`, with an explicit stub
binding. Before the survey, the public mechanical API registers one configured-project
`project-guide` state page outside that repertoire. This page has no retained answer;
its explanatory implementation is untested and was never run. The survey retains
three architectural accounts and three prospective explain-account pages, two tags,
two page relationships and current rationale. The initial state page remains present.

Core source observations in the accounts match the fixture: a re-export facade,
a 0–100 clamp, private mutable counter state, and a synchronous callback helper.
The README/source contradiction is preserved. The survey's summary refers to
process/module-lifetime state, while its explicit uncertainties correctly leave
loader, process topology, reload and duplication behavior unverified; the record
does not establish process-wide state lifetime.

Page-situation inspects the existing map and recommends the pre-existing state
page for broader context. It explicitly reports the absence of a retained answer
for that prospective destination and distinguishes it from the narrower numeric
account page. It suggests the two existing tags, creates no map changes or
registrations, leaves the requesting page untagged, and does not change survey
coverage. Its sole host-observed accepted declaration targets its own result.
It neither recommends itself nor invents an already executed destination answer.

## Durable evidence and limits

- [Execution evidence](m4-review-1/execution.json): exact captured catalog/methods,
  changed-file hashes, fixture sources, request ledger and usage, actual instructions
  and tool declarations (including orientation), and attempt/delivery reports.
- [Retained outputs](m4-review-1/retained.json): exact answer projections, operational
  reports, initial and subsequent maps, and registered questions. Deduplicated
  inspection references are artifact-only and were checked by reconstruction.
- [Readable results](m4-review-1/results.md): coverage and situation answers plus
  page maps displaying subjects as well as parameters, distinguishing account pages.

Raw provider exchanges remain ignored. Credential fields and encrypted reasoning
are excluded from the durable captures. The original M4 evidence remains historical;
this record verifies the changed production guidance rather than retroactively
attributing it to the earlier runs.

The live trial exercises permitted outside-page reuse and ordinary survey/situation
work; hostile cross-operation survey edits and forbidden new destinations are
verified by deterministic acceptance tests. This trial does not execute prospective
explanations or repeat a fresh survey. Startup acquisition cost, large flat-group
navigation, organizing-specific invalidation coverage, and representative semantic
and cost assessment retain the limits noted by the reviewer. M5's Cockatiel exercise
and final integrated review remain outstanding.

Further independent M4 review is requested under the existing handoff. The human
has resolved authority semantics, but has not accepted the M4 review gate or
authorized proceeding to M5.
