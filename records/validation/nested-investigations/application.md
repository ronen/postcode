# What the organizers used

[Assessment](README.md) · [Procedure](method.md) · [Trace](trace.json)

The numbers below refer to requests in the common ledger. Each arrow
from one judgment to another describes observed access and an explicit
use in the later work. The same investigator could also have inferred
some of the distinctions from its own source reads.

## Empty book to four questions

Book Survey read two files, requested the project at call 5 and received
a fulfilled execution report at 16. The child received the scope without
a lead. It read twenty files, including the executor, all three breaker
strategies, the event and abort helpers and backoff definitions. It
submitted on call 15 with two Entity associations, eleven item
referents and a qualification limiting the account to sampled source.
The parent requested an inventory at 16, an entry at 17 and received the
whole qualified item `f1a351073a26/account` at 18. Its own five file
deliveries all overlapped the child's.

The survey's rationale explicitly grounds the division of reader
questions in this independent synthesis. It uses the difference between
the wrapper that classifies outcomes, per-invocation retry progression
and instance-level breaker and queue state. The investigator's warning
about bulkhead events survives as an uncertainty in the account.
Calls 18–19 registered the destinations and checked availability.
Call 20 supplied two focuses, descriptions, two tag definitions, four
assignments, a relationship and the four page characterizations in
one accepted submission. The map lists **Policy responsibilities**,
**Policy cooperation**, **Policy state and lifetime** and **Breaker and
policy configuration contrast**. The last is narrower than the state
overview under Retained state. Execution boundary gives a second way in.
All four are prospective. At 21 the organizer separately placed and
characterized the project account. Its AccountNode does not become
a human page. At 22 the organizer supplied coverage.

## A real page and an independent comparison

The state investigator received the earlier account via its breaker
association at 25. It also inspected the breaker policy and strategy
interface. The resulting state model and prose share the designation
`8720aa6c23d5/answer`. This became the exact answer on the fifth PageNode.
Page Situation started with the selection and qualifying survey coverage,
read the broad account at 29 and at 30 selected bulkhead, circuit breaker,
timeout, retry and policy together. No new Entity or prose question was
needed. The child inspected those five files, Executor, Breaker and
the abort helper. It also saw the earlier project account at 35.
Separate authorship does not imply independent corroboration.

Page Situation received a report at 36 and both the standing answer
and breaker association for `c3ecee125eee/account` at 38. Those two reads
supply the same item. The child also associated the account with Policy.
All four of the parent's own file reads duplicate the child. Two
attribute requests at 38 were unavailable. The organizer still checked
the registered question and availability before acting.

Call 41 named the answered page **Circuit breaker modes and recovery**,
linked it beneath the state overview and placed **Retry, cancellation
and breaker recovery: cross-policy account** as an unanswered question
about the exact retained synthesis. Its characterization specifically
uses wrapping order, retry-local delay, instance-wide recovery, timeout
signals and the capacity queue. It applies both existing tags there
and declines to encode a containment relationship between the comparison
and the diagram. The organizer rechecked retained material at 42 before
its limited recommendation at 43. It recommended Retained state for the
requester and made no assignment to it. That separation matters for
readers following tags. The one actual page answer is still the breaker
model. Advice, an independent account and an explain-account question
supply three different things.

## Which earlier judgments were affected?

Count a distinct change once per affected publication. The [trace](trace.json)
groups changes by position, operation and number of immediate routes.
The last number in each group is the number of changes. Several entries
by one owner can have the same producing circumstances.

* **Book Survey.** Neither submission preceded the call for help.
  At position 15 the map publication had no cause from nested work.
  Later it acquired one cause at 16 from registering the account node
  (node discovery) and one at 17 from adding coverage (result inventory).
  The account placement at 16 acquired only the latter. The coverage
  itself had none. Startup supplied survey questions, and call 2 explicitly
  asked for the current inventory of its own result. This exposure was
  voluntary. Neither earlier submission was revised in that execution.
* **Page Situation.** Both the intermediate route at position 26 and the
  final recommendation inherited two changes at 23 from nested work.
  Establishing an attribute on Policy reached them along 33 immediate
  routes, including the earlier organization's dependence on the first
  survey. Adding the new breaker association reached them through the
  current local answer inventory. Registering the prospective page at 25
  was a separate Book action with 31 routes. Those are three events,
  not 65 distinct changes. The parent received the two architectural
  notices at 36, opened the account and association at 38, then received
  the registration notice at 40. It handled these in the route it published.
  No earlier route had been published to lose or revise. The access trace cannot
  establish whether the notices prompted those checks. Another review
  of the same deliberate registration would have little value.
* **Independent accounts.** At the end of their respective requests
  the project answer had no cause. The five-module answer had one
  producing cause, its own Policy attribute establishment at 23 via
  the earlier breaker association and the inventory containing it.
  Neither had a membership cause. This is a real Architecture route
  even without looking up survey questions.
* **Fresh survey.** It reviewed coverage, recovered the cross-policy
  account at 48 and read the two new characterizations at 51. At 52
  it explained the new reading route in a further focus and superseded
  coverage, citing the two additions and the now answered breaker page.
  It left the descriptions, relationships and tags alone. The new
  publication itself inherited both the added focus answer and the
  coverage replacement through earlier material (13 and 32 routes).
  There were no nested calls in that request. Zero source files were
  reread. In this case an explicit update to coverage was useful.
  Reopening every earlier placement for the same changes looks wasteful.

## Checks against the pinned implementation

* [Classification](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/common/Executor.ts#L40-L78)
  separates handled values and errors from successes and rethrows
  unhandled exceptions. [Composition](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/Policy.ts#L344-L410)
  supports the selected account's comparison. Outer retry can present
  multiple calls to an inner breaker. An outer breaker sees a whole
  inner retry sequence as one call.
* [Recovery](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/CircuitBreakerPolicy.ts#L255-L344)
  needs an incoming call after backoff. Excess half-open callers wait
  for a decision before checking for an abort on return to closed.
  The diagram and [sample counters](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/CircuitBreakerPolicy.ts#L372-L409)
  agree on the strict failure threshold and waiting for outstanding
  calls before closing. The accounts alone give less help with waiting
  callers and how an unhandled error can count as a recovery success.
* [Timeout](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/TimeoutPolicy.ts#L84-L121)
  can race the caller's work without terminating it.
  [Bulkhead](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/BulkheadPolicy.ts#L65-L110)
  rechecks a queued signal when draining. Its direct invocation supports
  the caution about assuming wrapper events fire. The five-module
  account identifies when retry checks abort, but leaves the effect of
  an abort during a scheduled delay implicit. The organizer warns that
  the delay need not be abortable. The [controlled check](controls.md)
  distinguishes a real further callback from merely continuing to wait.

## Application boundary

The two nested work sequences each record start, establishment of the
inquiry and execution, a finished report and consumption. Each child
appears once in the attempt costs. The [lifecycle mapping](../../../docs/architecture/contributions.md#request-coordination)
matches those captures. The application reports cumulative calls of 21,
24, 42 and 51. A fresh invocation kept the inquiry identity, while ordinary
repeats needed no new attempt. The local request had no shared budget.
The archive rendered nine map captures, four answers and the diagram in
SVG and text. I inspected state and transition descriptions, qualifications,
the distinction between proposed and answered pages and the field inventory
(3,514 fields). References and repeated reconsideration warnings are
prominent. This checks the development client, without certifying every
generated phrase or testing human navigation. The readable evidence here
is a selection, separate from the source-bearing development captures.
