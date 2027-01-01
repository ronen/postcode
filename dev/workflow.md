# Development Workflow

This document describes how humans and coding agents plan, implement, verify, and document changes to PostCode. The [task protocol](task-protocol.md) defines the lifecycle and durable records of substantive implementation tasks; the [worktree instructions](worktrees.md) define checkout mechanics.

<a id="kinds-of-work"></a>
## 1. Kinds of Work

### 1.1 Exploration and planning

Exploration, discussion, and preliminary planning do not require a task record. This includes investigating alternatives, drafting plans, and preparing a proposed implementation task.

Planning must not be treated as authorization to implement. Unresolved choices should remain in drafts or discussion until the human approves a plan or accepts and records a decision.

<a id="human-directed-process-maintenance"></a>
### 1.2 Human-directed process maintenance

Human-directed process maintenance reviews or changes the repository's development instructions under `dev/`. It is initiated and guided by the human, conducted separately from product planning and implementation, and does not require an implementation task record.

Agents performing planning or implementation may report or propose process changes, but must not modify `dev/` as part of that work. A process concern discovered during an implementation task remains outside that task even when recorded as a follow-up.

### 1.3 Substantive implementation

An authorized unit of substantive implementation work is referred to as a **task** and follows the [task protocol](task-protocol.md). Examples include creating an executable scaffold, adding application dependencies, defining runtime contracts, implementing behavior, and materially changing existing behavior or architecture.

### 1.4 Incidental changes

Small documentation adjustments and incidental cleanup do not automatically require a task record. Small local corrections may accompany related work when they are obvious, low risk, support the approved goal, and do not introduce a separate design decision. Keep unrelated cleanup separate. When classification would materially affect scope or history, ask the human.

<a id="before-making-changes"></a>
## 2. Before Making Changes

1. Read `AGENTS.md` and the applicable adopted foundation documents.
2. Read the application specification, governing core concepts and architectural constraints, current plan, architecture documentation, accepted decisions, and applicable engineering guidelines and conventions.
3. Inspect the working-tree state and preserve existing human or agent changes.
4. Identify uncertainties that could materially change the goal, architecture, or external behavior. Resolve them with the human rather than embedding an assumption silently.

<a id="planning"></a>
## 3. Planning

Plans describe intended work, not established system behavior, and do not authorize implementation. Store only human-approved plans under [`docs/plans/`](../docs/plans/). Record consequential accepted choices under [`docs/decisions/`](../docs/decisions/). Follow the [application specification](#application-specification) and [governing architecture](#governing-architecture-and-decisions) revision requirements when planning changes to those documents.

Follow the [planning workflow](planning.md) for plan contents, provisional working material, review, promotion, and disposal.

## 4. Implementation

- Use the [task branch and worktree established under the task protocol](task-protocol.md#task-branch).
- Use the applicable [engineering guidelines](engineering-guidelines.md) when exercising implementation judgment, and explain material departures.
- Follow the applicable [implementation conventions](../docs/implementation-conventions.md).
- Prefer the smallest coherent change that advances the authorized goal.
- Treat documentation as part of the implementation. If a change makes an existing document materially false or incomplete, update it or explicitly record the omission before completing the work. Follow the applicable [documentation requirements](#documentation).

<a id="unexpected-findings"></a>
## 5. Unexpected Findings

Implementation, documentation, planning, decisions, and verification may reveal anomalies or contradictions. Treat an unexpected finding as evidence to investigate, not as proof of a particular explanation or an automatic instruction to clean up.

1. Investigate enough to determine whether the finding materially affects the current work.
2. Do not silently resolve a contradiction by changing whichever implementation or document is easiest.
3. Address a clear, local consequence of the authorized work when doing so does not introduce a separate goal or design decision.
4. Report a material finding outside the current scope and add it to the backlog when it remains worth considering.
5. Pause and ask the human when the finding undermines the task's premise, requires a consequential new decision, or would materially expand the authorized scope.
6. Preserve historical evidence: supersede accepted decisions rather than rewriting their original rationale, and do not revise concluded task records.
7. Record material uncertainty when the available evidence does not resolve the explanation.

Pre-existing or trivial inconsistencies do not all require investigation. Relevance to the current work, potential impact, and the cost of being wrong should determine the depth of investigation.

<a id="documentation"></a>
## 6. Documentation

The responsibilities below supplement the plans, task records, review records, validation records, and other artifacts prescribed by their respective workflows. Use the [documentation guide](../docs/README.md) to locate the appropriate repository documentation.

Do not leave durable rationale only in chat, commit messages, or an agent's final response. Preserve reasoning that future maintainers will need to understand non-obvious implementation choices, such as why apparently similar mechanisms remain separate or why a particular ordering of operations is necessary. Record localized rationale alongside the relevant code and broader rationale in descriptive architecture documentation. Follow the decision-record requirements for consequential choices.

<a id="application-specification"></a>
### Application specification

[`docs/app-specification.md`](../docs/app-specification.md) is the human-maintained governing statement of intended application behavior and high-level design within the research foundation. Agents may prepare revisions only under explicit human direction during design or planning. Implementing agents report gaps or contradictions rather than changing the specification during implementation.

Adopt consequential changes together with corresponding accepted decisions and coordinated revisions to affected governing documents and plans. Supersede earlier decisions where necessary rather than rewriting their rationale. Editorial corrections that do not change meaning do not require a decision record. Report conflicts among governing documents for explicit human-directed resolution.

Specification revisions may accompany an implementation plan or arise from standalone design work; a formal implementation plan is not required to adopt them. Adoption does not authorize implementation or establish that existing code conforms. Preserve disclosure of known conformance gaps and scope any necessary follow-up work.

<a id="governing-architecture-and-decisions"></a>
### Governing architecture and decisions

[`docs/core-concepts.md`](../docs/core-concepts.md) is the governing current statement of cross-cutting architectural concepts. A semantic change requires explicit human agreement and a corresponding accepted decision record; update the concepts document and decision log together. Typographical, link, and other editorial corrections that do not change meaning do not require a decision. If classification is unclear, treat the change as semantic and ask the human. If the core concepts and an accepted decision disagree, report the inconsistency rather than silently choosing or reconciling them.

[`docs/architectural-constraints.md`](../docs/architectural-constraints.md) is the governing current statement of binding cross-cutting architectural rules. A substantive change requires explicit human agreement and a corresponding accepted decision record; update the constraints document and decision log together. Editorial corrections that do not change meaning do not require a decision. If classification is unclear, treat the change as substantive and ask the human. If the constraints and an accepted decision disagree, report the inconsistency rather than silently choosing or reconciling them.

Record a decision under [`docs/decisions/`](../docs/decisions/) when a choice has meaningful, durable consequences; constrains later work; or is likely to be repeatedly reconsidered. Routine implementation details do not require decision records.

<a id="references-in-historical-records"></a>
### References in historical records

When writing a plan or other document that will serve as a historical record, describe any relevant backlog work directly and omit links to individual backlog entries, which may later be removed or consolidated.

For records whose lifecycle preserves their historical content (see the [examples in the process conventions](process-conventions.md#historical-records)), preserve links as recorded. Interpret historical references against the explicitly identified baseline where applicable, or otherwise the historical context in which the relevant text was recorded; a later metadata update does not change that context. Later changes to link destinations do not by themselves make the record defective or authorize retrospective link repairs.

Follow the applicable lifecycle and its human-authorization requirements for corrections, clarifications, and changes of governing authority. Record material corrections or superseding decisions separately, explicitly identifying the affected record. This does not prevent required lifecycle metadata updates or mechanical link changes expressly permitted when relocating records.

Historical context does not remove an accepted decision's continuing authority. Treat a conflict with current governing material, or uncertainty about a still-binding decision caused by a changed reference, as an [unexpected finding](#unexpected-findings). When changing a governing document, inspect incoming references, assess those affected by the change, and report to the human any historical record that may need a separate clarification to remain intelligible or to make its continuing authority clear.

<a id="descriptive-architecture"></a>
### Descriptive architecture

Store architecture documentation under [`docs/architecture/`](../docs/architecture/). Architecture documentation is selective and descriptive, not a source of prescriptive requirements. Include information when it defines a major responsibility or boundary; explains important dependency direction or data flow; describes a process, storage, deployment, trust, or security boundary; records a system-wide invariant or operational constraint; or helps orient work across multiple components or tasks. It should be durable, cross-cutting, and necessary to understand the system beyond what the implementation directly reveals.

Do not turn architecture documentation into a file, class, function, or API inventory. Exclude copied interfaces, details readily discoverable from nearby source, transient implementation mechanics, speculative future structure, and rationale already preserved in a decision record. Link descriptions to the accepted decisions that govern them. If the implementation, architecture documentation, and a governing decision disagree, treat that divergence as an unexpected finding rather than silently changing the decision or presenting the description as normative.

Keep [`docs/architecture/README.md`](../docs/architecture/README.md) as a concise overview of the implemented system and a guide to its architecture documents. Describe major areas, their relationships, and where to find further explanation. Put detailed architectural accounts in descriptively named files organized by coherent responsibilities, boundaries, or flows. Extend, consolidate, or split existing documents as needed to keep each account coherent and navigable; avoid organizing them by implementation task or creating a file for every component.

<a id="foundation-and-workflow"></a>
### Foundation and workflow

Do not modify governing documents under [`foundation/`](../foundation/) unless the human explicitly authorizes a foundation revision. Authorization for implementation that conflicts with the foundation is not authorization to revise it; report the conflict and seek direction.

Do not modify files under [`dev/`](../dev/) as part of product planning or implementation work. Report or propose an improvement to those instructions for separate human-directed process maintenance; do not include the change as incidental work or implement it through a task follow-up.

### Project status

Keep [`STATUS.md`](../STATUS.md) as a concise, human-readable overview for someone unfamiliar with the project. Begin with a brief statement identifying the application's current form and scope. Describe its principal implemented capabilities and significant limitations in plain language, avoiding terminology internal to the design or implementation. Leave detailed behavior, edge cases, and individual qualifications to supporting documentation, linking to it where useful.

Avoid implementation mechanics, usage instructions already covered elsewhere, task-by-task history, test results, review rounds, and acceptance bookkeeping. Mention active work or planned next steps only when they materially help explain the current state, and clearly distinguish them from implemented capabilities.

Update the summary when externally meaningful capabilities or significant limitations change. When updating it, consider the document as a whole. Revise, consolidate, or remove existing material as needed to keep it concise and current.

<a id="backlog"></a>
### Backlog

When useful work or a concern arises outside the current scope, add it to [`docs/backlog.md`](../docs/backlog.md) rather than silently expanding the plan or task. A backlog entry records an open candidate, not an implementation commitment. The human evaluates and curates the backlog during planning; an agent must not prioritize, promote, implement, or remove an entry without human direction.

## 7. Verification

Verification should be proportional to the risk and scope of the change. Before handing work back:

1. run the relevant automated checks;
2. exercise important user-visible behavior when applicable;
3. inspect generated or visual output when layout or representation matters;
4. check that documentation describes the resulting system rather than the initial intention;
5. update `STATUS.md` if the externally meaningful project state changed;
6. capture material out-of-scope follow-up work in the backlog when appropriate;
7. review the final diff for accidental, unrelated, sensitive, or generated content.

Report what was verified, what was not verified, and any residual uncertainty. Never imply that an unperformed check passed. Raise unresolved risks or questions, and identify useful follow-up work outside the current scope.

<a id="live-inference-verification"></a>
### Live inference verification

Whenever instructions supplied to PostCode's inference agents change, test the revised instructions through focused live trials using the actual integration. This includes prompt text and instructions in agent-facing tool or response-schema descriptions. Exercise the behavior affected by the change; offline tests and scripted responses complement but do not replace live verification. Use the changed production instructions and record the tested version, outcome, and any failures or repairs. If live verification cannot be completed, record the gap and obtain explicit human acceptance before treating verification as sufficient. If task, plan, or review instructions say that no live inference is needed for such a change, challenge that exemption and obtain explicit human resolution rather than silently treating the change as exempt.

For authorized live-agent trials, estimate the inference requests needed for the planned scenarios, including multi-request interactions, normal repair, and reasonable retries. Choose a finite request cap with sufficient headroom to complete those trials; its purpose is to prevent runaway requests, not to impose an arbitrary testing allowance. Count failed attempts and retries toward the cap, and stop when the verification objective is met rather than spending the remaining allowance. If the cap is reached, assess why before proposing an extension. Respect any explicit human-set limit; do not increase it without authorization.

<a id="intermediate-review"></a>
For independent-review defaults, including intermediate review, follow the [task protocol](task-protocol.md#independent-review).
