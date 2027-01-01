# Independent Review Workflow

This document describes how an implementation agent prepares for a human-arranged independent review and how the resulting review evidence is preserved. For implementation work, it applies when review is required by the task protocol, an approved plan, an authorized task, or explicit human direction. It does not require independent review for every implementation task and does not determine which reviewer or review mechanism the human uses.

[Reviews of planning material](planning.md#planning-reviews) or human-directed guidance changes, including independent reviews by another agent, do not by themselves invoke this workflow. Use its formal records for that work only when the human explicitly requests them.

The [task protocol](task-protocol.md#independent-review) supplies defaults for substantive implementation of an approved plan. An approved plan, authorized task, or explicit human direction may add, alter, or waive review gates. A reviewer's findings are input to the active task; they do not authorize implementation, expand task scope, accept a product result, or conclude the task.

## Arranging the review

By default, the human chooses and arranges the independent reviewer and transport for each review. A fresh agent session, a person, a pull-request reviewer, or several reviewers may be appropriate. The human also decides whether a later checkpoint warrants one reviewer or several and whether a pull request is useful at that stage.

The implementing agent may invoke or arrange a reviewer when the approved plan explicitly assigns that responsibility to the agent or the human explicitly instructs it to do so. The authorization should make the intended independence and any reviewer or transport constraints clear. A requirement for review alone does not authorize the agent to select or invoke a reviewer.

Whether the review is human-arranged or expressly agent-arranged, the implementing agent must not infer human acceptance from a reviewer's recommendation. Its responsibility is to prepare the durable handoff, stop or continue as the stated gate permits, and incorporate returned review evidence through the authorized task workflow.

## Preparing a handoff

Each **review assignment** begins with exactly one handoff. The implementing agent prepares and commits it using the [review record conventions](#review-records), then stops for the human to arrange review unless expressly authorized to arrange it. Do not change the handoff after review begins.

Reuse the handoff for subsequent rounds, even if corrections change the target commit or the human changes reviewers or review mechanisms. Prepare a new, uniquely named `-handoff.md` file only when the assignment's scope, focus, governing basis, or intended gate changes materially. Keep it in the same review-series directory, make the relationship clear, and keep the earlier assignment's disposition separate.

A handoff should identify:

- the active task and the review gate or checkpoint being addressed;
- the exact implementation commit to review;
- the implementation worktree location when useful to a local reviewer, expressed relative to the primary checkout rather than as an absolute machine-specific path;
- the baseline or diff range that defines the review scope;
- the branch and pull request, when useful as conveniences rather than as substitutes for immutable commit identity;
- the governing plan, accepted decisions, core concepts, architectural constraints, and other material needed to judge the work;
- the behavior, boundary, or integrated result reached at the checkpoint;
- verification already performed by the implementing agent, without presenting it as independent verification;
- the requested review focus and any important checks to reproduce;
- known limits and work deliberately remaining after an intermediate checkpoint;
- the reviewer's boundaries and the condition for proceeding or closing; and
- the intended naming pattern and conditional return procedure for findings under the same review-series directory.

The exact target and baseline or diff range define the implementation under review. Later commits, including the handoff's own commit, are not part of that implementation scope unless a later review round explicitly names a new target. The reviewer still reads the handoff as the assignment. The handoff must ask the reviewer to inspect the implementation and relevant evidence rather than treating the handoff, prior verification, or earlier reviews as proof of correctness.

Ask the reviewer to assess how well the implementation follows the [engineering guidelines](engineering-guidelines.md) relevant to the review scope. For any material departure, ask the reviewer to explain its practical consequence and assess whether the rationale and human direction support it.

The handoff should tell the reviewer how to return findings:

- With repository write access, use the [findings template](templates/review-findings.md) and the specified filename pattern. Include the required metadata, write the report under `## Returned findings`, and commit only that record without modifying anything else.
- Without repository write access, return the findings to the human.

Unless the human explicitly authorizes otherwise, the reviewer must not modify implementation, governing material, task status, or the active task record.

<a id="review-cycle"></a>
## Review cycle

Each **review round** examines one exact implementation target and produces a [findings record](#recording-findings) identifying that target. Keep the PR branch current with the changes under review.

### Preserve the findings

If the reviewer has committed a conforming findings record, use it without duplicating it. Otherwise, the human supplies the returned text or instructs the implementing agent to retrieve the review from an external system. In that case, the implementing agent creates and commits the findings record before acting on it.

### Assess and correct

The implementing agent assesses every finding and records dispositions as described below without needing another instruction from the human. Where the resolution is clear and within the authorized scope, make, verify, and commit the corrections.

Obtain human direction before rejecting or materially qualifying a finding, choosing between consequential alternatives, or expanding scope. Investigate reviewer-identified uncertainty only as needed to determine whether a finding has a clear resolution within the authorized scope. Ask for human direction if resolving it requires substantial additional investigation, or before proceeding with affected work while material uncertainty remains unresolved. Continue independent corrections whose resolution is clear.

A correction already required by the authorized task and governing material does not require a task follow-up merely because a reviewer identified it. If a finding would change, extend, or redirect the authorized work, obtain human direction and follow the [task protocol](task-protocol.md). Record any material follow-up before acting on it.

### Arrange further review as needed

Minor corrections directly responsive to a finding may be verified by the implementing agent. If corrections materially invalidate the reviewer's original analysis, obtain a further review round under the same handoff when its assignment remains applicable. Do not treat the earlier recommendation as applying to the changed work.

If further independent review is warranted, the implementing agent gives the human the new exact target commit, the prior findings record, and a concise account of the corrections and verification. The rereview message can supply the new target without a separate repository artifact. Ordinary rereview does not require an intermediate disposition.

### Report the outcome and await human direction

Repeat as needed until the returned reviews are clean or the human determines that the accumulated review is sufficient for the stated gate. When a review cycle is clean, report that result and await human direction on further review or task closure. Do not present closure as the expected next step merely because one reviewer has no remaining findings.

When findings require investigation, correction, scope judgment, or an explicit review-gate conclusion, the implementing agent records one final [disposition](#review-disposition) for the assignment. A separate disposition may be omitted when a findings record reports no actionable findings and the active task record can unambiguously preserve the human's review-gate conclusion.

<a id="review-records"></a>
## Review records

Store durable independent-review records under [`records/reviews/`](../records/reviews/) in the implementation worktree being reviewed. Group a review series under a directory named for its governing plan when one exists, or for its task otherwise:

```text
records/reviews/<plan-or-task-slug>/
```

The directory is the **review series** for that plan or task. Normally derive the series slug from the governing plan's filename stem, omitting a generic suffix such as `-plan` when the remaining name is unambiguous, or from the task-record slug when no plan applies. Shorten it further only when that improves readability without creating ambiguity.

Use filenames that make each role apparent without opening the file:

```text
YYYY-MM-DD-<review-name>-handoff.md
YYYY-MM-DD-<review-name>-round-1-findings.md
YYYY-MM-DD-<review-name>-round-2-<reviewer>-findings.md
YYYY-MM-DD-<review-name>-disposition.md
```

Use and adapt the [handoff](templates/review-handoff.md), [findings](templates/review-findings.md), and [disposition](templates/review-disposition.md) templates. Replace their bracketed drafting prompts and omit optional metadata that has no value. The templates provide the record shape. The requirements and lifecycle in this document still apply.

Begin each file with `Record type: handoff`, `Record type: findings`, or `Record type: disposition`. Use the handoff's review name across its findings and disposition files. Distinguish successive findings files by round and, when useful, reviewer.

These conventions apply to new review records. Preserve existing historical records and links rather than renaming them to match the newer layout.

<a id="recording-findings"></a>
### Recording findings

Each findings record should identify the reviewer, the handoff followed, the round, the exact commit and scope actually reviewed, the review method, verification performed, actionable findings, relevant non-defect observations, unverified areas or residual limits, and the reviewer's recommendation about the stated gate. After the first round, it should also identify the prior findings, prior reviewed target, and the corrections or other changes presented for further review.

Preserve returned findings as authored. When the implementing agent creates the record, use the filename pattern specified in the handoff and add repository metadata in this form:

```text
Record type: findings
Received: YYYY-MM-DD
Reviewer:
Handoff:
Round:
Reviewed target:
Prior findings:
Prior reviewed target:
```

Omit `Prior findings` and `Prior reviewed target` in the first round.

#### Findings supplied by the human

After the metadata, add a `## Returned findings` section and include the human-supplied review text verbatim. The metadata and section wrapper are repository-authored. The returned text remains reviewer-authored. Do not edit or intersperse the returned text with the implementing agent's interpretation, disagreement, correction, or outcome. Put those in a disposition. If a necessary redaction or normalization prevents verbatim preservation, disclose it explicitly rather than silently changing the report.

#### Findings retrieved from an external system

When the human requests retrieval, use the system's API or command-line client to retrieve every component within the stated review scope, including overall review text, file or line annotations, and relevant conversation comments. Follow pagination and identify the external review, comment, and annotation records through stable links or identifiers. For a GitHub or Copilot pull-request review, use `gh` to retrieve the complete review rather than relying on the pull-request summary displayed in one view.

Assemble the retrieved components into a findings record under a clearly marked `## Retrieved findings` section. Preserve each source component's text and distinguish it with minimal repository-authored labels identifying its kind, author, location, and external link or identifier. Do not silently summarize, combine, reorder in a misleading way, or omit components. State the retrieval method and scope, and disclose unavailable components, filtering, redaction, normalization, or uncertainty about completeness. Interpretation and disposition remain separate from the retrieved findings.

A pull-request review or external review system may be the transport for a review, but it does not replace durable repository evidence. The findings record may link to detailed external comments while preserving enough context and conclusions for the repository record to remain intelligible.

<a id="review-disposition"></a>
### Recording the disposition

Link the disposition to the handoff and every findings record for the assignment. Summarize the corrections and verification between rounds.

For each actionable finding, record whether it was accepted, rejected, deferred, or requires human direction, together with the basis for that judgment. Identify resulting correction commits and verification.

Conclude the disposition by recording the rounds and stating whether the human determined that the review gate is satisfied, further review is required, or other human direction is required.
