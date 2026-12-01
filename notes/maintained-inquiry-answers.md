# Maintained inquiry answers

Exploratory discussion, 2026-12-01. This note records a candidate change, not an adopted decision or implementation authorization. It accompanies the [reconsideration planning handoff](reconsideration.md). The current association and answer contracts remain governing.

## Motivation

The idea arose while considering cycles in which two investigations alternately change the result of a third. Each change can prompt further reassessment and another replacement, leaving no settled final result; where processing stops may determine which answer stands. Whether this occurs in practice is not yet established.

The proposal is to give each inquiry responsibility for maintaining its answer: other investigations contribute challenges and proposed replacements, which are considered together at a resolution boundary. This does not eliminate reassessment loops. Its broader architectural question is whether integration belongs at the source inquiry, rather than retaining independent answers and unifying them downstream in page composition. That is a different principle to evaluate, not an established improvement or a change justified solely by reconsideration scheduling.

## Current model and governing context

PostCode retains immutable contributions and organizes their content through qualified additions, supersessions and withdrawals. A qualified investigation may change another inquiry's answer by explicitly displacing its result designation. Independent designations may remain simultaneously standing; recency alone does not select a winner. Result membership and actual producer exposure carry reconsideration concerns through subsequent work. These choices preserve partial and conflicting accounts without requiring one reconciled architectural model.

Relevant governing context:

- [Association organization and exposure](../docs/decisions/association-organization-and-exposure.md): exact uses, displacement, competing declarations, exposure and cause-bearing reconsideration.
- [Qualified answers over contributions](../docs/decisions/qualified-answers-over-contributions.md): answer selection, alternatives, repeat requests and immutable answer identity.
- [Book organizing and account investigations](../docs/decisions/book-organizing-investigations.md): independently executable inquiries whose answers can also be contributed by other organizing investigations.

## Two architectural principles

The current model centers on **plural qualified accounts**: PostCode retains contributions and explicit changes to their standing without appointing one operation to reconcile every answer to an inquiry. Independent answers can remain current. This accommodates partial knowledge and legitimate differences of perspective without requiring an integrating assessment before the information becomes available.

The candidate model centers on **maintained inquiry answers**: an inquiry has an accountable current answer, and an authorized operation is responsible for integrating discoveries and objections into what that answer should now say. Producing a relevant claim and determining its standing as the inquiry's answer become distinct responsibilities. Discovering a problem does not automatically make the discovering investigation responsible for understanding and revising the whole affected answer.

The latter principle could provide a clearer place to integrate information, explain the disposition of objections and maintain a coherent response to a particular question. Consumers would receive a maintained answer rather than requiring downstream synthesis of independent standing designations. This is a potential benefit even when the user explicitly requests every investigation and no automatic reassessment occurs.

However, it places integration responsibility at the inquiry's source, where the current model does not require it. The resolver can become an interpretive bottleneck, impose its framing on legitimate alternatives, or produce an appearance of agreement that the evidence does not warrant. The current model's plurality is therefore not merely implementation complexity waiting to be removed.

The key test is whether a maintained answer can preserve disagreement intelligibly. For example, it could explicitly say that two accounts of a dependency disagree, refer to both, and explain their distinct scopes or unresolved grounds. That is one maintained answer without one reconciled factual claim. Requiring the resolver to select one claim and demote the other solely to satisfy answer cardinality would lose an important property of the existing design. A substantive synthesis would still require qualified analysis; the host cannot manufacture it through answer assembly.

The architectural choice is consequently about where integration responsibility belongs. One current designation is a possible expression of that choice, not its justification. Preserving multiple accounts inside an answer may move complexity into explicit qualified content rather than eliminate it, and that tradeoff should be assessed honestly.

### Relationship to proposed page composition

The proposed PAGE capability already assigns downstream unification to a qualified page-composition investigation. The [book-model note](book-model/model.md) describes acquiring all current answers to the underlying inquiry and producing one intelligible treatment, preserving sources, qualifications and disagreements. When there is one substantive answer, the composer can use its explanatory content directly. This is planned behavior, not a claim that page composition is already implemented.

Thus the comparison is not synthesis versus no synthesis, nor a choice between a unified account and leaving reconciliation to the human. It changes **when and where synthesis happens**:

- **Current model plus proposed PAGE:** retain multiple standing answers through the engine; compose their unified treatment at the page boundary. That treatment does not automatically supersede its inputs.
- **Maintained-answer model:** integrate competing contributions at the source inquiry's resolution boundary and retain the resulting answer for all consumers; page composition starts from that maintained answer.

Earlier integration could make the outcome reusable by later investigations and other consumers, not just by readers of a particular page. It could also avoid repeating the same reconciliation in several downstream treatments. Those are potential architectural benefits beyond reconsideration scheduling.

Conversely, later integration can use the page's book context to decide how to explain the alternatives. Moving it upstream imposes a maintenance obligation before any page necessarily needs that synthesis, and risks losing distinctions useful in a particular downstream context. Both approaches must retain the source material and make unresolved disagreement accessible. Page composition would still have work to do: orientation, contextual framing, additional detail and links do not disappear merely because an inquiry has one current answer.

The design should therefore compare an earlier, generally reusable maintained answer with later, context-sensitive composition. It should also decide how to avoid duplicating the same reconciliation in both places. PAGE's existing preservation of disagreement is evidence that a unified treatment need not assert one agreed factual conclusion; it does not by itself settle whether that treatment should become the inquiry's sole current answer.

## Candidate model

Other investigations would **contest** an inquiry's current result rather than directly changing it. A contest would retain the exact target, grounds and, optionally, a proposed replacement. It would raise a cause for reconsideration. Several contests could accumulate before reassessment.

At an explicit resolution boundary, an authorized investigation would consider a captured batch of contests and determine the inquiry's current answer. It could adopt a proposal, produce a different answer, retain the existing answer with grounds, or report that the issue remains unresolved. The details of these outcomes need design; none implies that merely running the investigation clears every concern.

Here, “the responsible investigation” means responsibility under an inquiry's contract. It cannot mean rerunning an immutable investigram or requiring the original agent instance to return. The inquiry has continuing identity; the new execution has its own provenance. How responsibility is assigned, including delegation to organizing investigations, remains open.

The proposed standing rule is **one current answer designation per inquiry**, with earlier answers retained. It does not mean one globally reconciled architectural model. Separate inquiries can provide different accounts, and one answer can explicitly present alternatives, uncertainty or an unresolved disagreement. “One current answer” describes organizational standing, not verified truth. Whether withdrawal can leave zero current answers also needs to be specified; cardinality alone must not force a fabricated answer.

Changing authority and changing answer cardinality are separable decisions. Most of the proposed coordination benefit comes from controlling when and by whom changes take effect. It should not automatically be attributed to eliminating multiple standing designations.

## Batching and a possible mechanical shortcut

Requiring another agent execution for every challenge has a real cost. Work that currently both discovers and installs a correction could become a discovery followed by a separate assessment.

One candidate optimization is to let a contest supply a complete replacement eligible for adoption under an explicit policy:

| Pending batch | Candidate handling |
| --- | --- |
| One eligible, complete replacement proposal | Adopt mechanically under delegated authority. |
| One objection without an eligible complete replacement | Invoke the responsible investigation. |
| Multiple contests | Invoke the responsible investigation to assess them together, regardless of individual readiness claims. |

This is not a confidence score or an “I'm sure” override. Eligibility would need a defined meaning: for example, an exact still-applicable target, a contract-compatible replacement and authorization for this adoption path. The complete policy is not settled. A proposal can become outdated before adoption, even if it is the only pending contest.

Mechanical adoption would preserve the proposing producer's provenance and record the host's adoption action separately. It must not fabricate an execution or endorsement by the responsible investigator, nor clear independent reconsideration causes. This shortcut is effectively deferred, conditional supersession; it need not replace the ledger's supersession primitive.

This is analogous to proposed PAGE's rule to use a single substantive answer directly rather than synthesize it again. The connection is particularly close because the current contribution mechanism lets an investigator explicitly replace an answer, not merely add a competing alternative. Today, such a replacement can leave one standing answer for PAGE to use directly, without a second investigator independently endorsing the replacement. Under the candidate model, a sole eligible replacement could reach a similar outcome through deferred adoption, while multiple contests would be assessed together at the resolution boundary.

The distinction is that PAGE consumes an answer whose standing has already been established; mechanical adoption establishes the replacement's standing. The incumbent answer does not count as a second pending contest merely because its historical content remains available. Its displacement would be authorized by the qualified replacement proposal and the adoption policy, not inferred from candidate count alone. This preserves the distinction between proposing a replacement and merely supplying an alternative or an objection.

The analogy provides a principled reason to consider the shortcut as continuity with the existing allocation of trust, rather than as a special exemption introduced only to save inference cost. In both cases, the host need not manufacture another synthesis when the eligible material already supplies the answer. Neither rule establishes that the sole candidate is correct, and adoption still needs the target, qualification, provenance and standing checks described above.

Batching means capturing the pending set at an explicit point. It does not require parallel agents or simultaneous arrival. Multiple discoveries during sequential work can accumulate before that point. A contest arriving afterward belongs to subsequent processing and must not be silently counted as addressed.

The shortcut remains a candidate policy, not a prerequisite for accepting the maintained-answer principle. Its eligibility should be designed alongside authority rather than treated as evidence of convergence. Batching and direct adoption can reduce assessment cost, but do not guarantee lower total inference cost.

## Diamond example and stopping behavior

Suppose A depends on B and C, and both B and C depend on D. A request reassesses this diamond.

1. D is assessed, producing or confirming D₁.
2. B is assessed using D₁. It discovers a problem and contests D₁, proposing D₂.
3. C is assessed. Depending on the scheduling policy, it may still use D₁ with its disclosed pending concern. It may produce another contest.
4. At a chosen boundary, D's responsible investigation considers the captured contests together, or the host adopts a sole eligible proposal.
5. A changed D can raise fresh concerns for B and C. Reassessment loops through affected judgments again while its execution bounds permit, or returns with unresolved concerns when a stopping condition is reached.

This example leaves the scheduling policy open; it does not require that C always use the older answer. It illustrates the opportunity to collect objections without each dependent immediately rewriting its prerequisite.

Contests **still require reassessment loops**: resolving an upstream batch can change the basis of downstream judgments, and reassessing those judgments can produce further contests. A reconsidered result may immediately need reconsideration because new information or another contest remains. A batch boundary does not require returning to the caller after one pass; subsequent passes can run within the same bounded request.

The hope is that the second pass is more likely to settle because the upstream resolution considered the accumulated objections together, rather than reacting to each independently. This is a hypothesis about the quality of reconciliation and the amount of repeated work, not a guarantee of convergence or a demonstrated performance benefit. New information, unresolved disagreements or incompatible proposals can still prolong the loop.

Both models therefore need stopping safeguards, including total execution bounds and detection of repeated relevant states, with remaining concerns reported when processing stops. Capturing contests into batches organizes the work; it does not itself bound the number of batches or make those safeguards unnecessary.

The current supersession model can also use bounded passes. A fair comparison must give it the same stopping discipline. The additional operational benefit to demonstrate is better control of upstream changes and their coordination, not merely that the new algorithm stops. This example tests consequences of the architectural choice; success here alone would not establish that maintained answers are the better principle for PostCode.

Previously addressed contests must remain historical evidence without automatically reflagging the new result. New or independent causes must remain active. Determining which causes an assessment addresses is necessary design work, not a consequence of selecting a single current answer.

### Emerging reconsideration approach without contests

The human reports that reconsideration planning is leaning toward allowing propagation to continue under the current model, with two stopping safeguards:

- Detect a return to an exact relevant state, including ping-ponging among retained values.
- Enforce total execution bounds even when no state repeats exactly.

If a cycle is detected or a bound is reached, report the reassessment as failed to settle or unresolved, with the applicable causes and history. Valid contributions already accepted remain retained; failure to reach a settled outcome does not invalidate them. Monitor whether looping actually arises and how costly it is, rather than assuming it will be a practical problem. This is the reported planning direction, not a new adopted rule or an implementation claim made by this note.

An exact-state comparison needs care: the same retained answer value can recur with different evidence, pending causes or addressed objections. Value equality alone does not establish that the relevant state has repeated. Conversely, an ever-growing history must not make meaningful cycle detection impossible merely because new records were appended. Defining the relevant state belongs to reconsideration design; this note does not prescribe its representation. Total execution bounds cover non-repeating sequences as well.

This approach weakens the reconsideration-specific case for changing the result mechanism. Contests are not established as necessary for workable reconsideration, and repeated work is a possible cost to observe rather than sufficient grounds for redesign. The architectural comparison remains maintained inquiry answers versus plural qualified accounts with downstream page composition. A scheduling benefit could support that choice, but should not drive it on its own.

## What should survive from association supersession

| Original consideration | Consequence for this proposal |
| --- | --- |
| Immutable evidence and exact history | Preserve old contents, designations, contests, grounds and resolution records. Do not rewrite the earlier analysis. |
| Granular changes to uses of content | A result-resolution policy should not silently withdraw unrelated Entity or Book associations. |
| Reusing unchanged content | A resolved answer can refer to existing content with its original provenance. No copying or fabricated exposure is needed. |
| Withdrawal without replacement | Specify how a responsible operation can conclude that no answer currently stands; do not force an invented replacement. |
| Qualified disagreement | Pending contests and unresolved alternatives must remain available. Choosing one organizational answer does not establish epistemic correctness. |
| Truthful exposure and membership | Record actual deliveries to producers. Adoption and answer assembly do not retrospectively imply that a producer saw a contest or replacement. |
| Cause-specific reconsideration | Preserve exact causes and distinguish addressed contests from independent or subsequent concerns. |
| Re-adoption is explicit | Retaining historical content must not automatically restore its standing. Resolution/adoption must record the new use. |

Existing inconsistency reports are not already this mechanism: they describe qualified disagreement without displacement. A contest additionally requests a change or assessment and has consequences for reconsideration and authorized resolution. Whether those concepts share representation is an implementation/design question, not an established equivalence.

## Benefits and costs

Potential benefits:

- Responsibility for integrating information into an inquiry's answer is explicit, independently of how investigations are scheduled.
- Producing a claim is separated from accepting it as the maintained answer, while retaining its evidence and provenance.
- A maintained answer can communicate the state of disagreement, so consumers need not reconstruct that state from separate designations.
- Integration that would otherwise happen in page composition becomes available at the source inquiry for reuse by other investigations and presentations.
- An investigation can discover objections anywhere without immediately changing an upstream answer while siblings are being assessed.
- A resolution boundary makes ownership of a change and the batch considered explicit.
- Multiple objections can be assessed together, potentially avoiding redundant or mutually conflicting revisions.
- A subsequent reassessment pass may be more likely to settle after a combined assessment of objections; this remains an untested hypothesis, not a loop-elimination property.
- One current answer makes ordinary selection easier to explain while retaining history and disagreement.
- The existing ledger can remain the historical mechanism beneath a more constrained result-changing policy.

Costs and risks:

- Contests introduce lifecycle and qualification questions: what is pending, what was addressed, and what remains unresolved?
- A responsible resolver becomes a bottleneck and may reject a valid objection. Authority is organizational, not proof of correctness.
- Maintaining an answer requires upstream synthesis that the current model can defer to page composition when needed. A single designation can conceal this cost without reducing the underlying interpretive difficulty, and some contextual synthesis may still be required downstream.
- The old answer may remain current while contested. Current standing must not conceal its unresolved limitations.
- Extra inference may be required, particularly for isolated discoveries. The mechanical shortcut adds eligibility and provenance rules of its own.
- Existing cross-inquiry contributions need an explicit disposition. Book organizers can currently supply answers to independently executable inquiries; assigning authority cannot accidentally remove this useful capability.
- Changing only Query results leaves Entity and Book association changes able to affect upstream understanding. The boundary must say which writes are controlled; restricting result changes alone does not contain every source of feedback.
- Removing multiple standing answers is a consequential semantic change. Some apparent alternatives may be genuinely distinct questions or scopes; forcing them together would recreate the reconciled-model problem.

## Likely implementation impact

If the principle is adopted, the initial estimate for a Query-result-focused implementation is a **medium-sized architectural feature**, suitable for a dedicated milestone and review, rather than a schema tweak. This is a qualitative estimate from the current implementation, not a line-count or elapsed-time estimate. Reusing machinery can reduce migration cost; that convenience does not decide the architectural choice.

The [ledger](../src/lib/contributions/ledger.ts) already treats result designations as associations. Its supersession operation could remain the final installation mechanism. The [declaration model](../src/lib/contributions/model.ts) and [outcome assessment](../src/lib/contributions/outcomes.ts) currently allow multiple designations; narrowing them requires deliberate contract and reporting changes, not merely changing the returned array to one element.

Likely work includes:

1. Contest representation, target validation, grounds and optional replacement content.
2. Authority and resolution rules, including existing cross-inquiry producers and first-answer creation.
3. Cause derivation, captured batches and records of what an assessment addressed.
4. Acceptance and outcome reporting for one current answer, unresolved contests and optional adoption.
5. Producer instructions, focused live trials, controlled lifecycle coverage and exact historical access tests.
6. New governing decisions with explicit supersession mappings and coordinated specification/architecture changes.

There may be less branching in answer selection and reconsideration coordination, but initially more total code. Immutable storage, granular associations, provenance, exposure and historical status remain necessary. Replacing all association supersession—including Entity and Book uses—would be a much larger change with no demonstrated need from this example.

## Provisional assessment, excluding reimplementation costs

The assistant's assessment in this discussion is a **moderate preference for maintained inquiry answers**, subject to the conditions below. This is a recommendation for consideration, not a human decision to adopt the proposal. It excludes reimplementation costs from the comparison, but includes continuing inference costs and the semantic tradeoffs of operating either model.

Three considerations support that preference:

1. **Integration becomes reusable.** Subsequent investigators can acquire the maintained answer, including its unresolved disagreements, without reconstructing the relationship among independently standing answers or depending on a page having been composed.
2. **Responsibility becomes explicit.** An investigation can discover a problem without assuming responsibility for revising every affected inquiry. It supplies the finding and grounds; an authorized resolution operation determines what the affected inquiry's answer should now say. That responsibility belongs to the inquiry's contract, not to the original agent as a privileged expert.
3. **The ordinary replacement case can remain inexpensive.** A sole eligible replacement can be adopted under the proposed policy, preserving much of the current trust model. A further interpretive assessment is needed when there is something to reconcile, rather than as mandatory endorsement of every replacement.

The PAGE connection tips this assessment toward the proposal. Qualified integration is already planned; the choice is partly where its result becomes available. Retaining an integrated answer at the inquiry makes it useful to investigations as well as page readers. This is a stronger rationale than introducing a resolver to manage reconsideration loops.

### Strongest argument for retaining the current model

**Integration is context-dependent.** Two accounts may emphasize different things for legitimate reasons. A downstream investigator or page composer may be better placed to combine them for its particular purpose than an upstream resolver maintaining a general answer. Keeping independently standing accounts postpones that framing decision until the consumer's needs are known.

An upstream resolver could flatten useful distinctions or impose its own framing. Preserving the originals and their exact provenance is necessary but does not fully remove this risk: consumers will naturally privilege the maintained answer, so omitted or subordinated distinctions may receive less attention even though they remain retrievable. The current model's plurality protects against this form of premature consolidation. That is a substantive architectural advantage, not just an argument against migration churn.

### Condition behind the preference

Resolution must be allowed to conclude that accounts are complementary, that particular claims conflict, or that the inquiry remains unresolved. Such an account can be a useful maintained answer without choosing one factual winner. It can refer to the original contributions without rewriting or homogenizing them; it must still disclose whatever request requirements remain unmet. PAGE continues to provide context-sensitive framing and explanation.

Under that interpretation, the proposal retains plural knowledge while maintaining an explicit account of how it bears on a particular inquiry. The preference rests on that clearer organization of responsibility and reuse. It would weaken substantially if resolution meant selecting one claim merely to satisfy single-answer cardinality, or if consumers could no longer meaningfully inspect the alternatives.

This assessment does not claim greater truthfulness, guaranteed convergence or demonstrated lower cost. It has shifted toward the new model because the discussion established the existing downstream integration responsibility and the continuity between direct use in PAGE and adoption of a sole replacement. The architectural choice remains open, with the strongest counterargument above to test rather than dismiss.

## Questions to settle and recommended next step

The proposal is a different architectural commitment to consider, not yet a demonstrated improvement or overall simplification. First ask: **should PostCode provide a maintained answer to each inquiry, even without automatic reconsideration, or should independent qualified answers remain equally standing unless explicitly displaced?** Compare ordinary discovery, differing perspectives, incomplete knowledge and manual requests for updated answers. Evaluate whether responsibility for integration helps without hiding uncertainty or making useful information depend on a resolver's availability.

If the maintained-answer principle is preferred, resolve:

- **Scope:** Query-result changes only, or other uses too? How are changes outside that boundary handled during reconsideration?
- **Authority:** Which contract authorizes initial answers, replacement and withdrawal? Can an organizer act for several inquiries? What happens if the responsible operation is unavailable?
- **Resolution semantics:** How are rejection, unchanged conclusions, partial assessment and unresolved disagreement retained? Which exact causes are addressed?
- **Pluralism:** How does a maintained answer expose legitimate alternatives without treating them as historical mistakes? When are different scopes separate inquiries rather than competing answers to one inquiry?
- **Page composition:** Which integration moves upstream, which remains specific to the page's context, and how do consumers access the underlying alternatives without repeating the same work?
- **Adoption eligibility:** What makes a sole proposal adoptable, and what invalidates that eligibility when its target or supporting information changes?
- **Visibility:** What does acquiring a contested answer deliver, and what actual exposure and subsequent causes result?
- **Existing alternatives:** How are already-standing competing designations treated during migration? No implicit newest-wins choice should settle them.

Then test the operational consequences through the diamond, a sole replacement, a sole incomplete objection, multiple contests, a late contest, and a result that still needs reconsideration after assessment. Include a case where a dependent changes an Entity association rather than a result. Compare each with the existing model using comparable stopping safeguards, including the emerging cycle-detection and total-execution-bound approach. Do not credit contests alone with boundedness that either model can provide.

The recommendation is to settle that architectural preference before authorizing mechanism changes. If maintained answers prove the better fit, a focused result-resolution policy over the existing ledger may limit implementation churn; keep the mechanical-adoption shortcut optional. If the only demonstrated benefit is easier reconsideration scheduling, retain the current principle and exercise bounded propagation with monitoring before deciding further changes are warranted. Neither the mechanism's youth nor the appeal of a simpler scheduler should decide between these two legitimate approaches.
