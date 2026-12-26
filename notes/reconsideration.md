# RECONSIDER planning handoff for automatic settlement

A caller wants a settled assessment. Which inquiries must run, in what
order, and when can the request return? If work remains, the caller needs
to know what settled, what still needs attention and why the request stopped.

This interim handoff follows adoption of [REVISE](../docs/plans/retained-judgments.md#boundary).
Implementation and trial results are still to come. Use the adopted
decisions when revisiting the earlier combined proposal. The remaining
work is [automatic settlement](../docs/backlog.md#reconsider-investigrams-after-context-corrections).

## What REVISE supplies

- **The unit of reassessment.** A particular cause can prompt a request.
  The responsible inquiry reviews its entire responsibility set and
  establishes support afresh. A [concern](../docs/decisions/retained-attribute-maintenance.md#one-entry)
  has at most one standing entry, including an answer designation.
  Competing interpretations can appear within one qualified judgment.
  Collections retain independently revisable members. An assessed empty
  value can be settled. Exact displaced material remains available.
- **Which inputs need settlement.** [Fixed selections](../docs/decisions/evidence-and-guidance.md#assessment-selection)
  are guidance even when required. Resolve each requirement for current
  evidence separately and check it again after settlement. Ordinary
  [inventory discovery](../docs/decisions/evidence-and-guidance.md#inventories)
  is guidance. A judgment relying on catalogue coverage needs a supporting
  acquisition. Revisit earlier examples that assumed every addition
  affected everyone who browsed the catalogue.
- **Which inquiries need work.** [Inquiry status](../docs/decisions/inquiry-settlement.md#local-work)
  traces outstanding local obligations and the routes through which
  consumers depend on unsettled support. A change warning records history.
  A consumer unsettled only through a prerequisite may settle by
  [equivalent renewal](../docs/decisions/inquiry-settlement.md#renewal)
  without executing. Check again after each result. Independent
  obligations survive. A dependency cycle alone creates no obligation.
- **What a running caller can already receive.** REVISE covers renewal,
  inventory recapture and [delivery of changed, settled evidence](../docs/decisions/assessment-execution.md#refresh).
  It cannot use unsettled evidence while waiting for a prerequisite.
  The [failure cases](../docs/decisions/assessment-execution.md#failure)
  identify where coordinating further executions would be necessary.
  Use them to test what automatic settlement must do before startup,
  during execution and after publication.

## Decisions for planning

- **Initiation and authority.** How does a caller request settlement?
  How does the host obtain necessary work for initial and explicitly
  fresh evaluations, including on-demand evidence? A public follow-up
  may need an Architectural Survey that its client cannot request directly.
  Specify the authority, attribution and shared resource allowance for
  that work. A warning or inspection alone authorizes no execution.
- **Scheduling.** Compare discovering prerequisites depth first with
  scheduling known work bottom up. B and C both depend on D. When can
  both use one reassessment of D? What if B changes an input to D before
  C uses the result? Check for new dependencies and reconsider whether
  each waiting inquiry still needs to run.
- **Waiting and resumption.** What can a caller do when an optional
  acquisition fails? What must be settled and delivered before it can
  resume if support it already used changes? Distinguish a cycle in
  retained dependencies, circular justification and a request to run an
  inquiry already active in the call chain.
- **Advisory timing.** An investigator advises the maintainer of evidence
  it used. With [independent registration](../docs/decisions/reassessment-advisories.md#evaluation-with-advice),
  the sender must recheck support even before an evaluation requested in
  the same exchange. How can settlement and that request share work
  while respecting fresh intent and registering advice just once?
  With advice bundled into a valid assessment, publication succeeds
  first. Keep that result and check settlement afterwards. Can confirmation
  settle the sender by renewal? What if the recipient revises instead?
- **Stopping and reporting.** Bound repeated work within the shared
  budget. Preserve successful publications, exact inputs, costs and
  remaining obligations when the request cannot obtain settlement.
  Leave background work and automatically running other dependents
  outside the request.

## A case that tests termination

A depends on B. B acquired catalogue C as evidence for a claim about
coverage. A change to C gives B local work and leaves A unsettled through B.

1. A request for settled A first reassesses B against C₁. Suppose B
   revises the account A used, so A now needs to execute.
2. A uses B's revised account and establishes a visible attribute in
   its own publication. The [catalogue change](../docs/decisions/inquiry-settlement.md#catalogue-timing)
   to C₂ gives B fresh work. A published successfully and is unsettled again.
3. If B confirms on the next pass, eligible renewal can settle A.
   If B revises again, another execution of A could change C again.

The original dependency chain was acyclic. What bounds repeated passes?
At a stop, can the caller trace A's assessment to the version of B's
account it used and from there to the catalogue B examined? Can the
caller distinguish the concern addressed from the new one still
outstanding? Repeat with C supplied only for discovery to isolate
the effect of that dependency.

## What to bring back from REVISE implementation

Use the [bottom-up trial](../docs/plans/retained-judgments.md#worked-case)
to compare explicit sequencing with the proposed automatic behavior.
Record executions avoided by renewal, new work after publication, where a
caller lost progress and which observations still need real orchestration.
Identify any step supplied by a test substitute. Bring the
[trial evidence](../docs/plans/retained-judgments.md#live-book) and
[evaluation watchlist](evaluation-watchlist.md#retained-judgments) back
to this handoff after implementation.

If repeated acquisition for confirmation proves costly, compare the
savings from retaining a validated prior basis with the cost of checking
original receipts, eligibility, citations, cycles and growing dependencies.
Citations alone cannot reconstruct support. Keep fresh support as the
baseline for that comparison.
