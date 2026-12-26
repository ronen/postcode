# Plans

Plans in this directory describe future work that the human has explicitly approved, and the learning or outcome it is intended to produce. Develop proposed plans under [`drafts/`](../../drafts/) or in an ignored underscore workspace. A plan is not authorization to implement; substantive implementation begins only through the [task protocol](../../dev/task-protocol.md).

Use descriptive, unnumbered filenames, such as `initial-product-slice.md` or `agent-context-exchange.md`. Do not encode priority or sequence in filenames. Express dependencies and ordering in the plan itself or in a current roadmap when one becomes necessary.

## Approved work

- [Maintenance and revision of retained judgments](retained-judgments.md) — exclusive maintenance, advisories, evidence eligibility, complete assessment, settlement status and Book organization. Automatic coordination of further work remains separate.

## Completed work

- [Independent architectural authorship and nested investigations](nested-investigations.md) — implemented and [evaluated](../../records/validation/nested-investigations/README.md) independent Architectural Surveys requested by Book Survey and Page Situation within a shared budget. The [implementation task](../../records/tasks/2026-12-21-nested-investigations.md) closed on 2026-12-21.

- [Information model and dependency tracking](information-model.md) — implemented qualified attribute entries, purpose-specific acquisition and reconsideration warnings traced to publication inputs and current references. The [implementation task](../../records/tasks/2026-12-17-information-model.md) closed on 2026-12-18.

- [Focused book organization](focused-book-organization.md) — implemented explicit inquiry establishment, qualified answer acceptance and dependencies, and independently executable focused book assessments. The [implementation task](../../records/tasks/2026-12-09-focused-book-organization.md) closed on 2026-12-13.

- [Book organization](book-organization.md) — implemented and evaluated the four investigations that develop and extend a qualified book map. The [implementation task](../../records/tasks/2026-11-29-book-organization.md) closed on 2026-11-30.

- [Surgical CLI shell retirement](cli-shell-retirement.md) — retired the investigation CLI and its private host. The [implementation task](../../records/tasks/2026-11-25-cli-shell-retirement.md) closed on 2026-11-26.

- [Structured architectural accounts](structured-architectural-accounts.md) — implemented; all producer migration, exact qualified answers, state diagrams and retained follow-up options. The human accepted the final integrated review gate and directed closure of the [task](../../records/tasks/2026-11-15-structured-architectural-accounts.md) on 2026-11-20.

- [Application/interface boundary](application-interface-boundary.md) — implemented; the [completed task](../../records/tasks/2026-11-08-application-interface-boundary.md) closed on 2026-11-09.

- [Product-design reconciliation](product-design-reconciliation.md) — implemented and accepted after integrated and Copilot review; the [completed task](../../records/tasks/2026-11-03-product-design-reconciliation.md) closed on 2026-11-03. Account design remains separate.

- [Exact retained-answer presentation](exact-retained-answer-presentation.md) — implemented and accepted; the [completed task](../../records/tasks/2026-10-26-exact-retained-answer-presentation.md) closed on 2026-10-26.

- [Explicit Lenses and qualified request resolution](lens-request-model.md) — completed after integrated and PR review; the [implementation task](../../records/tasks/2026-10-11-lens-request-model.md) closed with human authorization on 2026-10-13.

- [Foundation readiness](foundation-readiness.md) — completed after M5 review and human-authorized closure; two filesystem case-rule defects remain explicitly deferred in the [backlog](../backlog.md).
- [Transient interactive session shell](transient-session-shell.md) — completed.
- [Module investigation](module-investigation.md) — completed; the [implementation task](../../records/tasks/2026-09-29-module-investigation.md) closed on 2026-10-02.

## Lifecycle

Each plan begins with metadata in this form:

```text
Status: approved
Created: YYYY-MM-DD
Updated: YYYY-MM-DD
Superseded by:
```

Allowed statuses are:

- `approved` — adopted as a plan, but not currently guiding authorized implementation;
- `active` — currently guiding authorized work;
- `completed` — its intended work or learning has concluded;
- `superseded` — replaced by a linked plan;
- `abandoned` — deliberately discontinued.

Plans may be revised while approved or active, but proposed revisions remain non-governing until the human explicitly approves them. Preserve important changes of direction through Git history and, when they affect an active implementation task, through task follow-ups. When replacing a plan, link the successor rather than silently repurposing the old document.

The human directs approval and changes to a plan's lifecycle status. Agents may draft plans and proposed revisions during human-led planning, but must not place a plan in this directory or approve, activate, complete, supersede, or abandon one without human direction.

## Suggested Contents

Use only the sections that help the work:

```markdown
# Plan title

Status: approved
Created: YYYY-MM-DD
Updated: YYYY-MM-DD
Superseded by:

## Context

## Use narrative

## Intended outcome

## Success criteria

## Scope

## Non-goals

## Proposed approach

## Milestones

## Risks and uncertainties

## Open questions

## Resulting decisions
```

Link accepted decisions under **Resulting decisions**. Keep unresolved choices under **Open questions** rather than allowing a proposed approach to masquerade as an accepted decision.
