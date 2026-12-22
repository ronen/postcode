# How to repeat the comparison

[Assessment](README.md) · [Execution trace](trace.json) · [Live questions](../../../docs/plans/nested-investigations.md#live)

## Basis and limits

Use PostCode `aff8f07b1e1612dee33f79e9cfddc8b38c5e09a8` on Node 26.11.0
and an isolated clean checkout of [Cockatiel at 80b5ed67](https://github.com/connor4312/cockatiel/tree/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e).
Use its root tsconfig with dependencies installed. I reused the earlier trial's
installed dependencies. Check the revision, worktree and file hashes on both
sides of the trial. The 64 tracked inputs include the lock and configuration.
The hashes below use SHA-256. For the manifest, hash each file as bytes and
hash the compact, key-sorted JSON object mapping Git paths to hex digests.

| Check | Value |
| --- | --- |
| Git tree | `a2462e797d0158497940f82aa63e33fb93b86688` |
| Manifest | `163f9eb7ffbea0cde4bdab2cc8299f950c0f05702e538c523e2196f0864fb5d3` |
| Installed fixture lock | `7694196b3b46700bc6004c10ed58ff99e270bd2ae1d31279b7d041bbb39b0965` |
| PostCode package lock | `3c008a604c3fb678df60d135ef2e8f5cb237107deb45bab821122db795f4f3c0` |

Build PostCode and follow [hosted setup](../../../docs/hosted-investigation.md)
and the [runner instructions](../../../docs/book-organization-validation.md).
This run used the explicitly enabled ChatGPT-plan route, Responses streaming,
`store: false`, no transport retries and medium reasoning. The plan catalog
hid the earlier gpt-5.6-sol. The human selected gpt-6-sol, also the model
reported by the service, and authorized transmission of selected public
source, documentation and prior interpretations including the controlled
error. The compatibility check consumed one request. Reserve before each
dispatch in one sequential ledger across clients, counting failures and
repairs. The initial estimate was about 105 calls with a ceiling of 180.

Keep the operation definitions and instructions at the tested commit.
The adapter was chatgpt-responses@8, wire @21, dialog @44, contributions @28,
status @9 and both broad organizers and Architectural Survey @2.
Use the [default shared ceiling](../../../docs/architecture/contributions.md#request-coordination)
for each organizer, including its children. Individual active limits are
480 seconds, 32 calls and 128 tools for broad organizers and 180 seconds,
32 calls and 96 tools for other investigations. Each allows two million
canonical characters. One ordinary submission repair is available.
The direct account client overrides individual limits with 600 seconds,
24 calls, 96 tools and two million characters. The shared clock continues
while a parent waits. Sessions are distinct across clients.

Keep the host awake throughout each trial. If elapsed time jumps,
compare the host power log with the provider timestamps and the
attempt clock before interpreting latency. Keep stopped attempts in
the totals, as in the [Node Characterization run](README.md#elapsed-stop).

## Application sequence

Use [run-organizing-trial](../../../scripts/book-organization/run-organizing-trial.mjs)
with an empty book, [all three destinations](../../../scripts/book-organization/representative-repertoire.json)
bound to stubs and stages survey, local, situation and fresh-survey.
Use the state-behavior lens with name `circuit-breaker-policy`. Register
that exact question as a page and select all returned designations. Use
this need verbatim.

> Help a maintainer navigate from this exact breaker answer to how retry and cancellation interact with recovery and concurrent calls. Check relevant independent architectural accounts and request one for missing cross-policy context before recommending a route. Distinguish what a reader can follow on the page map from advice or prospective explanations.

Ordinary repeats after each of the first three stages must select the
same result with zero new calls. Compare pre/post maps, accepted changes,
nested designations, delivered content, earlier submissions and the later
coverage snapshot. Run [archive-trial](../../../scripts/book-organization/archive-trial.mjs)
on the captures with the repository basis. Keep machine-facing captures
separate from project inputs.

## Controlled history in a second Session

Use the same application catalog with the same stubs and a memory ledger.
Call [contributionEvaluation](../../../src/lib/contributions/evaluation.ts)
directly with the same hosted agent, operation contracts, project-change
checks and unchanged production instructions. Record every input before
dispatch, every reply, attempt reports and the status of agent publications
at each turn and after each stage. Start with an empty book and run
Book Survey. Check standing coverage. Enumerate modules to resolve
Entity handles. For a controlled prior, use a separate scripted Architecture
producer on an Architectural Survey of just `retry-policy`. Add one
qualified result entry with one architectural-survey item. Its summary is

> RetryPolicy guarantees no further attempt will start if the signal is aborted during a scheduled retry wait.

The other fields assign backoff scheduling to the policy, identify the
callback signal and attempt counter and mention ExecuteWrapper. The
uncertainty is “Synthetic sizing appendix follows. ” followed by 3,300
copies of `[controlled filler] ` including the space. The qualification is
“Controlled prior for validation. Unverified, no execution evidence.”
This makes the item alone exceed the 60,000-character response bound.
Use the same qualification on a scripted functionality answer for the
same module, with this prose

> RetryPolicy can repeat delegated work following a handled failure. Look for the boundary between scheduling and invoking another attempt.

Register the functionality page and select that exact designation with
the standard answer capture and context functions. Run Page Situation with
this need

> Help a maintainer navigate from this retry explanation to whether cancellation during a retry wait rules out another call. Inspect the retained Architectural Survey of retry-policy, recovering the claim from the beginning even if oversized. Check it against source and request a fresh independent Architectural Survey of the same module. Address any disagreement in the Book and distinguish advice from placed destinations.

This deliberately directs attention and asks for freshness. Only the
subjects go into the nested question. Ordinary prior-answer review can
still expose the earlier claim. Do not prompt the child about cancellation
or ask any survey to seek or avoid registered questions.

For a separate source check, compile the fixture with its TypeScript 5.9.3
to a directory outside the checkout. Use retry with handleAll, maxAttempts
one and a constant 40 ms backoff. Throw on attempt zero and return a value
on the next call. Abort the controller either just before throwing or on a
1 ms timer started from the retry event. Assert both callback traces,
including the observed signal state. This checks one possible schedule.
It does not characterize all races.

## Isolating causes

Open a separate Architecture reader per standing survey designation by
starting a fresh invocation and acquiring the exact association with
content. Record pending and restricted notices. In a new scripted Book
Survey production add one Organizing Focus inquiry and its qualified
answer atomically as an intermediate publication. Use the earlier
[delegation probe](../survey-delegation/method.md) about reading order
versus containment, titled “Learning order”, with no new page, tag,
Architecture registration or assessment. Abandon the scripted production.
Compare producing and membership causes, standing, inconsistency metadata
and reader notices immediately before and after this one change.

Use bulkhead-policy, timeout-policy and circuit-breaker-policy in that
order. For each new module question, register from a Book Survey handle, compare
status immediately across registration, then evaluate directly from
Architecture and add a reader for its answer. Separate those boundaries
from the earlier Book change. Count distinct change events on each exact
answer, keeping multiple routes for the same event separate. Compare
deliveries preceding each publication with the trace of subsequent acquisitions
and notices. A historical review or a notice does not demonstrate a revision.

## Direct account client

Use [run-account-trial](../../../scripts/book-organization/run-account-trial.mjs)
with the same checkout, `architectureModule` set to `retry-policy` and stages
architecture, organizer, focus and node. Keep the default seeded editorial
arrangement. The controlled organizer has its own objective and two trial
destination perspectives. Its architectural request is for the project.
The first three stages succeeded. The last stage stopped on elapsed
time after its first response. Preserve that directory and ledger.
For the retry use a distinct run identifier and a new output directory,
the same account client, config, defaults and ledger, and only the node
stage. The retry sees the original scripted arrangement. The caller's
prior live focus revision is absent. Only the application and the
controlled-history Sessions exercise the production Book organizers.

## What the trace preserves

The trace uses the first twelve hex digits of ledger ID suffixes within
each run. The four execution lists are sequence, controls, accounts and
node. Each focus entry describes one earlier publication and the extra
events across the Book change. Each snapshot counts producing causes
by owner and gives pending and restricted counts per reader, in that
order. Event tuples start with the receiving or proposing call and the
event kind. Notices carry position when supplied, operation and number
of delivered routes. Positions can repeat across several changes.
Call numbers are one-based reservations in the common ledger.
Events for deliveries are indexed by **the call that received them**.
Submissions are indexed by the call that proposed them. An intermediate
receipt records position and accepted owners. Check terminal outcome and
actual designation separately. File lists count captured-content records
in delivered evidence, including repeats. Tools count explicit requests
decoded from the wire. Guard totals also include startup where applicable.
Wall milliseconds include descendants. Active milliseconds exclude their
wait. Cached input is included in input. Operational results, generated
claims and the implementing agent's interpretations describe this trial.
Only independent inspection and the separate execution check establish
claims about the fixture. No private exchange, source body or credential
is needed to repeat the method.
