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
assessed assignment collection. `49d2f07087d1` was accepted independently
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
