Record type: findings
Received: 2026-11-29
Reviewer: Codex, independent repository review
Handoff: [M5 integrated assignment](2026-11-29-m5-integrated-handoff.md)
Round: 4
Reviewed target: `da65c6121bedf6ab48c89d89049dfa6d4f6612cd`
Baseline: `c98f2edd9527155c41832a9390fb29b72b97b5bc`
Prior findings: [Round 3](2026-11-29-m5-integrated-round-3-findings.md)
Prior reviewed target: `1dd896f120d9d7527c969fa464ee38377bcfc7dc`
Changes presented: `da65c61`, qualified nested page-answer startup delivery; accompanying regressions, method version and documentation.

## Returned findings

### Result

No remaining actionable findings. The nested-selection defect is corrected. The
full M1–M5 implementation follows the engineering guidelines relevant to this
scope well; this review identified no material departure requiring additional
human direction. This is a guideline-by-guideline assessment, including the
practical consequences and authorization of the notable tradeoffs below, rather
than an inference from passing tests or earlier review conclusions.

I recommend that the human may consider the integrated review gate satisfied,
subject to the already accepted visual-verification limit and the other stated
evaluation limits. This recommendation does not accept the gate on the human's
behalf, close the task, or authorize merging.

### Method and independence

The implementation scope is the entire baseline-to-target change, not just the
latest correction. I reviewed the correction and revisited the implementation
against every category of [engineering guidance](../../../dev/engineering-guidelines.md):
application/catalog/request boundaries, contribution acceptance and acquisition,
book identities and projections, discovery and status, continuing production and
Session ownership, account/organizer contracts, validation clients and rendering,
and their tests. The approved plan, relevant accepted decisions and recorded
human directions provide the governing basis.

Prior findings are linked for review lineage, not used as evidence of correctness
or of a defect. Conclusions rest on source paths, behavioral checks and actual
retained outputs. The independently inspected live artifacts from the preceding
review are unchanged at this target: the target delta contains no live-archive
changes. Their direct inspection remains applicable; this round does not claim
another live evaluation or repeat the earlier artifact audit as a new run. The
implementer's correction report was checked against the implementation and fresh
verification, not accepted as proof.

### Correction verification

[Startup acquisition](../../../src/lib/contributions/dialog.ts) now uses
[selectedAnswerUses](../../../src/lib/contributions/book-organizing.ts) to obtain
the outer and intermediate association uses on paths to the selected item. It
acquires the item through each actual direct membership. The caller's outer
designation remains identity-bearing. This reconciles transitive selection
validation with the deliberately direct `member` acquisition contract without
weakening that contract.

The application regressions verify standing and displaced outer designations,
two paths sharing an inner use, distinct qualifications and grounds, actual
initial agent input, returned request identity, and recorded deliveries. They
also distinguish the selected body from an unselected sibling and an unrelated
branch. These assertions exercise the original failure at the public Session
boundary; they do not merely assert the helper's chosen traversal.

An additional independent probe used the real ledger and production acquisition
objects with three separate contribution owners. The outer use selected the same
item both directly and through an inner use that had subsequently been withdrawn.
Both qualified routes were delivered, the displaced inner grounds remained
available, and unrelated content was absent. This covers distinct direct routes
and cross-owner provenance beyond the new application regressions.

### Engineering-guideline assessment

| Guideline area | Assessment and concrete basis |
| --- | --- |
| Repository organization and concrete extension points | Conforms. Product additions remain logical modules under `src/lib/application` and `src/lib/contributions`; trial clients have a dedicated populated scripts directory. Repertoire injection has concrete tests and live clients. No package split or speculative framework was introduced. |
| Coherent responsibilities and simplest sufficient boundaries | Conforms. `book-content`, `book-accounts` and `book-organizing` own their content/operation contracts; `discovery` owns captured populations; `application/book` owns human-client captures; `book-result` separates host-observed changes from recommendations. The ledger grows substantially, but its added validation and atomic commit logic belong to its existing acceptance authority. Size alone does not establish a responsibility violation, and splitting that authority without preserving atomic validation would be harmful. |
| Explicit domain concepts and meaningful distinctions | Conforms. PageNode, AccountNode, tag and relationship identities, audience/domain, registration events, exact versus current uses, per-submission knowledge, and attempt termination have explicit representations. Recommendations, accepted changes, coverage and answer availability remain distinct. This prevents registration from masquerading as an answer and interim acceptance from erasing a later failure. |
| Intended public boundaries | Conforms. `ApplicationSession.book` exposes operations and immutable captures through Session checks; it does not return a ledger or record-store handle. Account execution remains internal, as planned. The direct-account validation client intentionally exercises that internal boundary; it does not create an accidental public account API. Public types describe values consumers actually receive or supply. |
| Pure transformations and external I/O | Conforms. Selection/normalization, projection construction and HTML rendering are separated from provider, filesystem and project-opening work. The renderer consumes supplied captures and performs no discovery or source acquisition. The nested-selection helper reads retained membership and delegates actual exposure recording to existing acquisition operations. |
| External validation and failure translation | Conforms. Captured declarations are validated before Session use; application requests and external tool data undergo shape and semantic validation; atomic acceptance checks authority, domain, targets and references before committing. Validation is not entrusted to TypeScript alone. Invalid input, unavailable acquisition, unmet prerequisite, unfulfilled answer, failed attempt and invalidated Session remain distinguishable. Shared inquiry/selection validation is used across entry paths. Internal casts principally rely on previously accepted content contracts. |
| Reuse, shared rules, libraries and dependency lifecycle | Conforms. The change extends existing contribution acceptance, answer support, qualification, exposure, immutable capture, identity and execution machinery. The correction reuses membership enumeration and acquisition instead of creating another delivery mechanism. Its small domain-specific reachability pass does not justify introducing a general graph dependency. No new package dependency or repository-wide tool was introduced. Archived artifacts and validation clients have documented purposes, exclusions and lifecycle; archives explicitly cannot restore Sessions. |
| Authoritative state, indices and intentional snapshots | Conforms. The retained ledger is authoritative; lookup indices are populated through acceptance/registration. Current standing is derived from accepted displacements. Status memoization observes ledger position and is invalidated when active exposure changes without a position change. Submission delivery cutoffs preserve earlier knowledge. Discovery continuations and exact maps intentionally retain historical captures instead of being updated to current state. Tests distinguish those captures from current lookup after changes. |
| Ownership and cleanup | Conforms for the product paths reviewed. Book calls use the existing serialized Session operation and validity checks. Session disposal releases state and immutable ownership; dialog finalization removes its timer/listener, aborts and closes its participant, and retains final diagnostics. New continuing submissions preserve accepted inputs while undelivered acquisitions can roll back. Failure, interruption, invalidation and late-reply cases are exercised with real Session/ledger objects. This is not an exhaustive failure-injection audit of every development-runner filesystem cleanup. |
| Processing cost | Reasonable for the demonstrated scope, with limits below. Existing indices serve exact object/result association lookup; captures are shared where owned and immutable, continuations retain a population, and repeated ordinary execution reuses results. The new selection walk enumerates membership and propagates ancestry instead of enumerating every path, so shared branches do not multiply work exponentially. Some discovery/status paths still scan retained collections, and object inspection repeatedly searches its support-use array. These are scaling considerations; the small evaluated maps do not establish a material cost defect or justify claiming broad scalability. |
| Behavioral tests, representative data and controlled substitutes | Conforms. Tests use real ledger, evaluator and Session objects and existing project fixtures. Controlled agents make failure timing, invalid output, intermediate submissions and cancellation reproducible without live expense. Assertions cover public outputs and exposure, alternatives, authority, atomic rejection, continuation stability, knowledge boundaries and invalidation. Live Cockatiel and independent-account trials supplement these mechanism tests with actual investigative output. |
| Nondeterminism and deterministic outputs | Conforms within the promised identities. Unordered subject/answer collections are normalized; discovery continuation is tied to one captured population; immutable projections preserve historical status. Independent relationship identities are intentionally distinct rather than merged by equal endpoints. Tests compare semantic behavior and preserve meaningful alternatives; the suite also exercises fresh-process and acceptance-order stability. Live model variation remains a disclosed evaluation limitation. |
| Untrusted output | Conforms on the changed presentation paths examined. The HTML renderer visibly escapes controls and escapes markup without rewriting retained content; its field inventory supports semantic review beyond escaping. Runner summaries serialize structured values. Presentation tests cover executable markup/control characters, qualifications and unsupported-content disclosure. No new raw repository-text terminal presentation was identified. |
| Defect investigation, anomalies and recurring boundary violations | Conforms. The selection correction addresses the mismatch between transitive validation and direct acquisition rather than weakening either validation or tests. Boundary enforcement remains in common host mechanisms, not repeated prompt-only exceptions. The correction record explicitly distinguishes the unresolved earlier input-hash test discrepancy from a demonstrated diagnosis; the clean rerun is not represented as a root-cause fix. No material newly disconnected responsibility or unsupported retained dead path was identified. |

### Tradeoffs, practical consequences and human direction

**Processing cost and retained history.** The latest unchanged @24 live flow used
31 provider requests and 1,882,207 reported tokens. This is substantial cost for a
small map, despite selective acquisition and bounded execution. Scanning
registrations/scopes and retaining immutable populations/maps also means host
time and memory grow with Session history; pagination bounds delivery, not all
population construction. The [qualified-access decision](../../../docs/decisions/book-map-and-qualified-access.md)
explicitly permits computing matches on request, while the engineering guideline
still applies to avoidable repetition. At the demonstrated scale, I found no
concrete material departure. Neither that permission nor the live trial supports
economical interactive use or arbitrary growth. The plan requires measured,
bounded investigation and cost reporting, which are present. Large-book host
profiling and repeated live statistical evaluation remain unperformed; there is
no human authorization recorded here to waive a future demonstrated cost defect.

**Rationale coverage.** Some later objects rely on existing rationale and local
qualified grounds rather than a new comprehensive account. The practical
consequence is that a reader may need to follow more than one account/use, and
not every object has a dedicated rationale inquiry. This is supported by explicit
[human direction](../../tasks/2026-11-29-book-organization.md): retain rationale for
significant organizing decisions, preserve exact subject-set identity and useful
earlier accounts, and avoid unnecessary rationale production. It is an intended
product choice, not a departure from the engineering guidance on explicit state
or coherent responsibility. It would not excuse leaving a significant decision
unexplained; no such new omission was identified in the reviewed retained output.

**Authority and repertoire.** Reserving survey-result changes to survey
productions and allowing reuse of existing pages outside the repertoire have
practical consequences for which requests may open/close the gate and which
destinations are available. Both have explicit human direction and an
[accepted decision](../../../docs/decisions/book-organizing-authority.md), and are
enforced at host acceptance. They are not convenience exceptions to validation.

**Verification limits.** Browser layout inspection remains unperformed. The
human explicitly accepted that documented limit; it leaves actual visual layout
and usability unverified, even though field, escaping, reference and semantic
checks exist. This is a supported verification limitation, not evidence that the
layout passed. No new live run was performed at dialog @25: this correction
changes deterministic host delivery, while guidance/tool schemas and the archived
claims remain unchanged. Public regressions and the independent probe are
proportionate evidence for that correction. The @24 archives must continue to be
identified as @24 rather than presented as a live @25 result.

### Fresh verification and residual limits

- `npm run check`: passed.
- `npm test`: **569 passed**, zero failures, skips or cancellations; 80.437 seconds.
  Used `/usr/local/bin/node` v26.11.0 matching the native dependency ABI, with
  sandbox escalation for the authentication tests' loopback server. No tracked
  file was edited during this run.
- Independent cross-owner, direct-plus-transitive, displaced-inner acquisition
  probe: passed using real ledger/production objects.
- Baseline-to-target `git diff --check`: passed. Syntax checks for both new live
  runners, the archive client and the updated dialog trial runner: passed.

The live examples establish bounded usefulness, not general semantic reliability
or performance at scale. Prospective destination stubs do not supply substantive
explanations. Page composition, persistence, automatic reconsideration execution
and AccountNode path bridging remain outside this task. No new provider request,
browser inspection, product edit or task-status change was made for this review.
