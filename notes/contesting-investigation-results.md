# Contesting investigation results

Exploratory discussion, 2026-12-01. This note describes a proposed capability and policy experiments, not an adopted decision or implementation authorization. The existing association and answer contracts remain governing.

## Motivation and proposal

An investigation may have grounds to question retained information without being able to construct an adequate replacement. A **contest** would let it retain that objection, its grounds and any proposed replacement for consideration by a responsible investigation.

The proposal is to introduce this expressive capability and experiment with policies governing its use. The capability does not itself prescribe a single architectural model. Two policy choices are central:

1. May investigators supersede another inquiry's answer directly, contest it, or choose either?
2. Under contest-only authority, may the responsible investigation retain multiple answers, or must it resolve them into one current answer?

These choices can produce different models from the same underlying capability. The aim is to evaluate their effect on the quality, qualifications, usefulness and cost of the resulting accounts, rather than choose a policy from intuition alone.

## Existing machinery

PostCode retains immutable contributions and organizes their content through qualified additions, supersessions and withdrawals. An investigation may explicitly displace another inquiry's result designation. Independent designations may remain simultaneously standing; recency alone does not select a winner. Exact history, qualifications, provenance and actual producer exposure remain available.

Relevant governing context:

- [Association organization and exposure](../docs/decisions/association-organization-and-exposure.md): exact uses, displacement, competing declarations, exposure and reconsideration causes.
- [Qualified answers over contributions](../docs/decisions/qualified-answers-over-contributions.md): answer selection, alternatives, repeat requests and immutable answer identity.
- [Book organizing and account investigations](../docs/decisions/book-organizing-investigations.md): independently executable inquiries whose answers can also be supplied by organizing investigations.

Contests supplement the association machinery. Resulting changes can still use supersession, addition or withdrawal; policy determines who may make those changes and under what conditions. The proposed experiments do not require replacing the general ledger mechanism.

## Contest capability

A contest would record an exact target, qualified grounds and, optionally, a proposed replacement. It would raise a cause for reconsideration without itself displacing the targeted use. Several contests could accumulate before an investigation considers them. Exact target scope needs design; this discussion centers on Query results and their designations rather than every Entity or Book association.

The responsible investigation would acquire the relevant information and contests, then record their disposition. Depending on the policy, it could adopt a replacement, produce different content, retain one or several answers with grounds, reject an objection, or report that it could not complete the assessment. Processing a contest does not establish the truth or completeness of the answer or clear unrelated concerns.

Responsibility belongs to an inquiry's contract, not to the original agent instance or immutable investigram. A later execution has its own provenance. How that responsibility is assigned, including delegation to organizing investigations, needs design.

Contests and dispositions need qualified grounds, exact historical access and truthful records of what producers received. Pending objections and unresolved limitations must remain visible. A contest can become outdated: for example, a direct supersession under the mixed policy may change the targeted answer before resolution. Applicability cannot be inferred merely from a pending flag.

Existing inconsistency reports describe qualified disagreement without displacement. A contest additionally requests consideration and has a disposition lifecycle. Whether these concepts share representation is a design question; they are not automatically equivalent.

## Policy choices

### Authority to change another inquiry's answer

| Policy | Available action | Potential advantage | Main cost or risk |
| --- | --- | --- | --- |
| Supersession-only | Existing qualified supersession; no contest operation | Direct corrections without another resolution step | An investigator may identify a problem it cannot responsibly repair. |
| Mixed | Direct supersession or contest | Expresses both complete corrections and grounded objections | Agents must choose appropriately; contests might become a way to defer work they could complete. |
| Contest-only | Contest; changes are made through authorized resolution | Explicit responsibility and the opportunity to consider objections together | Straightforward corrections may incur delay or another investigation. |

These are shorthand names for the relevant policy difference, not bans on all other contribution operations. Additions and retained qualified content remain available. The exact scope for withdrawals, re-adoption and other targets must be specified so that an alternate route does not silently defeat the authority policy.

The mixed policy could instruct agents to contest when they can substantiate a problem but cannot responsibly supply a replacement, and to supersede when they can supply one with adequate scope and grounds. Whether they use that distinction productively is a trial question. Contests can also contain complete replacement proposals; incompleteness is not intrinsic to the operation.

Contest-only does not mean that supersession disappears from the engine. It reserves the decision to change standing for the authorized resolution path.

### Answer cardinality under contest-only authority

The responsible investigation could operate under either of two policies:

- **Multiple answers permitted.** It may replace an answer, retain complementary or differently qualified answers, or leave conflicting answers standing with an explicit account of the unresolved disagreement. Keeping several answers is not by itself failure to process the contests.
- **One current answer required.** It must produce or retain a unified answer to the inquiry. That answer can describe competing interpretations, complementary accounts or unresolved disagreement and refer to their sources; a single designation must not imply a single agreed factual conclusion.

The single-answer policy would require explicit behavior when the investigation cannot produce an adequate unified answer. It must not invent a result or erase qualifications to satisfy cardinality. Likewise, a conclusion that no substantive answer is supportable needs honest reporting; neither policy should force fabricated findings. These cases belong in the contract and trials.

Authority and cardinality are separate choices. An exclusive resolver can maintain an answer set; a responsibility to consider objections does not logically require synthesis. Conversely, mandatory synthesis is a meaningful policy worth testing, not an automatic consequence of introducing contests.

### Where synthesis happens: relationship to PAGE

Proposed page composition already has a synthesis role. The [book-model note](book-model/model.md) describes acquiring current answers to an inquiry and producing one intelligible treatment, preserving sources, qualifications and disagreements. A single substantive answer can be used directly. This is proposed behavior, not a claim that PAGE is implemented.

Allowing multiple answers retains the option to unify them at the page boundary. Requiring one answer at contest resolution moves that integration upstream, where it can be reused by other investigations as well as page readers. PAGE still provides orientation, contextual framing, additional detail and connections.

The strongest argument for upstream integration is reusable understanding: later consumers receive an explicit treatment of how contributions fit together. It may reduce repeated synthesis and make responsibility for the inquiry's answer clearer.

The strongest counterargument is that **integration is context-dependent**. A page composer or subsequent investigator may be better placed to combine accounts for its purpose. An upstream synthesis can flatten useful distinctions or impose its framing. Retaining originals does not fully eliminate that risk because consumers will naturally privilege the unified answer.

Neither cardinality policy is inherently more truthful. Evaluate whether a unified answer preserves consequential disagreement and applicability, and whether the answer-set policy provides enough organization to make those distinctions usable. Merely putting several items inside one designation is not substantive synthesis. Any new synthesis remains qualified analysis, not mechanical answer assembly.

## Batching and optional direct adoption

Contests can be accumulated into a captured batch before resolution. Batching does not require parallel agents or simultaneous arrival; sequential investigations can contribute objections before the responsible operation considers them. Later contests must not be silently treated as part of a batch already addressed.

Requiring another interpretive execution for every contest has a real cost. A candidate optimization is to adopt a sole eligible complete replacement mechanically, while invoking the responsible investigation for an incomplete objection or several contests. Multiple contests would be considered together regardless of how confident any individual proposal sounds.

Eligibility would require an exact applicable target, a contract-compatible replacement and explicit adoption authority. A lone proposal is not inherently correct, and it may be outdated. Adoption preserves the proposing producer's provenance and records the host's action without fabricating an execution or endorsement by the responsible investigator. It does not clear unrelated concerns.

This is analogous to PAGE's direct use of a single answer. The current mechanism already permits an investigator to replace an answer, leaving one standing answer that PAGE can use without a second agent's endorsement. Deferred adoption can preserve much of that trust model while providing time to collect competing proposals. The distinction is that PAGE consumes established standing, whereas adoption changes standing.

The incumbent is not a second pending contest merely because its content remains retained. Its displacement must be authorized by the qualified proposal and policy, not inferred from candidate count alone. Nor does a sole proposal necessarily satisfy the single-answer policy if other answers remain standing: direct adoption must meet the selected cardinality contract or leave the case to the responsible investigation.

This optimization should be held constant or tested separately when comparing authority and cardinality policies. Otherwise its savings or failures could be mistaken for effects of the other choices.

## Benefits, risks and recommendation

The clearest potential benefit of contests is preserving a useful objection without requiring the investigator to overstate its ability to repair the answer. Explicit dispositions can make objections actionable and explain why they led to changes, were rejected or remain unresolved. Batching offers a way to consider several grounds together.

The strongest case for retaining supersession-only is that existing qualified corrections and alternatives may already work well. Another lifecycle could merely add delay, inference cost and opportunities to mishandle objections. That is a conclusion the baseline comparison could support, not something established by the absence of spontaneously reported contests.

Other risks include a resolver rejecting valid objections, agents using contests to avoid work, pending concerns being overlooked, or compulsory synthesis concealing distinctions. Book organizers already supply answers to independently executable inquiries, so restrictions on cross-inquiry changes need an explicit disposition for that capability.

The recommendation is to try a scoped contest capability and compare policies, without assuming either that restrictions are safer or that more choices are always better. Optimistic implementation is a way to learn, not a commitment to permanent adoption. It remains subject to the repository's planning and implementation authorization process.

## Evaluation approach

### Observability

Waiting for agents to spontaneously report a supported objection they cannot repair is not a reliable trigger. Without an instruction and a usable route, silence cannot distinguish no objection from one that was missed or suppressed. Agent instructions are part of the capability being evaluated.

A preliminary reporting-only experiment could collect affected references, grounds and reasons a replacement cannot be supplied, without assigning a contest lifecycle. It would be cheaper, but would not show how agents use a real operation or how subsequent investigations respond. The proposed approach is therefore to try the capability directly if a contained implementation is feasible.

Instructions should invite warranted objections, not demand one in every investigation. An agent's assertion that it cannot construct a replacement is evidence to assess, not proof: review whether that limit was reasonable given available information, acquisition options, scope and resources.

### Controlled policy comparisons

The A/B/C authority comparison and the cardinality comparison should isolate different effects:

| Configuration | Change authority | Resolution answer policy | Comparison |
| --- | --- | --- | --- |
| A | Supersession-only | Multiple answers permitted | Current-mechanism baseline. |
| B | Mixed | Multiple answers permitted | B versus A tests adding the option to contest. |
| C | Contest-only | Multiple answers permitted | C versus B tests requiring the resolution boundary. |
| D | Contest-only | One current answer required | D versus C tests mandatory synthesis independently of authority. |

Trial-scoped feature flags could select the agent instructions and contract validation for each policy while the ledger continues to support all four configurations. Varying instructions alone can test how agents use discretion. When a trial reserves displacement to a resolver or requires a single standing answer, validation should enforce that rule at the specified point, such as completion of resolution. If the evidence later supports adopting a policy permanently, the implementation can make it the ordinary contract and remove paths that are then unused, while preserving access to historical answers under their original semantics.

The trials can be staged rather than run as one large benchmark. The important point is not to compare contest-only with mandatory synthesis against mixed with multiple answers and attribute the whole difference to contesting.

Keep cases, initial retained state, source basis, requested work and total resource budgets comparable. Start each run from an equivalent independent state. Hold other parts of the resolution procedure and any direct-adoption policy constant, except where the tested policy necessarily changes them. Count all resolver work. Include some repeated runs to distinguish policy effects from agent variability; a small exploratory trial cannot establish a universal superiority rate.

### Cases

Use both ordinary investigations and deliberately chosen challenges:

- A supported objection without sufficient information or scope to construct a replacement.
- A straightforward correction with a complete replacement.
- Two conflicting proposed corrections.
- Complementary answers or apparent conflicts explained by differing applicability.
- A plausible but mistaken objection, including one already covered by existing qualifications.
- A proposal that becomes outdated before resolution.
- A disagreement that cannot responsibly be resolved to one factual conclusion, testing whether a unified answer preserves it intelligibly.

Controlled cases test the distinctions. Ordinary cases show whether agents discover and use them without being told which problem to find. Grounds should be checked against source material where possible; genuinely interpretive judgments need independent review with disagreements recorded.

### Outcome measures

Evaluate the whole resulting account and its limitations, not just polished final prose or the last designation.

| Dimension | Questions |
| --- | --- |
| Objection capture | Were useful concerns retained and brought to the relevant investigation's attention? |
| Substantive quality | Were supported corrections incorporated? Were valid claims, qualifications or applicability distinctions lost? |
| Disposition | Were mistaken or redundant objections rejected with adequate grounds? Was a straightforward repair unnecessarily deferred? |
| Uncertainty | Were unresolved disagreements visible without a false claim of settlement? |
| Organization and reuse | Could later investigators and page composition use the result without reconstructing avoidable relationships or losing context? |
| Traceability | Can a reader connect the outcome to its sources, objections and dispositions? |
| Cost | How much inference, delay and repeated work were required, including resolution and subsequent synthesis? |

An accurate unresolved objection can improve an account without producing a replacement. Fewer warnings, fewer standing answers, agent confidence and operation counts are not substitutes for quality. Under the single-answer policy, formally reaching one designation is a contract property, not evidence of better understanding.

Assess both **quality under comparable total resource budgets** and **cost to reach a comparably adequate result**. Where practical, review comparable artifacts without policy labels, retaining full traces for attribution and cost analysis. Do not hide tradeoffs among quality, uncertainty and expense behind an unjustified aggregate score.

Usage is diagnostic, not success. Contest-only makes contests necessary for covered proposed changes. High mixed-policy usage could reflect useful restraint or avoidance of responsible correction; low usage could reflect lack of need or ineffective instructions. Inspect the actual cases before drawing conclusions.

Possible outcomes include retaining supersession-only, keeping contests optional, requiring them while permitting multiple answers, or requiring both contests and a unified answer. Inconclusive results can justify further targeted trials. Different inquiry-family policies may be worth considering if evidence supports them, but need not be introduced speculatively.

## Implementation impact and open questions

Retained contests require lifecycle, delivery, disposition and policy support; they are more than a field or prompt addition. The [ledger](../src/lib/contributions/ledger.ts) already supports exact supersession and can remain the installation mechanism. The [declaration model](../src/lib/contributions/model.ts) and [outcome assessment](../src/lib/contributions/outcomes.ts) support multiple designations. A single-answer experiment would add a scoped policy and result contract, not require globally deleting that support.

Likely work includes exact contest targets and grounds, optional proposal content, delivery and cause handling, recorded dispositions, configurable authority and cardinality rules, producer instructions, live trials and controlled lifecycle checks. Source history and actual exposure must remain truthful under every configuration. Appropriate governing decisions are needed before the behavior is adopted. A useful size estimate depends on these boundaries; more useful behavior may still mean more code.

Questions to settle for a trial implementation:

- **Targets:** Which exact Query results, designations or content uses may be contested? How are Entity and Book associations distinguished?
- **Authority:** Which operation resolves a contest, and how are first answers, organizer-produced answers, withdrawal and re-adoption handled under each policy?
- **Lifecycle:** How are pending contests delivered, addressed, rejected, left unresolved or recognized as outdated? Which causes does each disposition address?
- **Single-answer contract:** What constitutes a unified answer, and what is retained and reported if synthesis is incomplete or no substantive answer is supportable?
- **Adoption:** Is direct adoption included in the initial trials, and what eligibility rules satisfy the chosen policy?
- **Trial scope:** Which cases, producer configuration, budgets and review procedure provide useful evidence without creating an open-ended benchmark project?

The proposal is the contest capability. Authority and cardinality are experimental policies over it, with the resulting models to be judged on their actual accounts and costs.
