# Integrated trial method

[Questions and source checks](evaluation-questions.md) ·
[Offline controls](integrated-controls.md) ·
[Earlier comparison](../nested-investigations/method.md)

## Scope

The [task](../../tasks/2026-12-26-retained-judgments.md) authorized
384 OpenAI requests initially, then raised the cumulative ceiling to
480 for the citation correction and repeats. After the first review
the human authorized a single additional Global Book Survey with
up to 96 calls from 468 used, for a cumulative ceiling of 564.
Failures, repairs and second readings count. One local ledger reserved
each request before dispatch. Offline controls and inspection of stored
results used no requests.
This is a separate allowance from the application's request budgets.
The authorization applies only to this study.

Cockatiel `80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e`,
root `tsconfig.json`, with the same tracked input manifest and installed
dependency lock as the earlier comparison. The
[trial wrapper](../../../scripts/retained-judgments/trial.mjs)
checks those inputs before and after. Node 26.13.0, application code
initially at `c23b94c6`, contribution dialog 61, wire 35.
For the queued contrast and isolated focus repeats use the Book
focus change in `5a5ed8b4`. The correction trials use dialog 62
from `70518ae1`. The additional survey used dialog 63 at `3c218dcf`
with refusal of invalid advisory history identities. The focus
instructions stayed the same as in the queued trials. The wire
stayed at 35. Hosted OpenAI
`gpt-6-sol` via the ChatGPT plan, Responses adapter 8, streaming,
medium reasoning, `store: false`, SDK retries disabled.
Investigation instructions, tools and guards are the captured application
versions unless explicitly described. The provider may vary its output.
Comparison across runs does not isolate the effect of the contracts.

The two surveys each allow 480 seconds and 128 tool requests. The other
operations use 180 seconds and 96 tools. Each has 32 exchanges and
2,000,000 serialized characters. Requests with evaluation targets share
1,200 seconds, 96 calls, 384 tools, 6,000,000 characters and 768 steps,
including unsuccessful work. See the
[accounting rules](../../../docs/architecture/contributions.md#request-coordination).
Input token counts include cached input and repeated history. No monetary
charge was reported.

## Reproduction

Build with `npm run build`. Use a new private directory outside the
fixture, containing the clean installed checkout as `project`. Use
a separate authorized allowance for any repeat. The examples use
`_verification/s5`. The directory contains one `requests.json`
with `ceiling` set to the initial allowance (384 here) and an initially
empty `requests` array. Keep that ledger across all attempts. Never
reset a used ledger. Keep raw data private. Live examples require explicit
transmission approval and [ChatGPT sign-in](../../../docs/hosted-investigation.md).

From the implementation checkout, run the following offline checks.
They use real ledger and dialog paths with controlled authors. The
dispute dry run exercises just the scripted paths in separate Sessions.

```sh
root=_verification/s5
trials=scripts/retained-judgments
node "$trials/routes.mjs" "$root" > "$root/routes.log"
node "$trials/placement.mjs" "$root" > "$root/placement.log"
node "$trials/dispute.mjs" "$root" --offline
```

The application run uses one Session and the three
[representative destinations](../../../scripts/book-organization/representative-repertoire.json)
plus functionality and state behavior, all with dialog implementations.
The application default remains unchanged. The other runs use
[explicit sequencing](../../../scripts/retained-judgments/session.mjs)
with separate Sessions, the same application accounts and real program
evidence. A scripted surveyor can register a node and brief. It cannot
publish the focus's or characterization's judgment.

```sh
node "$trials/guide.mjs" "$root" guide1 --send-fixture-to-openai
node "$trials/reciprocal.mjs" "$root" reciprocal1 --send-fixture-to-openai
node "$trials/dispute.mjs" "$root" dispute1 --send-fixture-to-openai
node "$trials/reciprocal.mjs" "$root" queue1 --send-fixture-to-openai --queued
node "$trials/focus-repeat.mjs" "$root" repeat1 --send-fixture-to-openai
node "$trials/extract.mjs" "$root" "$root/extract" guide1 reciprocal1 dispute1 queue1 repeat1
node "$trials/assess.mjs" "$root" --offline
node "$trials/assess.mjs" "$root" assess1 --send-fixture-to-openai
```

For the original retry sequence use the driver in `f6221422`.
It did not request another characterization when the second focus
itself had unsettled the node. The later driver (`ca1e7ffe`) does.
The focus repeats (`01027eb1`) reserve 18 requests for the readings
and possible repairs. The local allocation ran out during the last
return. Its final exchange has no provider ordinal. The assessments
used these captures, including that stop, before the citation repeats.

After closing that ledger, the authorized increase changed only its
ceiling. Rebuild with the correction and use the same ledger and
original project. The last retry check ends after the characterization
returns. The queued case also exercises a second revision.

```sh
node "$trials/reciprocal.mjs" "$root" queue2 --send-fixture-to-openai --queued
node "$trials/reciprocal.mjs" "$root" reciprocal2 --send-fixture-to-openai --through-return
node "$trials/extract.mjs" "$root" "$root/extract" guide1 reciprocal1 dispute1 queue1 repeat1 queue2 reciprocal2
```

After review, `nested1` ran only the initial Global Book Survey in a
new Session. The application could choose its own nested work. There
was no second survey, ordinary reuse check or separate breaker question.
The driver permits the increase to 564 only for this single-survey
mode and requires no more than 96 reservations available. Preserve
all 468 earlier reservations. For the final extraction use the same
order as above with the additional run last.

```sh
node "$trials/guide.mjs" "$root" nested1 --send-fixture-to-openai --global-only
node "$trials/extract.mjs" "$root" "$root/extract" guide1 reciprocal1 dispute1 queue1 repeat1 queue2 reciprocal2 nested1
```

## How to read the captures

[Extraction](../../../scripts/retained-judgments/extract.mjs)
excludes wire bodies, credentials and local paths. The
[identity index](integration/identities.json) resolves abbreviated
record references within this run. The [instruction index](integration/instructions.json)
keys each dialog's instructions by SHA-256. The typed protocol is in
[the contribution adapter](../../../src/lib/investigation/openai/contribution-protocol.ts).
The [cost ledger](integration/costs.json) gives one row per reservation.
For each attempt follow the calls by ordinal, including the information
returned *before* the reply. Nested calls have separate attempts.
Where present, `newAdvisories` records objections delivered to the
running investigator. The map event includes the inquiry's advice
history when the application returned a nonempty page. The
[advisory pages](integration/advisory-pages.json) collect nonempty
first pages from the final application inspections. Check `remaining`
before counting these as complete histories.
A request to evaluate something is distinct from its operational
report and from a subsequent read of its judgment.

Retained evidence includes the last proposal of each dialog with a
submission, the outcome, selected receipts and diagnostic responses.
The [revision targets](integration/revision-targets.json) include the
citation targets proposed on earlier, rejected submissions as well.
Pair them by ordinal with the response in the next call of that attempt. Program
records are summarized. Full-file receipts identify the relative path,
content digest and length. Check the corresponding file at the pinned
revision. Repeated padding is represented by its length. The evidence
supports specific comparisons, not replay of every provider exchange.
The independent assessment input is a further selection. The
[assessment client](../../../scripts/retained-judgments/assess.mjs)
defines the questions, packet filters, additional numbered source
and one function for decisions. Each reading opens a new conversation.
The common adapter appends its reference instructions.
The model, provider and prepared evidence are shared, so errors may
correlate. No reader saw the earlier reader's conclusions.

To check the recorded inputs without another dispatch, put the pinned
project at `$root/project` and copy the published integration JSON
files to `$root/extract`. Run from the same application checkout.

```sh
node "$trials/assess.mjs" "$root" --offline "$root/extract/assessments.json"
```

This reconstructs each packet with its additional source, checks the
instruction text and both packet hashes, and checks the question lists
and answer counts. It does not evaluate the correctness of the answers.
