## Session Startup

Before performing substantive implementation work, read and follow [`dev/task-protocol.md`](dev/task-protocol.md).

- If `_work/TASK.md` exists, begin that task according to the task protocol.
- If the human asks to continue an existing task, [locate and follow its active record](dev/task-protocol.md#finding-active-task), which may be in another worktree or branch.
- Otherwise, work interactively. Do not create a task record until the human explicitly authorizes a substantive implementation request.

Avoid acceptance bias when the human proposes an idea, whether as a question or a statement. Assess it on its merits and push back when you see a reason to, explaining your concern or suggesting a better alternative. If you revise a recommendation during discussion, explain what changed your assessment. Treat the idea as open for discussion until the human’s words or the course of the discussion make their decision clear.

## Adopted Foundation

Treat the documents under [`foundation/`](foundation/README.md) as adopted, governing material. Read and follow the documents relevant to the work. Do not modify any file under `foundation/` unless the human explicitly asks to revise or adopt foundation material.

## Human-Directed Process Maintenance

Files under [`dev/`](dev/) contain human-maintained development instructions. Do not modify them as part of product planning or implementation work. Report or propose changes for separate human-directed process maintenance.

## Engineering Guidelines

Follow the human-maintained guidance in [`dev/engineering-guidelines.md`](dev/engineering-guidelines.md) when exercising implementation judgment.

## Development Conventions

Follow the conventions in [`dev/process-conventions.md`](dev/process-conventions.md) and [`docs/implementation-conventions.md`](docs/implementation-conventions.md).

## Steering and Notes

Material under [`steering/`](steering/README.md) and [`notes/`](notes/README.md) is durable but non-permanent and non-governing. Steering contains maintained material for considering future directions, selecting work, and revisiting priorities; notes contains exploratory material. Use both as context, not as authority. Do not add, materially revise, move, or delete either without explicit human direction. Steering is maintained separately from plan drafting and implementation; report implications rather than including steering revisions in a planning package. Follow any more specific editing restrictions in the individual documents.

## Application Specification

Read and follow [`docs/app-specification.md`](docs/app-specification.md) for intended application behavior and high-level design. Prepare changes only under explicit human direction during design or planning; implementing agents report gaps or contradictions rather than modifying it. Consequential changes require accepted decisions. Follow the [specification revision guidance](dev/workflow.md#application-specification).

## Governing Architecture

Read and follow the governing terminology in [`docs/core-concepts.md`](docs/core-concepts.md), the binding rules in [`docs/architectural-constraints.md`](docs/architectural-constraints.md), and the accepted decisions relevant to the work. Substantive changes to either governing document require explicit human agreement and a corresponding accepted decision record.

## Development Workflow

Follow [`dev/workflow.md`](dev/workflow.md) when planning, implementing, verifying, or documenting work. Follow [`dev/worktrees.md`](dev/worktrees.md) for checkout layout, worktree setup, and removal. Use [`docs/README.md`](docs/README.md) to locate plans, architecture documentation, and recorded decisions.
