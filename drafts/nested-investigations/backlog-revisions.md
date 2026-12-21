# Proposed revisions to docs/backlog.md

Insert before “Investigation usage and budgeting support”.

<a id="shared-budgets-without-nesting"></a>
## Assess shared budgets for requests without nested evaluation

Added: 2026-12-21
Origin: [Shared request budgets and stopping](decisions/shared-request-budgets-and-stopping.md#budget)
Area: request coordination and resource limits

Assess whether work that cannot initiate nested evaluation would benefit
from a whole-request ceiling in addition to its existing safeguards.
Look for substantial cumulative work across prerequisites, repeated
acquisitions and coordination. Weigh the benefit against premature stops
on large requests that currently succeed. Include direct investigations
and mechanical-only requests. Distinguish runaway protection from user
allowances for hosted inference.
