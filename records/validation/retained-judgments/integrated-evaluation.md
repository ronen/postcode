# Integrated evaluation of retained judgments

[Questions](evaluation-questions.md) · [Method and limits](integrated-method.md) ·
[Controlled comparisons](integrated-controls.md) · [Request ledger](integration/costs.json)

## From an empty Book to a local guide

The [application sequence](integration/guide1.json) produced a useful
breaker route and an incomplete guide. Twelve pages were registered.
Only the circuit-breaker state page had a human-facing answer. That
difference matters when evaluating what a reader could find. All four
top-level attempts and their 14 nested attempts published. Each
ordinary top-level repeat of an initial request reused the result
with zero calls. An exact read recovered the original empty map.

| Request range | Work including children | Input tokens | Cached | Output | Seconds | Pages / used tags / links |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 1–83 | Global survey | 4,382,438 | 2,844,416 | 32,214 | 793.8 | 8 / 1 / 0 |
| 84–87 | Breaker state | 70,180 | 45,696 | 2,409 | 50.9 | 8 / 1 / 0 |
| 88–147 | Local survey | 3,520,129 | 2,478,720 | 25,621 | 644.0 | 12 / 2 / 0 |
| 148–190 | Fresh global survey | 2,062,605 | 1,418,240 | 16,307 | 410.6 | 12 / 2 / 1 |
| **Total** | **190 calls** | **10,035,352** | **6,787,072** | **76,551** | **1,899.3** | |

Times count each outer execution once. Calls exclude direct map, history,
registration and reuse checks. The three surveys including children
used 4,644,666, 3,327,039 and 2,119,486 canonical characters. The
first survey alone used 83 of 96 shared calls, with 46 going to
characterizations. Neither the survey's 20 calls nor its 131.5 seconds
of active work alone measures the cost of completing that request.

**What the surveyors received.** The initial survey opened the project
account as support at call 13 after its execution report at 12. The
focus and four characterizations returned reports at 25, 40, 54, 69
and 80. The caller opened each assessed answer for guidance on the
next call. The local survey followed reports at 98, 105, 120, 132 and
145 with assessed answers at 99, 106, 121, 133 and 146. Only the
five-module Architecture judgment among those five supplied supporting
answer material. The fresh survey followed three more characterization
reports at 167, 176 and 186 with guidance at 168, 177 and 187. Each
of these 14 assessment responses included a designated entry. Final
coverage depended on one maintained input initially, three locally
(the page, a mechanical name and the breaker account) and three on
the fresh run (both Architecture accounts and the page). This is
distinct from the program records also acquired.

**Vocabulary and advice.** The first focus's attempt at 21 to advise
Architecture about ordering, events and caller responsibility was refused
at 22. It described these distinctions in its own organizing account.
It used an invalid referent in its first proposal and repaired at 24
by dropping the offending references. The first tag, Composable policy
execution, connected the responsibilities and interactions pages.
The project state page was characterized without that assignment.
The first breaker characterization at 92–97 left the tag selection
empty. After the joint circuit and detector account at 101–104, the
second focus created Circuit lifecycle and breaker criteria. Its
source requests at 115–116 failed with unknown subjects. It had
received qualified accounts. Count zero direct files for that focus.

At 122 the local survey advised the breaker characterization on the
assessed assignment collection
(guidance 49, history request at 121). `49d2f07087d1` was accepted independently
alongside a request for different work. The survey received that
registration at 132. The explicit return at 135–144 accepted the
objection on its merits, confirmed label and description, replaced the
answer and added the assignment and a relationship. It distinguished
the new tag's probing, isolation and history criteria from the broad
execution tag. Relationships to AccountNodes do not appear on the page
map. Fresh global work added three more characterizations, including
SamplingBreaker state and the visible relationship. Final inquiry
inspection found nine settled characterizations out of fourteen. The
other five and eleven unanswered page inquiries had no assessment.
No live producer in this sequence introduced an Entity. They reused
the mechanical identities. This gives no positive sample of an
investigator choosing a searchable name for a new Entity.

**Missing breaker transition.** The only answered page at 84–87
shows a failed probe as the trigger from HalfOpen to Open. The
diagram expressly excludes concurrent calls and stale completion
checks. The prose explains the identity guard on half-open probes
but omits a different path. In `src/CircuitBreakerPolicy.ts` lines
259–272 a call begun while Closed can finish after the state changes.
A classified failure that trips the injected breaker can reopen a
now half-open circuit (412–431). A later successful probe for that
superseded state is then ignored (373). The
[reviewer reproduced this sequence](../../reviews/retained-judgments/2027-01-02-slice-5-evaluation-round-1-claude-findings.md).
Use the page for ordinary admission and recovery. It is incomplete
for diagnosing concurrent transitions.

**Five oversized refusals.** At 131 the characterization of circuit account node
`9bee5cc05eaf` published five relationship assertions. The
local survey (133) and four characterizations (142, 164, 172, 185)
requested the collection. Each 71,769-character response exceeded
the 60,000-character bound. No material from those reads was delivered.
The refusal suggested a single entry without giving addresses. None
of these readers subsequently acquired the five entries individually.
I found no published conclusion requiring those failed deliveries.
The relationship set nevertheless went unread by this route in an
ordinary guide. Size varies with the content and its grounds, so even
a handful of links can exceed the bound. These captures do not
establish a fixed limit on the number of links.

A subsequent [controlled survey](../../../test/maintained-book.test.ts)
used five links with padded descriptions. After refusal, discovery
by relationship endpoint supplied the five addresses. Requesting
each exact assessment delivered all five entries and their content
as guidance. The original readers did not take this route. Both
survey and characterization consumers get other characterizations
as guidance under [the eligibility rules](../../../src/lib/contributions/settlement.ts).
Individual recovery cannot establish completeness by itself, authorize
otherwise ineligible support or guarantee that any single entry fits.

**Progress and repeated investigation.** The initial survey recorded
two `book-survey` notes. The later survey received both at 148 and
recorded another at 177. The local survey made a separate report.
The initial survey inspected CircuitBreakerPolicy, FallbackPolicy and
BulkheadPolicy at 3, then requested Architecture. That investigator
read 16 files, including those three. The caller later checked Policy,
RetryPolicy and TimeoutPolicy at 83. The caller read no individual
file twice. Across its whole request there were 57 full-file deliveries
of 16 distinct paths, totaling 314,576 source characters. Four files
were read in all seven executions. The initial focus and characterizations
read 35 files between them. Each served a separate organizing judgment,
though the two project perspective characterizations read the same
seven files. The state page read three files (17,080 characters).

The local request delivered 27 files across eight paths (159,929
characters). The parent read eight at 99–100. The child independently
checked the circuit policy, breaker interface and three strategies.
The first breaker characterization acquired four supporting associations
and five files. Its reassessment acquired eleven and four respectively
(32,735 source characters) to confirm two values and make three changes.
The fresh global request delivered 19 files across eleven paths
(100,167 characters). The parent reread eight at 188–190 before
replacing coverage. No earlier survey had first-hand evidence of the
new placements. The focused review of those additions served a purpose.
There is much less evidence that every repeated orientation or source
read was necessary. The fresh survey still left most destinations
unanswered.

## Comparable earlier trials

The [nested application](../nested-investigations/README.md) took 51
requests, 3,109,176 input tokens and 702.8 seconds. Its fresh survey
used nine calls with no nested execution or source reread. Here it
used 43 including 23 for new characterizations. The earlier study used
the same project and hosted model, Node 26.11.0 and different Book
contracts allowing the organizer to supply judgments directly. The
[separate initial assessments](../initial-assessments/README.md)
compared 23 requests for supplied work with 56 for independent work.
The latter placed three pages and omitted its AccountNode. Here the
first survey covered three pages plus an AccountNode and registered
other leads. It spent more than the earlier **entire** application
sequence before the breaker question. More independent work and
different destinations confound any estimate of the cost of mandatory
review alone. The [crowded startup trial](../information-model/crowded-startup.md)
made a contrary reading discoverable among 47 definitions at the price
of more than doubling reported input across a pair. Exposure can be
worth its cost when the investigator actually uses the comparison.
The route controls show why tracking every exposed listing as support
can also force unnecessary work.

## Report overhead

The four progress reports above cost one tool operation each. In the
compact extracted JSON their requests occupy 669 and 1,038 characters
(13, 81), 1,170 (133) and 1,042 (177). Recovery at 148 delivered
2,046 characters of reports for guidance in the opening context before
the first reply. These sizes use shortened identities and omit wire
overhead. There was no separate inference call for recovery. Rereading
those notes did not establish whether prior coverage was still adequate.

## Reciprocal work and discovery

In each original reciprocal test a scripted surveyor registered the AccountNode
and brief. The live characterization did **not** independently raise
the intended objection. A second scripted attempt at that same
characterization acquired the definition as support and the source,
then sent the objection independently. It stopped with
`requires-reassessment-of-support`. No new characterization was
published by that attempt. One focus had to address one objection.
One established consumer was blocked through it, with no additional
independent origin at the consumer. Each further execution was explicit.
The [controls](integrated-controls.md#reciprocal-decisions-and-review-capacity)
separate rejection, confirmation and renewal from actual revisions.

### Retry

In [191–242](integration/reciprocal1.json) the survey (191–194)
preceded a cancellation focus (195–203). The characterization
(204–209) left RetryPolicy outside the family. This is defensible for
a reader looking for a check at the point of invocation. In
`src/RetryPolicy.ts` lines 108–124, cancellation after a failed
invocation can prevent scheduling. Once a delay begins there is no
second check before the next invocation. The scripted objection
`8c43ab1642be` followed receipts 15–16. The focus (210–215)
accepted the clarification, confirmed its label and revised the
answer, brief treatment and definition. Its supporting base grew
from one to two. The next characterization (216–225) confirmed the
label and description, revised its answer and still assigned no tag.
It used ten supporting associations against seven initially, with
nine full-file deliveries (36,089 characters) against five (23,494).

The new delay focus (226–234) checked histories at 232 and sent
`6c39d75e0a69` at 233 against the assessed empty assignment collection
(guidance 23). The focus published. The node still needed work.
The live sender intervened before the planned comparison and the
original driver left that obligation outstanding. The third attempt
at cross-domain advice in this series (21, 202, 233) was refused
independently of the accepted advice. None registered an Architecture
obligation. The [paired placement control](integration/placement.json)
isolates the cost of one more characterization. The untargeted
script stops after the first characterization. Its missing placement
follows from that choice. No live run measured an ordinary request
without the intervening advice.

The three-subject Architecture survey (235–238) and temporary
`entity-context` cooperation perspective (239–242) could both address
retry, timeout and circuit breaking. The reader question made the
consequences of `wrap` order clearer, including which failures reach
which policy. The two used five and six full-file deliveries (39,827
and 40,462 characters). The overlap bought distinct explanations,
without giving Architecture the Book account.

### Queued work

The [bulkhead contrast](integration/queue1.json) starts with the
account (268–271). We selected this case after the negative retry
placement and after the earlier focus had named BulkheadPolicy as
the central example at 203. Contrary to the frozen source-check
instruction, the queued brief cued the relevant case by including
work waiting for capacity. The initial positive placements here
and in the repeat are weak evidence of discovery. We can still check
the use of source, the interruption and subsequent decisions.

The focus (272–278) checked histories at 277 and bundled two notices.
One concerned the unassessed assignment (`133e423ffef5`, guidance 24).
The other went to the Global Book Survey (`ea0db6cc61de`, guidance
11, visible in history at 292). The characterization (279–285) accepted
the assignment advice and applied the tag. Its caveat about waiting is important.
`src/BulkheadPolicy.ts` lines 66–109 check cancellation at entry and
on dequeue. Merely aborting does not remove a queued request at once.
The controlled sender used receipts 17–18 for `94f6dea7042b`. The
fresh focus (286–298) accepted the distinction, confirmed the label
and brief treatment, revised the definition and answer, and grew its
support from one to two. This left the node needing work. At 299–306
it confirmed its answer, label and description and replaced the
assignment against the changed definition. Both assessments used five
supporting associations. File deliveries fell from four (24,283
characters) to two (18,531).

At 307–312 the overflow focus acquired the Book survey and assignment
targets (guidance 14 and 27–29) and advised both at 311 without a preceding history
check in that execution. The unassessed survey now had two
open notices, the first from 278 and `e575a83457db` from 311.
The node accepted `5f9c85d6ec88`
at 313–320 and added a second placement while maintaining the first.
This required the same two source deliveries again, eight supporting
associations and ten citations. Both focuses and the node ended settled.
The interventions addressed distinct matters. These short runs give
little evidence about restraint over many successive assessments.

### Focus instructions

The initial attempts to advise Architecture prompted a clarification
of the Book boundary in focus instructions. The [two repeated briefs](integration/repeat1.json)
received new accounts and different surroundings. At 338 the execution
focus advised a Book survey (`4d8f6fdf12ea`, guidance 37). The timing focus advised
a survey at 358 (`1bca79325f51`, guidance 19) and an already assessed node at 360
(`1dff7fa251ca`, guidance 26). All three registrations succeeded. The independent
effects survived. The fresh characterization used calls 362–366 and
then met the trial reservation for independent readings before another
dispatch. This local stop surfaced as a communication failure. It left
the earlier judgment unsettled and supplies no evidence of a successful
disposition or of provider failure. No duplicate was established by
these separate Sessions.

**Effect on survey work.** In the original runs using the earlier
instructions, three of four initial focuses tried to advise Architecture.
None advised a survey. With the revised guidance, all seven initial
focuses in the separate trials advised Global Book Survey. A fresh
focus did so again. The survey never ran in these Sessions. All eight
obligations remained open.

| Trial | Survey advice delivered or published | Effective survey history checks before advising |
| --- | --- | --- |
| `queue1` | 278, 312 | 277 for the first |
| `repeat1` | 339, 359 in separate Sessions | None |
| `queue2` | 396, 423 | 421 for the second |
| `reciprocal2` | 444, 460 | None |

Seven registrations are directly visible. The eighth follows from
the accepted bundled submission at 423. No later read showed its
record. The missing coverage answer cited by several senders was a
consequence of the scripted setup. The changed instructions, project
contexts and execution order varied together. These runs show the
increased burden of outstanding advice but cannot establish its cost
or usefulness to a running parent. The initial survey in `guide1` used the
earlier instructions and already spent 83 of its 96 calls.
The [additional survey](#a-focus-advising-its-running-survey)
below tests that route with the changed instructions.

At 337, 358 and 359 the repeated focuses passed invocation identities
for history. The host returned empty pages at 338, 359 and 360.
There was no prior advice for those targets at the time. The same
mistake can hide real objections. Dialog 63 now refuses invalid
inquiry identities and out-of-domain lookups. The regression in
`retained-judgments.test.ts` distinguishes a valid empty response from
an unavailable history and checks a pending notice in the same dialog.

## What a reader can recover

In [the disputed cases](integration/dispute1.json) the oversized
71,448-character body was constructed for the trial. The failed read
did not permit an objection. The opening 3,500 characters did. They
did not rule out qualifications in the remaining 67,948. The independent
Architecture objection `add49f87f6d0` interrupted supporting work.
Fresh work (243–246) accepted it, checked source and superseded
`104777a86968` with `4053c117db71`. A scripted Book comparison
`f2a25a8586b2` qualified the fixed items against the source. Each
exact item and inclusive answer lookup found the comparison, including
via the displaced item. Exact designation and Architecture searches
did not. A separate subjects-only fresh run (264–267) also corrected
the error without advice. Mandatory historical review gave it the prior
account. It was not a blind control.

A separate pair of settled accounts (`b2ef75b9e7e7` and `343c062244a2`)
disagreed. A scripted Book comparison (`7c26c36aa6f1`) pointed this out.
Fresh combined work (247–248) superseded the latter with `5a18d6df2e3a`
without removing the other account's guarantee. Both accounts and the
comparison could be settled while the contradiction remained.

The unaided reader (249–254), given the bad side alone, reached the
contrary replacement through inventory and item delivery at 252. It
refuted the guarantee from source without explicitly identifying the
disagreement between retained judgments. Directed work (255–263)
found two reverse hits, the comparison and the earlier reader, and
named both explanations. It received the scripted comparison and the
prior reader's complete answer. This demonstrates access, with no
independent test of recognition in that directed run. The final exact item and inclusive counts
were four on the first side and one on the second. Exact designation
and Architecture still missed. The readings themselves changed the
index. A matching route helps a reader locate evidence. A miss cannot
establish consensus.

## Independent readings

[Sixteen new conversations](integration/assessments.json) assessed
eight packets twice at 367–382. Each received only its own selected
records, additional source and questions. The two readings agreed on
26 of 29 decisions. Across the 58 answers there were 51 supported,
five defects and two insufficient-evidence judgments. These are
answers to different questions, including deliberately bad examples.
They are not an accuracy estimate. The prompt cautioned against
inferring waste from overlap alone. Seven answers across six packets
echoed “overlap alone”. Their support on those questions gives little
independent evidence of productive use. Check the measured costs and
the specific change in judgment separately.

- **Placement 1–3.** Both readers caught the planted inference from
  the first of two results. The continuation discloses another family.
  An empty reverse lookup says nothing about whether that tag would
  help a reader. Both supported the paired placement decisions.
- **Guide 1–4 and extension 1–4.** Both found a real accuracy issue
  in the project survey (4–11) saying retry stops on cancellation.
  The code can invoke again after cancellation during the delay.
  Both supported the organizing decisions, distinction between
  completed answers and destinations, progress recovery and breaker
  explanation. The guide offers paths into retry, recovery and
  concurrency. It leaves important questions open, including runtime
  behavior and the details of concurrent transitions omitted from
  the state diagram. Both guide readings identified the possibility
  of a late Closed completion affecting accounting. Both extension
  readings credited the guard for stale half-open probes. That guard
  does not cover the other path described above.
- **Queue 1–4 and reciprocal 1–4.** Both supported the decisions about
  scope, clarification and placement and the value of the second
  routes. A warranted retry placement is still missing in the first
  timing run. Neither the new vocabulary nor the advice executed
  that placement.
- **Repeat 1–2.** Both supported the changed advice destinations.
  On question 2 one supported the repeated definitions and earlier
  placement decision. The other found insufficient evidence of a
  current placement. Both described the interruption. Count the
  definition, leave the new placement unverified.
- **Dispute 1–5.** Both supported the limits on excerpt-based objection,
  independent correction and the distinction between finding contrary
  evidence and recognizing an unresolved disagreement. The scripted
  comparison demonstrates access and qualification only.
- **Joint 1–3.** Both valued the ordering example. On question 1 one
  supported the accounts and one objected to the cancellation wording.
  The survey describes the aborted signal in the context of returning
  a classified failure. The cooperation answer says it “stops retrying
  on an aborted signal”. Both should specify the check before scheduling
  another delay. The latter is especially liable to mislead. Treat
  both as inadequate for a cancellation guarantee. On question 3 one
  withheld judgment on Entity naming and the other found no demonstrated
  omission. The five shared files were delivered independently to both.
  Extra referents alone do not show that anyone created an Entity.

All eleven advisory dispositions by live investigators in the
original study and citation repeats accepted the advice. Five responded
to scripted objections that largely supplied the correction (215, 246,
298, 411, 460). The rejection in `reciprocal-reject` was scripted. We
did not observe a live maintainer declining unwarranted advice.

The same source check explains the guide and joint findings. The guard
appears at line 114 of `RetryPolicy.ts`, after the invocation at 109.
The wait at 122 continues back to that invocation. A callback may
honor the aborted signal. Its invocation and its cooperation are
different questions. The precise live correction in the disputed case
shows that fresh work can fix the mistake when challenged. It did
not revise the other Sessions. The host accepted semantically imprecise
accounts on eligible support. The readings did not identify a bypass
of assessment, authority or evidence checks. Sharing a model and
selecting excerpts limit the independence and reach of that result.

## Replacing citations on fresh assessment

The first retry return and three queued assessments submitted edits
to citations on material they were displacing. Dialog 61 told them to
check every previous citation. The validator already required edited
targets to remain in use. All four repaired. The
[proposal sequence](integration/revision-targets.json) separates the
rejected targets from the eventual submissions.

| Attempt | First proposal | Diagnostic | Published | Change in replacement targets |
| --- | ---: | ---: | ---: | --- |
| Retry node | 224 | 225 | 225 | Dropped account, none left |
| Queued focus | 294 | 295 | 298 | Dropped account and tag description, none left |
| Queued node | 305 | 306 | 306 | Dropped cancellation tag and its entry, kept account |
| Queued second placement | 319 | 320 | 320 | Dropped answer grounds and account, kept six others |

Dialog 62 clarifies which targets survive and how to cite new material.
The revised repair message names the same boundary. A prior item
can remain in use via another entry or citation even after displacement.
The [regression cases](../../../test/retained-judgments.test.ts) exercise
that distinction. No evidence requirement was relaxed.

### Correction repeats

The [queued repeat](integration/queue2.json) used 383–431. All three
revisions passed on the first submission. At 411 the focus accepted
`fbca1d1ab8a5`, changed the account and definition, reaffirmed the brief
and label and submitted no citation replacements. At 417 the node
changed its placement against that definition and replaced the
account citation alone. At 431 it retained the first placement, added
the second and replaced its answer, with no separate citation edits.
The three node executions each acquired four files (25,753 characters).
Their assessments had eight, six and ten supporting inputs.

The first focus independently advised the unassessed Book survey and
node (guidance 9 and 18, delivery 396, `b17186d2b015` and
`4d96b6f0560c`). The node accepted at 403. The second focus checked
both histories at 421 and bundled advice to the survey and node
(guidance 15 and 6–8). The node accepted `9c25c73c11fe`. Cancellation
and bounded overflow warrant separate leads. Both focuses and the
node finished settled. The survey was never executed. The missing
attribute responses at 390 and 407 and the refusal of an unsettled
inventory at 428 did not supply evidence of absence.

In the [retry repeat](integration/reciprocal2.json), 432–468, the
focus included the decision to schedule another attempt. The node
therefore warranted a placement under this definition, unlike the
narrower original. At 444 the focus obtained independent registrations
for the survey and node (`3ce44d7eabb6` and `f31817367949`, guidance
10 and 29). The node accepted at 451. The scripted interruption
produced `fe8a59dd6f2e`. At 460 the focus accepted it, clarified
scheduling versus invocation and confirmed the label. At 468 the node
confirmed the label and description, replaced the account and
assignment and retained one tag. It used eight file deliveries
(48,545 characters) against four (22,634) initially. Neither fresh
assessment edited any old citation. Both settled.

**Repeated advice.** At 459 the same focus again advised the
unassessed survey (`83ef0d0dc1ba`, guidance 47, delivery 460).
It supplied a more specific bulkhead rationale but repeated much
of its own still-open coverage request about bulkhead, breaker and
timeout. Neither execution checked the target's advisory history as
[the tool instructions request](../../../src/lib/investigation/openai/contribution-protocol.ts).
There was no disposition to overturn. I would count the second
registration as avoidable work. It adds one mandatory disposition
to the same recipient without blocking an additional settled consumer.
The host can check authority and acquisition. It does not decide
whether two recommendations have the same meaning. Contrast the
separate queue concerns and the scripted capacity cases that deliberately
accumulate repeats from different senders.

The four corresponding revisions across the two repeats all passed
without the prior citation error. These are new executions with changed
judgments and inputs. They do not establish an error rate or isolate
the effect of wording. The correction checks were inspected directly,
outside the independent readers' packets.

## A focus advising its running survey

The [additional Global Book Survey](integration/nested1.json) at
469–548 used the current focus instructions and dialog 63. It started
with an empty Book. The application chose the work. There was no
scripted objection. Both focuses advised the running survey, which
addressed both notices and published a settled assessment. The
[final advisory pages](integration/advisory-pages.json) show five
acceptances and two open notices across the seven registrations in
this Session.

| Focus | Evidence of the survey check | Registration and delivery | Parent's disposition at 548 |
| --- | --- | --- | --- |
| Filtering and composition, 494–507 | Guidance 26. History requested at 501, empty at 502. | Independent `716050b97acb` at 504, acknowledged at 505, delivered to parent at 508. | Accepted. Separated the public wrapping contract, shared outcome classification and policy consumers. Identified the unanswered interactions page. |
| Stateful control, 510–519 | Guidance 11. History requested at 517, first notice still pending at 518. | Bundled `bd4466e9036e` at 519, delivered to parent at 520. | Accepted. Distinguished breaker state, retry scheduling and bulkhead capacity. Qualified coverage of cancellation and concurrent behavior. |

Both senders mentioned the lack of a survey answer. Here the first
assessment was already underway. The second sender distinguished the
two recommendations explicitly. Each concerned a real coverage choice.
The survey had established both briefs at 492, before either notice.
The published distinctions address the advice, but we cannot tell how
much they owe to the notices or whether both were worth registering.

The survey obtained the project Architecture judgment as support at
480. It read the initial account characterization at 492, the two
focus answers at 509 and 521 and two more characterizations at 532 and
546 as guidance, each after a separate nested execution report. The
survey's only maintained supporting input was the Architecture answer.
The parent received no full source files. Its three source requests
using investigram identities failed at 492. The Architecture child
received 19 full-file deliveries. The state and interactions
characterizations also had 20 unavailable program requests at 527–528,
537 and 539–540, mostly source requests using the wrong kind of
identity. They did obtain eight and seven full-file deliveries
respectively. Those failures consumed tool capacity. The inventory
refusals at 512, 519 and 523 supplied no evidence of absence.

At 547 the survey learned that all three requested guide answers were
unassessed. Its progress report in the same batch was refused while
the reads were pending. It submitted the report separately and received
it at 548. No submission repair was needed.

**Work left at nodes.** The first focus sent description advice for
interactions and responsibilities at 505 (guidance 39 and 40) and tag
advice for interactions at 506 (37). It did not check those node
histories. The second checked node histories at 517 and bundled
placement advice for state and contrast at 519 (43 and 44). The state
characterization accepted `989d600641c6` at 530. Interactions accepted
`b547dcb04c13` and `c13964de9eb6` separately at 544. Those decisions
covered what the pages should explain and where to find them.
Responsibilities (`c47f9324e2a0`) and contrast (`92f853ec4f4d`) still
awaited their first characterizations. Three of eight characterizations
settled. The map had seven pages, five used tags and no page links.
All seven pages remained unanswered.

**Cost.** The parent used 19 calls. Architecture used eight, the two
focuses 24 and the three characterizations 29. The request used
4,205,765 serialized characters and 829.0 seconds. It finished with
16 of 96 calls and just 13 of 384 tool requests to spare. The earlier
initial survey used 83 calls and 347 tool requests, took 793.8 seconds
and commissioned four characterizations and one focus. The changed
mix of work precludes attributing the difference to advice. This one
run demonstrates delivery and disposition within the ordinary budget.
It does not establish spare capacity for another investigation or
show how a live recipient handles poor advice. The independent readings
preceded this run. All five additional dispositions were acceptances,
bringing the live total to 16 acceptances and no rejections.

## Cost and limits for acceptance

| Work | Requests | Input tokens | Cached input | Output tokens |
| --- | ---: | ---: | ---: | ---: |
| Guide and extension | 190 | 10,035,352 | 6,787,072 | 76,551 |
| Retry and cooperation | 52 | 2,138,476 | 1,064,576 | 22,525 |
| Disputed readings | 25 | 690,781 | 358,272 | 7,395 |
| Queued work | 53 | 2,238,805 | 1,185,152 | 28,147 |
| Focus repeats | 46 | 1,803,077 | 1,027,072 | 16,253 |
| Independent readings | 16 | 758,396 | 31,232 | 15,667 |
| Queued correction | 49 | 1,814,786 | 965,248 | 19,994 |
| Retry correction | 37 | 1,581,616 | 877,952 | 15,431 |
| Additional Global Book Survey | 80 | 4,125,658 | 2,720,640 | 33,008 |
| **Total** | **548** | **25,186,947** | **15,017,216** | **234,971** |

All 548 reservations received responses, including repairs and 16
independent readings. The local allocation stop occurred before
dispatch. The two correction runs used 86 requests and brought the
original study to 468 of 480. The separately authorized survey brought
the cumulative total to 548 of 564. Offline controls, inspection and
sequencing used no hosted inference.

The mechanism supported a useful breaker answer, several distinct
reader routes and explicit reassessment. The cost of the initial
survey leaves little room for another substantial nested investigation
under its shared call limit. The [capacity controls](integrated-controls.md#reciprocal-decisions-and-review-capacity)
show real loss of access to settled support at synthetic extremes.
No representative useful family repeatedly failed full review here.
Keep full review. Revisit its design if ordinary families repeatedly
cannot fit. No accepted live submission introduced a new Entity, so
the naming requirement still lacks a positive live example in this study.

The following limits need human consideration before acceptance.

- Independent reassessment corrected a controlled error. It did not
  guarantee discovery of conflicting accounts or prevent a misleading
  cancellation summary. Test a reader tracing an abort during backoff
  through the completed guide before depending on that route.
- The reciprocal interruption used an explicit sender. The no-advice
  comparison used matched controls. Neither proves spontaneous
  discovery, live restraint in repeated objections or automatic return
  to blocked work. No settlement substitute was used.
- Test whether live readers can find individual relationship addresses
  after a refusal. Compare a direct recovery hint with the current
  message and check the cost of reacquiring the entries. For consumers
  eligible to use settled support, test collection membership and
  individual contents separately. The explicit oversized dispute
  excerpt does not answer these questions.
- For automatic settlement, start with the two outstanding timing
  placements and all eight open survey notices in the original
  trials. Compare the two open node notices in the additional
  survey with the two it resolved itself. At 412–417 the
  characterization reacquired four files (25,753 characters) to
  change one placement and confirm the other judgments. Track each
  originating obligation once, expose the blocked consumers and preserve each
  required disposition. Measure work avoided by renewal separately
  from new executions, reacquired evidence, repeated recommendations
  and work lost to interruption. Compare the explicit sequences above
  before assuming that automatic retries will improve coverage or cost.
  Keep the guard against publishing on unsettled inputs.
