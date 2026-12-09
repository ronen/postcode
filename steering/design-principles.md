# Design principles

These principles describe current design preferences and the reasoning behind them. They guide planning and may be reconsidered as the project gains experience.

<a id="named-investigations"></a>
## Prefer a small, familiar set of named investigations

Avoid free-prose questions. Frame architectural questions through named investigations such as `entity-overview`. Each investigation establishes what question it addresses and broadly what kind of account it should produce. Those expectations help designers judge whether a result answers the question and anticipate how it fits into the book’s organization and the reader’s path through it.

Some named investigations allow flexibility in their subject. For example, `explain` takes selected content as its subject. The content grounds the inquiry, while the investigation name sets an expectation for the kind of account it will produce.

Whether this repertoire can provide the architectural understanding readers need remains an open question.

See the [capability reference](../docs/capability-reference.md#interpretive-investigation) for supported investigations and [proposed investigations](../notes/proposed-investigations.md) for planning ideas.

<a id="agent-resource-budgets"></a>
## Bound agent execution and evaluate cost alongside capability

At this stage, agent resource budgets primarily guard against runaway execution. PostCode’s cost in representative use is still uncertain. When setting a limit for a piece of work, estimate what the work reasonably requires and allow enough headroom to complete it. During execution, stay within the authorized limit and stop when the objective is met. If planning or validation shows the limit is inadequate, obtain any required authorization before proceeding under a higher limit.

When designing a capability, consider expected resource use alongside what each approach would deliver. Prefer the less costly of equally suitable approaches. If an approach is expected to produce materially better results, additional agent calls may be justified. Avoid narrowing a capability solely to minimize call count or match an earlier implementation’s consumption.

Track actual usage to understand how costs change with project size, investigation scope, or dependency depth. Examine unexpected growth in light of the work performed and the value of the results when deciding where to optimize.
