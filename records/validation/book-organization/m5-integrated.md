# M5 integrated book evaluation

Date: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Plan: [Book organization](../../../docs/plans/book-organization.md)

The `initial`, `accounts` and `final` directories below preserve the @21/@22 trials
presented at the first integrated handoff. Subsequent review corrections, the @23/@24
rationale evaluation and the human's accepted visual-check limit are tracked in
[round 1 corrections](m5-round-1-corrections.md). The label `final` identifies the
corrected @22 flow, not a claim that later review found no further inadequacies.
The completion matrix and 566-test result below describe that earlier target. For
the current @24 guidance, use the [refined live evaluation](m5-review-1/refined/results.html)
and [updated verification](m5-review-1/verification.json), including 567 passing tests.
The later [round 3 correction](m5-round-3-corrections.md) covers exact nested
page-answer startup acquisition at dialog @25; the organizing guidance is unchanged.
[Copilot review corrections](m5-round-5-corrections.md) cover retained recommendations,
whole nested answers, the numeric opening-call assertion and subject-derived domain
refusals at contributions @10 / dialog @26, without changing that guidance.
[Round 6 corrections](m5-round-6-corrections.md) record human-directed deduplication
of identical startup acquisition requests across page-situation answers at dialog @27.
[Round 8 corrections](m5-round-8-corrections.md) repair the trial runner's ordinary
reuse check after a caller-supplied fresh local request; product methods are unchanged.

## Result and evidence

The final live flow established a useful prospective guide, supplied a real breaker
state answer, situated that answer in a fresh conversation, and refreshed the survey
after checking every page's answer scope. Both internal account investigations also
executed independently. These are implementing-agent assessments of bounded cases,
not independent review or proof of general organizing quality. The task remains
active pending final integrated review and the human's gate decision.

- [Final before/after maps and qualified answers](m5-integrated/final/results.html),
  [real breaker diagram](m5-integrated/final/breaker-1-1.svg) and
  [diagram text](m5-integrated/final/breaker-1-1.txt).
- [Direct Architectural Survey and Organizing Rationale](m5-integrated/accounts/results.html).
- [Initial nonpassing semantic flow](m5-integrated/initial/results.html), explicitly
  marked as such: its fresh survey incorrectly called an answered page unanswered.

Each directory contains `execution.json` (portable inputs, actual catalog and
instructions, versions, provider turns/tool calls, request accounting, repairs and
attempts), `retained.json` (exact selected results, maps and support),
`presentation-basis.json` (captured navigation labels), and `exposed-fields.json`
(actual emitted fields). Public-application runs additionally retain host work
reports. Repeated map inspections and answer support are deduplicated by artifact
hash; map reconstruction is checked before saving. The direct-account archive
explicitly omits 13 unrelated mechanical productions and 16,319 mechanical
contributions, retaining all three agentic productions including controlled setup,
their content and the selected answer support. These artifacts are review evidence,
not restorable Sessions. Credentials and encrypted reasoning are excluded.

## Current basis, declarations and execution

Cockatiel was freshly checked out from
[its repository](https://github.com/connor4312/cockatiel/tree/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e)
at `80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e`. All 64 tracked-file hashes are in each
execution archive. `npm ci --ignore-scripts` installed the pinned dependencies
before opening any Session. The original `tsconfig.json` was unchanged: the analyzer
population was **229 modules**, including tests and ambient external declarations.
After all runs, every tracked hash still matched and Git reported a clean fixture
checkout. No previous Session handle or historical capture was reused as evidence.
The [basis check](m5-integrated/verification.json) records that verification.

The [representative declarations](../../../scripts/book-organization/representative-repertoire.json)
provide project-wide responsibility/interaction/state questions, focused Entity-set
role/cooperation/state/contrast questions, and exact retained-account explanation.
All three destination bindings were explicitly **stubs**. None was evaluated in
these trials. The breaker origin instead used the implemented human-facing
`state-behavior` Lens, outside the destination repertoire. Its PageNode was
mechanically registered after answering and before page-situation. The situation
need requested suitable tags and broader or contrasting context without prescribing
Cockatiel destinations. The direct rationale trial used a separate controlled
two-question setup, not the autonomous survey map.

All inference used the configured ChatGPT sign-in route: OpenAI `gpt-5.6-sol`, medium
reasoning, `postcode/chatgpt-responses@7`, `openai@7.25.0`, wire protocol `@14`,
streaming, storage disabled, no adapter retries. The initial flow and direct accounts
used contribution dialog **@21**; the corrected full flow used **@22** with contributions
**@9**. The @22 change affects organizing guidance only; the independent account
guidance tested at @21 was unchanged. Each operation opened a fresh agent dialog.
Ordinary repeat calls reused retained outcomes without additional provider requests.

The shared finite ceiling was **120 requests**, estimated before inference to cover
the four-stage flow, direct accounts and repair/rerun headroom (roughly 75 expected
requests plus reserve). It was never reset. **57 requests** were consumed, including
the initial unsuccessful semantic evaluation. Every reservation received a recorded
response; there were no transport-failed or abandoned reservations. Work stopped
after the corrected objectives were met. Organizers used the production safeguards:
480 seconds, 32 exchanges, 128 acquisitions and 2 million canonical exchange
characters per attempt. Direct accounts used 240 seconds, 24 exchanges and 96
acquisitions. No guard stopped these attempts.

| Run / stage | Requests | Input tokens | Output tokens | Cached input tokens |
| --- | ---: | ---: | ---: | ---: |
| Initial survey | 9 | 622,947 | 13,637 | 135,424 |
| Initial real breaker | 2 | 40,988 | 3,773 | 5,632 |
| Initial situation | 6 | 203,957 | 3,484 | 96,128 |
| Initial fresh survey | 5 | 125,490 | 2,812 | 54,016 |
| Direct architectural account | 3 | 101,480 | 2,995 | 8,448 |
| Direct rationale | 5 | 57,951 | 2,829 | 23,680 |
| Corrected survey | 10 | 690,354 | 9,399 | 289,024 |
| Corrected real breaker | 3 | 76,613 | 3,603 | 11,904 |
| Corrected situation | 7 | 217,160 | 4,081 | 83,072 |
| Corrected fresh survey | 7 | 244,652 | 4,415 | 107,392 |

Total provider-reported tokens: **2,432,620**. Cached tokens are included in input,
not additional tokens. No currency charge was supplied by this route. The corrected
flow alone cost 1,250,277 tokens. This is substantial context cost even with selective
source acquisition; the trial establishes feasibility, not economical interactive
use at arbitrary scale. Exact per-turn usage and work choices remain in the archives.

## Failure, correction and fresh verification

The initial survey made one invalid submission (an `evidence` field inside an
Architectural Survey body) and repaired it. Its fresh survey made two unavailable
relationship requests before using the supported discovery route. The initial
situation also received two "Malformed or unsupported tool request" responses at
request 13 before repairing its requests. All are preserved in the execution archive.
Startup also reports the expected inability to acquire a scope as retained content; those notices
are recorded separately from submission defects.

More consequentially, the initial fresh survey described **all seven human-facing
pages as unanswered** after a real breaker answer had been retained. It inspected
the new PageNode's empty book attributes and relationships but did not acquire the
underlying inquiry's result designations. The map and host answer availability were
correct; the coverage prose and associated limitation were not. Mechanical acceptance
and fulfillment did not catch this semantic error. The initial artifacts preserve
the false claim unchanged and are not counted as a passing integrated result.

Shared organizing guidance now explicitly distinguishes PageNode metadata from
answer availability, requires current result-designation checks before availability
claims, and preserves uncertainty where unchecked. The initial situation also
described leaving relationships unchanged as required, although only origin tag
assignment is forbidden. Guidance now explicitly permits justified relationships
involving the origin without encouraging gratuitous edges. The dialog method was
advanced to @22, then the **entire four-stage flow was rerun on a fresh map**.

The corrected flow had no invalid submissions or malformed tool requests. Its only
unavailable responses were the expected survey scope-startup notices. Initial survey
coverage checked the six prospective inquiry results. The later fresh survey checked
all seven human-page result scopes and correctly distinguished the real answer from
six empty current designation scopes. It superseded obsolete coverage with grounded
replacement, preserving the source and rationale limits. It added the real page's
missing description and state tag without duplicating its existing relationship.

## Actual map and usefulness

| Capture in corrected flow | PageNodes | Included tags | Relationships | Page answers |
| --- | ---: | ---: | ---: | ---: |
| Fresh map | 0 | 0 | 0 | 0 |
| Survey complete | 6 | 3 | 5 | 0 |
| Origin registered before situation | 7 | 3 | 5 | 1 |
| Situation complete | 7 | 3 | 6 | 1 |
| Fresh survey complete | 7 | 3 | 6 | 1 |

The local-answer stage by itself does not add its PageNode: the runner explicitly
registers it next. The wider discovery population contains eight nodes, including
the architectural AccountNode; the page map correctly omits that node and does not
contract an AccountNode path into an edge.

| Named prospective page | Actual inquiry and subjects | Usefulness and reservation |
| --- | --- | --- |
| Project responsibilities | `project-guide`, configured project, responsibilities | Entry into policy assembly, shared classification, control loops and strategies. Priority is a present judgment without user-navigation evidence. |
| How policies cooperate | `project-guide`, configured project, interactions | A route to caller-supplied work, nesting, cancellation and order-dependent handoffs. |
| State ownership and lifetime | `project-guide`, configured project, state | Distinguishes per-call retry/timeout data from shared bulkhead/circuit policy-instance state. |
| Circuit-breaker state machine | `entity-context`, CircuitBreakerPolicy, state | Broader sharing/serialization context for the detailed state model; substantial overlap remains. |
| Retry versus circuit breaker | `entity-context`, RetryPolicy and CircuitBreakerPolicy, contrast | A grounded contrast between per-call retries and shared cross-call gating, including different backoff uses. |
| Policy surface and execution classifier | `entity-context`, Policy and common/Executor, cooperation | Focused route to filter configuration, caller work, classified outcomes and events. |

These names and subjects were discovered by the live organizer, not hard-coded in
its guidance. Three tags—Architecture, Interactions, State and lifetime—cross-cut the
guide. Five initial broader-than relationships connect complementary project views
and focused contexts; their grounds are retained as organizing judgments, not source
dependencies. The real seventh page is the narrower **Circuit-breaker transition
model**. Page-situation suggested State and lifetime and Interactions, recommended
the existing circuit-state, project-state and retry-contrast pages, and added one
qualified link from circuit-state context to the detailed answer. It made **no tag
assignment on its requesting page**. The subsequent survey, with its distinct
authority, assigned the state tag.

The final architectural account answers who supplies the policy action: callers
supply the operation; policies invoke it with execution context; wrapping composes
policy instances rather than using a central scheduler. It also explains what calls
share and why breaker instance lifetime matters. Direct readings sampled Policy,
RetryPolicy, TimeoutPolicy, BulkheadPolicy, CircuitBreakerPolicy, FallbackPolicy,
Executor and the breaker/backoff interfaces. The account appropriately separates
those findings from map placement. Its observation that bulkhead admission directly
invokes work despite exposing wrapper events is supported by the sampled source;
intent and user-visible implications remain unresolved.

The retained rationale explains the first three-page guide, three tags and first
two relationships only. This gap arose within the same survey production: request
37 registered the three focused inquiries and the narrower rationale inquiry together,
before the focused PageNode identities were returned. Request 38 then submitted the
focused pages, their three relationships and that rationale together. Thus three of
the survey’s six pages and three of its five relationships were already outside the
rationale when the survey ended; this was not solely a consequence of another run.
The focused pages retain separate qualified grounds, but the ordering prematurely
fixed the rationale’s scope.
Both initial and fresh coverage explicitly disclose the rationale's smaller exact
subject set; a broader rationale would require another inquiry, not silent expansion.
Keeping the existing rationale is appropriate but leaves a real map-wide justification
gap for future work. The page-composition trial should test whether the circuit-state
context earns a separate page once answered, whether the responsibilities entry helps
readers, and how an exact older map preserves a reversed relationship while fresh
composition considers its current direction. No page-composition implementation is
claimed here.

### Missed connections

The final guide is useful but does not establish all of its suggested connections.
"Retry versus circuit breaker" has a retained relationship only from Project
responsibilities. Its shared-versus-per-call state question would also make a
state-oriented connection useful, yet no relationship joins it to State ownership
and lifetime or either circuit-breaker page. That is a navigation gap in this map,
not evidence that those relationships would be invalid or that the existing edge
implicitly supplies them.

Page-situation recommended project-state and retry-contrast destinations but retained
only the circuit-state-to-origin relationship. The project-state context is reachable
through the existing circuit-state hierarchy; there is no additional direct edge.
The retry contrast remains a recommendation without an asserted connection to the
origin. Page composition may use qualified recommendations when choosing context,
but this trial supplies neither that composition nor a promise that it will create
missing relationships. Readers of the map alone do not receive that recommended
contrast as a link from the breaker page.

Bulkhead, timeout and fallback have no focused pages. Broad accounts discuss them;
bulkhead's shared instance state and event-path exception remain without a dedicated
destination or a focused contrast with the breaker. This is bounded selective coverage,
not a demonstrated judgment that those topics would be unhelpful. Caller-supplied
work likewise has no dedicated tag or page description centered on who supplies the
action. The cooperation and Policy/classifier pages provide plausible routes, and the
architectural account answers the question, but that route is less explicit than the
state route. These omissions constrain discoverability and should be assessed in
page-composition trials; no new map assertions are inferred from this evaluation.

## Independent account execution and residual quality

The direct architectural inquiry selected CircuitBreakerPolicy, not the whole
project. It distinguishes policy-owned lifecycle/admission state from injected
failure classification, threshold/history algorithms and recovery delay strategies.
It covers half-open coordination, isolation handles, events and serialization,
with explicit uncertainty about races, concrete strategies and deployment. The
statement that an import cycle is “deliberate-looking” remains conjectural: mechanical
imports establish a cycle, not historical intention. This is a limited wording
reservation, not evidence that the whole account fails its inquiry.

The direct rationale selected two controlled prospective project questions, with a
Shared state tag on only one, no relationships and no page answers. It checked answer
scopes and distinguishes retained setup, unknown historical motives and present
interpretation. It used the breaker account as contextual illustration, explicitly
not as a recorded reason for the setup. Both direct answers fulfilled their contracts;
the exercised prose substantively addresses the respective inquiry.

The initial broad account's apparent fallback typing mismatch is another unresolved
lead, not an established runtime defect: the facade permits promise-returning work,
and an asynchronous implementation can adopt the returned promise. The corrected
survey did not repeat that lead. No trial executed Cockatiel behavior or evaluated a
stub destination. Event ordering, malformed hydration, concrete strategies, races,
deployment and explanations delivered by eventual destination implementations remain
outside this evidence. Prospective availability and plausible navigation are not
validated human reading outcomes.

## Human-output assessment

The first integrated review identified an inadequacy in the original assessment:
the first survey submission (`architecture-and-map`, request 36) combined architecture
and organizing items in one investigram. Its whole-account sampling qualifications
therefore appeared after each tag and relationship, even though those statements do
not explain the organizing judgment. That producer composition remains retained,
not silently repaired. The original assessment overlooked the resulting repetition
and scope ambiguity.

Trial Presentation @2 now shows each exact producing-account qualification once,
with links from its uses and an explicit distinction between whole-account scope
and assertion-specific grounds. Item/declaration qualifications remain local;
captured reconsideration status is not deduplicated across time. This preserves the
mixed producer's actual qualification without presenting architectural sampling as
the reason for a tag. The final HTML shrank from 536,436 to 379,508 bytes. All three
trial renderings were regenerated from the same captured inputs; retained results,
provider instructions and execution records are unchanged, and no inference was
needed for this Presentation correction.

The trial-only Presentation consumes supplied captures; it does not acquire source,
refresh answers or invent an explanation from mechanical evidence. The maps include
all eligible PageNodes with explicit AccountNode/path omissions. Equal alternatives
remain distinct, and current standing is labeled as **at capture**. Navigation labels
come from delivered mechanical records, with their provenance retained; names are
explicitly not evidence of architectural role. The statement of stub bindings is
visible on every affected page. No stub answer appears in these live captures.

Actual field inventories were inspected by category, including page/question names
and parameters, descriptions, assignment and relationship prose, recommendations and
their grounds, account aspects, answer/declaration/displacement grounds, qualification
scope/guarantee/limitations, producing/membership/content reconsideration, and
inconsistency presentation. Traceability IDs and implementation names accompany
independently intelligible architectural prose; no displayed passage substitutes a
source declaration for the explanation. State names, numerical thresholds, callback
handoffs and persistent/per-call state are computational concepts explained in the
accounts. Source-bearing evidence stays in machine artifacts. HTML and controls are
escaped; adversarial tests cover injected markup, controls and hidden source, alongside
qualified alternatives, withdrawal grounds and incomplete content.

The HTML expressly discloses that it cannot explain a structured state-model item.
The separate established diagram Presentation supplies that model's qualified SVG
and text, while HTML retains its accompanying prose. Neither artifact is a replacement
research feedback facility. No source excerpt is intentionally displayed as source.
The generated HTML has a capture index, but **browser visual verification was not
completed**: the available browser rejected the local-file URL by policy. No alternate
surface or serving workaround was attempted. Automated rendering/content checks
passed. The human subsequently accepted this documented visual-check limit in the
[task follow-up](../../tasks/2026-11-29-book-organization.md); actual browser layout
remains unverified, not a claimed pass.

## Automated verification and completion matrix

`npm run check` and the final full `npm test` passed: **566 tests**, zero failures,
skips or cancellations (about 77 seconds). The full run used loopback permission for
authentication fixtures. Later trial-renderer refinements passed their focused tests
and syntax checks. Added coverage verifies invalidation after interim survey acceptance,
two independently qualified page answers as exact input, wide flat orientation
pagination, and human-facing trial output. [Verification details](m5-integrated/verification.json)
record the commands and basis checks.

| Plan completion criterion | Evidence |
| --- | --- |
| 1. Direct survey, separate coverage/attempt reporting, accounts and destinations | `test/book-organizing.test.ts`; corrected public flow and archived work/accepted changes |
| 2. Exact page collections, gate, reuse, fresh/partial/failure outcomes | Organizer tests, including new two-answer and invalidation cases; fresh-dialog breaker flow |
| 3. Accounts designated by organizer and independently executed | M3 account/continuation tests, both direct M5 accounts, survey-retained accounts and assessments above |
| 4. Qualified book revision, empty-scope additions and scoped reconsideration | `test/book-foundation.test.ts`, contribution status tests and accepted M1–M3 review corrections |
| 5. Exact immutable map and non-mutating access without invented AccountNode paths | Foundation/application tests; nine archived map captures per public flow |
| 6. Audience/domain boundary through every acquisition route | Foundation, contribution acquisition/answer/status and dialog regressions; M1–M3 dispositions |
| 7. Fresh Cockatiel exercise, real breaker, costs and usefulness | Initial failure plus corrected @22 flow, full declarations, readable maps and present assessment |

M1–M2, M3 and M4 review gates were explicitly accepted by the human; their
[foundation](../../reviews/book-organization/2026-11-29-m1-m2-foundation-disposition.md),
[account](../../reviews/book-organization/2026-11-29-m3-accounts-disposition.md) and
[organizing](../../reviews/book-organization/2026-11-29-m4-organizing-disposition.md)
dispositions preserve the rounds and corrections. M5 supplies the integrated exercise,
descriptive architecture/capability/status updates and
[repeatable trial invocation](../../../docs/book-organization-validation.md).
Final independent review remains pending; earlier accepted checkpoints do not prove
this integrated target correct. No persistence, default substantive repertoire,
automatic reconsideration executor or page composition is included.
