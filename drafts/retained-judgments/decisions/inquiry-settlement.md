# Inquiry settlement and equivalent renewal

Status: in preparation
Decided: pending
Arising from: [Maintenance and revision of retained judgments](../plans/retained-judgments.md)
Scope: Local obligations, dependency routes, confirmation, renewal and historical causes
Supersedes:

- [Inherited contract disposition](association-organization-and-exposure.md#inherited-contract-disposition), deferral of cause clearance after qualified reassessment, by [Inquiry settlement and equivalent renewal](#renewal).
- [Answer identity and request reuse](qualified-answers-over-contributions.md#answer-identity-and-request-reuse), success by reference alone without complete reassessment and the deferral of downstream clearance, by [Inquiry settlement and equivalent renewal](#renewal).
- [Selection and change](publication-dependencies.md#selection-and-change), support through displaced entries, their operation grounds or any standing alternative, by [Inquiry settlement and equivalent renewal](#displaced-support).
- [Selection and change](publication-dependencies.md#selection-and-change) and [Status and disclosure](publication-dependencies.md#status-and-disclosure), the competing-entry cases and sufficiency of publication changes alone to describe present work, by [Inquiry settlement and equivalent renewal](#status).
- [Timing by route](publication-dependencies.md#timing-by-route), the availability of a previously displaced selection as current support at acquisition or publication, preserving prior receipt timing, by [Inquiry settlement and equivalent renewal](#displaced-support).
- [Timing by route](publication-dependencies.md#timing-by-route), [Continuing production](publication-dependencies.md#continuing-production), [Establishment in an empty attribute catalogue](publication-dependencies.md#establishment-in-an-empty-attribute-catalogue) and [Joint revision](publication-dependencies.md#joint-revision), examples presuming intermediate judgments, automatic catalogue support or joint revision across maintainers, retaining the timing rule on actual supporting routes, by [Inquiry settlement and equivalent renewal](#catalogue-timing).
- [Status and disclosure](publication-dependencies.md#status-and-disclosure), the absence of discharge and equivalent renewal from derived status, by [Inquiry settlement and equivalent renewal](#renewal).
- [Role of displacement grounds](displacement-grounds.md#role-of-displacement-grounds), the whole decision on delivery of displacement grounds, by [Inquiry settlement and equivalent renewal](#displaced-support).

## Context

A judgment may have been acquired after its source was flagged. Nothing
need have changed since acquisition, yet the source may still need work.
Conversely a new examination can settle earlier concerns without changing
what a consumer relied on. Preserve the history of changes and derive work
from the current basis. Extending the time window for change causes would
misdescribe what the investigator saw and still miss obligations on other
attributes of the same maintainer.

<a id="status"></a>
## One answer about outstanding work

**Inquiry settlement** answers whether work remains under these rules.
It gives no guarantee of truth, exhaustiveness or discovery of every
relevant lead. A [settled application plan](../core-concepts.md)
means request resolution succeeded. The resulting evaluation can return
a qualified Projection while its inquiry remains unsettled. Preserve
the [resolution result](lens-application-and-request-outcomes.md#return-unsettled-applications-as-resolution-results)
for actual resolution failure.

Report **settled** or **unsettled** for the inquiry. Show separately
what requires its own attention and what depends on work elsewhere.
Reserve `needs-reassessment` for local reassessment work. Identify a
missing initial assessment explicitly. A propagated warning alone is
insufficient reason to execute the reader. Recheck after renewing its
inputs. Callers get one answer with reasons and routes.

### Changes and supporting obligations

Keep [the information model’s timing by route](publication-dependencies.md#timing-by-route).
For delivered support, measure changes from capture. Start a dependency
established solely by reference at publication. Disclose earlier changes
as context. Account for exact knowledge before publication, earlier
accepted actions of the same continuing execution and its own publication
on their direct routes only.
Neither a peer in the pool nor a later execution inherits that exemption.
Apply timing before deduplication. A known event supplies no replacement
evidence. Preserve indirect routes.

<a id="catalogue-timing"></a>
Suppose B and C each acquired E's catalogue as evidence. C published c
and B acquired c as settled support. B establishes a new attribute K on
E with its judgment b.
B accounts for K directly. The route through c to C's earlier catalogue
still carries K. B can publish successfully yet be unsettled. Its waiting
parent receives the nested request report but cannot acquire b as
support. An authorized caller can run C and check whether renewal
settles B. If B received
only C's follow-up option, C still has the cause but B has no route to
it through the option. If C only browsed the catalogue, K has no route
through c in the first place.

<a id="local-work"></a>
### Local work and inherited obligations

Derive **unsettled** as the smallest set closed under two rules.

1. **Local.** Include every inquiry missing a complete assessment or
   with an unmet contract, an applicable outstanding advisory addressed
   to its work or an outstanding change on a direct route. Check the
   shared basis, every attribute assessment, standing entries and specified
   dependencies. Direct changes include revised values, changed membership
   and loss of eligibility as support. Preserve [the timing of
   displacement](#displaced-support).
2. **Inherited.** Include every inquiry with an applicable supporting
   dependency on an unsettled inquiry. Requiring a single member as
   support requires settlement of its maintainer's entire responsibility
   set. A cause reaching the reader only through that inquiry's current
   supporting basis remains visible in the information model’s change history. It creates
   no additional local obligation merely by propagating.

Classify routes before combining them. Consider the [assessment chain](../plans/retained-judgments.md#worked-case).
An Architectural Survey A relied on a catalogue. A new visible attribute
K changes it. Organizing Focus F used A's account a₀ in definition D,
and Node Characterization N used D in an assignment.
K reaches all three judgments through the information model’s propagation. The table
assumes no independent obligations and shows what the caller should do.

| State | Local work | Unsettled through support alone |
| --- | --- | --- |
| K changes A's supporting catalogue | A | F through A, N through F |
| A confirms and eligible renewal succeeds | None | None |
| A instead revises the account F used and settles | F, because its input changed | N through F |
| F confirms D on fresh evidence, cites a₁ in place of a₀ and N can renew | None | None |
| F instead revises D and settles | N, because its assignment uses the earlier D | None |

If F also relied directly on the catalogue, that route survives A's
confirmation. If a settled source cannot renew a consumer's input because
its supporting role changed, the consumer has local work. Never infer
that the consumer is settled solely because the source is now settled.

Keep one authoritative inquiry status derived from both rules. Expose
origins, immediate routes, responsible inquiries and outstanding local
work sufficiently to choose the next explicit step, subject to disclosure
limits. Preserve entry standing, producing-context and membership or
other current-reference causes separately. A disclosure restriction does
not erase an obligation.

For example, when F maintains D and Y in the [trial](../plans/retained-judgments.md#worked-case),
an advisory against Y makes F and N unsettled. F has the advisory. N has
only the route through F. If F confirms D and resolves the objection,
that route clears without a new execution of N.

<a id="displaced-support"></a>
#### Did the reader acquire support before displacement?

A withdraws a₀ and settles on a different basis. Consider B's assessment
in each order, holding other routes fixed.

| Order | Consequence |
| --- | --- |
| B acquired a₀ as current evidence and published before withdrawal | Withdrawal gives B local work. Preserve its original exposure, applicable causes and timing. A reader relying on B inherits the obligation. B still needs reassessment when A settles. |
| B first receives a₀ after withdrawal | B can examine a₀ and its withdrawal grounds. Neither creates a supporting route. Later changes confined to their former bases give B no work. |
| B received support before withdrawal and is still running | [Recheck before continuing](assessment-execution.md#refresh). Preserve the earlier receipt and account for the change. |

A later historical reading cannot cancel an earlier supporting acquisition.
Apply the same distinction to supersession. Preserve the information model’s history of
causes on earlier judgments. Changes confined to displaced history alone
give the maintainer no work.

**One explanation in two roles.** A withdraws “Retries are safe” because
retrying might charge a customer twice. That risk also explains its
current assessment of the concern as empty. B can inspect the withdrawal
to explain why A acted. If B acquires the current assessment as support,
its judgment depends on those current grounds within their qualifications.
A revision of the grounds affects B even if the value stays empty, just
as it would for an unchanged populated value. An equivalent confirmation
can renew the dependency. Once A no longer maintains that explanation,
B must independently establish any claim about double charging it endorses.

#### Cycles

Test the least fixed point defensively on a graph where A and B depend
on each other. With no origin both are settled, an advisory to A makes
both unsettled, and removing the last origin clears both. Every derived
route must remain traceable to an origin. This graph is a status test.
Ordinary acquisition cannot construct that mutual justification. Once
G relies on F, F receives G's dependent judgment only as guidance.
Use independent evidence or report a block. Check circular execution
requests separately against the active chain.

<a id="renewal"></a>
### Confirmation and equivalent dependency renewal

Confirmation preserves the value, qualifications and grounds and
establishes support afresh. Apply this to empty and populated assessments,
including collection membership. Confirm by referring to the exact prior
assessment and existing grounds. Supply no replacement grounds. Explain
the confirmation in the Execution Record. If the grounds offered to
consumers change, revise the judgment even if the value is unchanged.
This requires supersession for a changed entry and a revised assessment
without a synthetic entry for an empty value.

When confirming an entry, identify the exact standing use. Preserve typed
data, explicit [referents](evidence-and-guidance.md#referents), selected membership and roles,
interpretation groupings, scope and guarantees. Changing a substantive
reference or qualification requires revision even if the words stay the same.

**Confirmation by reference covers what the investigator reviewed.**
Require delivery of the citations and their precise attribution to
findings and grounds. The investigator can confirm them together without
restating each one, specifying any additions, removals or replacements.
Never carry forward an unseen citation. Even if F acquired S independently,
F must see that the previous assessment cited S for D before confirming
D by reference. Conversely, seeing that attribution alone cannot
establish receipt of S. Validate every resulting citation under the
[fresh delivery or local reaffirmation rules](evidence-and-guidance.md#citations).
Return a missing source for bounded repair. The investigator can acquire
it if still eligible, replace the citation or explicitly remove it.
Removal cannot excuse missing support, erase an acquisition or bypass
a required refresh. A citation change alone requires neither supersession nor
reassessment by readers. Preserve the original producer, earlier bases
and receipts.

For a consumer of a confirmed source, compare the same attribute,
selected value, referents, relevant membership, grounds, qualifications,
scope and guarantees across both assessments. Check continued eligibility
on the new basis, including downstream paths. Exclude citations from
this equivalence check. Check intervening events independently. An
addition followed by withdrawal still matters to a reader of the set.

When equivalence is established mechanically, link the existing consumer
input to the renewed basis. Apply this to exposure and specified
dependencies, on demand and at startup, for active and retained consumers.
Renewing a dependency on a current value preserves the original receipt.
Keep exact historical captures on their recorded bases.

Recompute applicable obligations through all dependent routes. Resolve
only the concerns discharged by that renewal. Preserve unrelated causes,
changes in set membership, direct exposures and advisories. If the role
becomes guidance only, or equivalence cannot be shown, the consumer
cannot rely on renewal. For completed consumers derive outstanding work.
For active consumers [check for a usable refresh](assessment-execution.md#refresh).
No confirmation by expectation, prose similarity or
recomputation alone. Never record a fictitious delivery, execution or
change of answer membership.

For example, A originally examined E and F and cited only E. A confirms
on E and S. B's eligible dependency can follow the confirmation without
another run. Later changes to S can reach B through A. Changes confined
to F lose that route. The same renewal is possible if A originally
cited F and now cites S instead. B's original receipt still shows
what it saw.
If B acquired F separately, that input retains its own consequences.

## Transition and conformance

The current propagation and warning mechanisms do not derive outstanding work from maintained assessments or renew equivalent support. Follow the [implementation and verification sequence](../plans/retained-judgments.md#delivery). Until the supported contracts switch together, keep these changes confined to isolated trials and describe production behavior under the earlier contracts. Verify conformance before advertising the new behavior.
