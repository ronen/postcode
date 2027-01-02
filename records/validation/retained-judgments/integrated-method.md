# Integrated trial method

[Questions and source checks](evaluation-questions.md) ·
[Offline controls](integrated-controls.md) ·
[Earlier comparison](../nested-investigations/method.md)

## Scope

The [task](../../tasks/2026-12-26-retained-judgments.md) authorized
384 OpenAI requests for this slice, including failures, repairs and
second readings. One local ledger reserved each before dispatch. No
request was needed for offline controls or to inspect stored results.
This is a separate allowance from the application's request budgets.
The authorization applies only to this study.

Cockatiel `80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e`,
root `tsconfig.json`, with the same tracked input manifest and installed
dependency lock as the earlier comparison. The
[trial wrapper](../../../scripts/retained-judgments/trial.mjs)
checks those inputs before and after. Node 26.13.0, application code
at `c23b94c6`, contribution dialog 61, wire 35. Hosted OpenAI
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
with `ceiling` set to the approved number (maximum 384) and an initially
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
node "$trials/extract.mjs" "$root" "$root/extract" guide1 reciprocal1 dispute1
node "$trials/assess.mjs" "$root" --offline
node "$trials/assess.mjs" "$root" assess1 --send-fixture-to-openai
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
A request to evaluate something is distinct from its operational
report and from a subsequent read of its judgment.

Retained evidence includes the last proposal of each dialog with a
submission, the outcome, selected receipts and diagnostic responses.
Earlier rejected proposals are not the accepted judgment. Program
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
