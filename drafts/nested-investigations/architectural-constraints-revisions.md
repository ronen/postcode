# Proposed revisions to docs/architectural-constraints.md

## Lifecycle terminology

Apply these units without changing permissions, identity, acceptance or reuse policy. Keep existing section anchors.

### Evaluation and failure

Replace the constraint beginning “Retain investigation-attempt failure/unavailability kind, code…”.

- Retain the kind, code and diagnostic for failure or unavailability with the affected execution or request and deliver them through attributed request reporting. Do not include attempt-only diagnostics in answer identity or replay them on exact presentation merely because no answer was supplied. Preserve selected content's qualifications and answer-relevant outcomes, including mechanical unavailable/partial distinctions. Apply the same separation to new and migrated investigation families. [[Attempt and answer outcomes](decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Replace the constraint beginning “Keep reusable investigation operations distinct…”.

- Keep reusable Investigations distinct from consuming Lenses. Request Evaluation selects compatible outcomes and coordinates missing work through producers. Distinguish its overall outcome from each Inquiry Execution Outcome. Reuse or refusal alone creates no execution. Projections consume materialized results. [[Operations and Lenses](decisions/common-analysis-contributions.md#production-and-execution)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

### Views and analysis boundary

Replace the constraint beginning “For the current eagerly retained…”.

- For the current eagerly retained Projection families, a supported exact-presentation request names a retained answer and arranges its fixed qualified content without subject reselection, Evaluation or acquisition of additional evidence. Preserve its selected analysis content, standing of selected entries and relevant request and execution outcomes as well as its captured program basis. An incompatible target or need for information outside that answer produces an explicit refusal, never silent fresh selection. Report current presentation separately from the retained answer's analysis outcome. References remain subject to the supported Session lifetime. Session invalidation does not itself invalidate a historical answer over its captured basis. The current lifecycle can make that answer unavailable. [[Exact retained presentation](decisions/qualified-answers-over-contributions.md#exact-presentation-and-references)] [[Outcome reporting](decisions/research-question-driven-observation.md#retained-presentation)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

### Session references and retained information

Replace the constraint beginning “Retain captured evidence and produced…”.

- Retain captured evidence and produced results without mutation by later analysis. Preserve their supporting inputs, method versions, qualifications, and relevant request and execution outcomes. Session membership alone does not establish their evidential basis. [[Accumulated results](decisions/transient-analysis-sessions.md#immutable-information-within-an-accumulating-session)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

### Book objects and qualified organization

Replace the constraint beginning “Keep book nodes, tags and…”.

- Keep book nodes, tags and relationship identities distinct from software Entities and Inquiries. Within a book, a registered inquiry determines at most one node. New answers and fresh executions preserve that identity. PageNodes require human-facing inquiries. AccountNodes require an eligible agent-facing inquiry (Architectural Survey or Organizing Focus) and organizing creation authority. Node Characterization cannot underlie one. [[Book objects](decisions/book-map-and-qualified-access.md#architecture-overview)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Investigation domain boundary

Replace the constraint beginning “Discover questions according to the…”.

- Discover registered Inquiries by Investigation under the Inquiry's resolved Domain, independently of who registered or answered it. Preserve unanswered inquiries. Registration alone neither evaluates the question nor supplies evidence for its suggested interpretation. [[Registered questions](decisions/investigation-audience-and-domain.md#investigation-discovery)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

## Behavioral changes and combined units

The Domain rules distinguish the contract from the resolved Inquiry. The new authority and dispatch checks are behavioral requirements.

### Evaluation and failure

Append to this section.

- Apply ordinary reuse after authorization and active-chain checks for nested requests. An explicit fresh request bypasses reuse for its target alone. Execution alone neither revises an answer nor clears a cause. Preserve separate retained access, including to active inquiries. [[Reuse](decisions/nested-evaluation-and-acquisition.md#reuse)]
- Distinguish refusal before dispatch, individual execution stops and shared exhaustion. Exhaustion of the shared budget stops the request and waiting callers without itself establishing a reusable failure at any level. Keep actual histories, charges, diagnostics, accepted work and earlier compatible reusable outcomes. Preserve existing reuse rules for individual limits and other outcomes. [[Stopping and reuse](decisions/shared-request-budgets-and-stopping.md#stops)]

### Investigation initiation and request attribution

Replace the constraint beginning “Distinguish the initiator of additional…”.

- Distinguish initiator and authorizing actor. Attribute request-scoped work to the explicit originating request and immediate caller. Enforce the parent's purpose, constraints and resource choices. Record trigger, target, mode, actual executions, reuse and stops, including refusals before execution. Preserve complete operational attribution with original generating parents and actual usage counted once, including failed work. Disclose missing measurements. [[Initiation](decisions/research-question-driven-observation.md#investigation-attribution)] [[Attribution](decisions/shared-request-budgets-and-stopping.md#attribution)]

Append to this section.

- At admission, require a shared ceiling if any work authorized by the request and captured capabilities can include an Investigation with a nonempty evaluation repertoire. Include possible prerequisites and unresolved choices. Run no investigations to determine applicability or size. Preserve existing safeguards for requests outside this scope. [[Shared budget](decisions/shared-request-budgets-and-stopping.md#budget)]
- For a covered request, fix the ceiling at admission and charge actual work from the outset, even without nested calls. Include prerequisites, coordination, repeated acquisition, reuse and repair across all levels. Bound host-only loops. Never reset, enlarge or trade dimensions of the allowance. Pause justified individual elapsed guards during nested work. Count shared elapsed time through waits once. Communicate remaining resources and applicable limits, including on resumption. [[Shared budget](decisions/shared-request-budgets-and-stopping.md#budget)]
- Within a shared budget, constrain each run by the remainder. After eligible reuse, allow refusal if a mandatory requirement demonstrably cannot fit. No estimated minimum or protected caller reserve applies. [[Dispatch](decisions/shared-request-budgets-and-stopping.md#dispatch)]
- Propagate cancellation and invalidation through the chain, preserve terminal cause and cleanup diagnostics, reject late work and finalize usage. [[Stopping and reuse](decisions/shared-request-budgets-and-stopping.md#stops)]

### Retained analysis contributions

Insert before “Amend exact entries by addition…”.

- Check authority for each actual producer, including in an atomic pool and through local references. Require its Domain for independently acquirable output, attribute establishment, entries, designations, declarations, grounds and each displacement target. An output contract cannot override this boundary. Reject unauthorized submissions atomically without partial retention. Preserve separately accepted work and narrower method and operation restrictions. [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

### Book objects and qualified organization

Insert before “Supply typed book-object identities and…”.

- Separate registration, requesting evaluation, acquisition, placement and authorship. Preserve direct and bundled unanswered Architectural Survey registration by either organizer and permitted Book contributions on Entities. Limit organizer supply and revision of account answers to Organizing Focus and Node Characterization. Preserve atomic first-answer establishment for the former and unanswered registration for the latter. Enforce the destination repertoire for new human-facing destinations while allowing existing outside-repertoire pages. [[Separate permissions](decisions/independent-architectural-authorship.md#permissions)] [[Destination authority](decisions/book-organizing-authority.md)]

### Investigation domain boundary

Replace the constraint beginning “Declare audience and resolve domain…”.

- Declare audience and a fixed or subject-dependent Domain on the Investigation. Resolve the particular Inquiry's Domain before reuse or execution. Classify independently acquirable content at acceptance by the producing Inquiry's Domain. For mechanical production without a registered inquiry use the acceptance contract. Preserve classification through designation, scoping, selection and projection. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)] [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

Replace the constraint beginning “Fix an attribute's Domain at…”.

- Fix an attribute's Domain at establishment under its acceptance contract. Require that Domain for every entry, declaration and grounds, including all displacement targets. Architecture producers alone may publish Architecture definitions and entries, including Architectural Survey answers and Entity associations. [[Attribute Domain](decisions/attributes-and-entries.md#domain-of-an-attribute)] [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

Replace the constraint beginning “Keep organizing judgments out of…”.

- Keep organizing judgments out of Architectural Survey accounts. Guide independent investigators to associate accounts with relevant Entities and identify explicit referents. Check contracts mechanically and evaluate judgment in trials. Preserve actual producer inputs, including on earlier organizer-authored work. [[Discovery and placement](decisions/independent-architectural-authorship.md#discovery)] [[Publication authority](decisions/independent-architectural-authorship.md#publication)]
- Indicate omitted Book metadata when filtering status, including inconsistency reports. Withhold restricted details without treating them as acquired. An inconsistency report alone neither displaces targets nor creates a cause or reconsideration warning. [[Disputed claims](decisions/independent-architectural-authorship.md#disputed-claims)]

### Investigating agent access

Add at the start of the section.

- Validate evaluation repertoires against available contracts and bindings in the captured configuration. Supply and enforce the caller's repertoire. Check parent purpose, subjects, resolved Domains and active Inquiry chain before reuse or dispatch. Architecture may request only Architecture. Book may request either Domain. Compare Inquiry identity across invocations. Refuse reentry even for fresh work and disclose the path and reason within access bounds. Enforce Domain access separately on every delivery, including diagnostics. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)]
- Coordinate nested work inside the public request. Suspend the caller and preserve its conversation. Give each new agentic execution a fresh dialog and its own delivery history. Resume when permitted after optional failure. Enforce host prerequisites and propagate defects and terminal stops. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)]
- Process batches in order. Check current state and limits at each step. Attribute first registration on admission to the calling execution and child work to the child. A declined request creates no registration, invocation, publication or reusable failure. Preserve capture positions, notices and independent effects. Count only dispatched information as delivered. [[Ordering](decisions/nested-evaluation-and-acquisition.md#ordering)] [[Changes while waiting](decisions/nested-evaluation-and-acquisition.md#changes)]
- Report nested refusal, reuse or execution within disclosure and delivery limits. Identify the original run for reused fulfillment and partial retention. Exclude substantive claims in any field and the current answer inventory, even addresses, counts or emptiness. Preserve full attributed reports separately. Acquire qualified material and inventories through ordinary routes, including bounded recovery. Track delivered inventory scopes even when empty. The report alone establishes no such dependency. [[Reports and acquisition](decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)]
