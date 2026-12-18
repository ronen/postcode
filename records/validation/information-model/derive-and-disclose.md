# Deriving and disclosing causes at publication

2026-12-17 · [Active task](../../tasks/2026-12-17-information-model.md) ·
[Plan checkpoint](../../../docs/plans/information-model.md#derive-and-disclose)

## Evidence and interpretation

These controlled histories exercise [publication dependencies](../../../docs/decisions/publication-dependencies.md)
using the host's accepted declarations, registrations and receipts. The
[delivery audit](discover-and-deliver.md) describes startup, review,
bounded recovery and role assignment. A cause records an applicable
change. The comparisons establish neither reliance nor the usefulness
of interrupting a reader with a warning.

| Comparison | Observation and control |
| --- | --- |
| [Queue opinions](../../../test/publication-dependencies.test.ts) | A reader of A sees new C and the change to unseen B's support on a concern. An individual collection reader misses both. A standing inventory includes the change through B even beyond the first page. After removal A remains an exact judgment for its reader, while the inventory stops following it. History retains the removed address. |
| [Empty catalogue](../../../test/publication-dependencies.test.ts) | K survives through an independently acquired judgment even for the producer of K and a recipient of exact notice. A later acquisition discloses K as existing context. Refresh alone leaves the earlier route intact. Two simultaneous producers each see only the peer's establishment as a cause. |
| [Continuing organizer](../../../test/book-execution.test.ts) | A retains the later supersession. F and N have no direct warning for the producer's own revision. Acquiring C between A and F adds the route through C to both F and N. No delivery of the replacement appears. The same cutoff applies to an empty catalogue and later establishment. Other cases cover fresh execution, interruption, rollback and notice after publication. |
| [Joint revision](../../../test/contribution-exposure.test.ts) | Ordinary support for D1 preserves the effect of M1's displacement on the revising producer. Historical review alone supplies no such route. A separate supporting read restores it. D1's retained selection still identifies M1. |
| [Fixed inputs](../../../test/attribute-acquisition.test.ts) | Clarification supplies a state component and its enclosing model. Examination and examine-content use exact designations. Only additional context or an independent current-answer lookup carries displacement and a subsequent change to the selected producer's support. Decomposition compares whole and recovered parts with a separate metadata read. |
| [Page Situation](../../../test/book-organizing.test.ts) | Startup retains two answers or the qualified routes through a shared nested selection. Replacing the outer answer leaves the earlier fixed selection and recommendation intact. Requesting the replacement identifies a different question. |
| [Literal reuse](../../../test/publication-dependencies.test.ts) | A change to H's producer input remains inspectable on that producer. It leaves bare H, U, V, the answer including related options, and a literal reuse inspection unchanged. U's own support still affects through-U readers. Two answers of one declarer share a producing cause and only the one selecting the displaced entry has its membership cause. |
| [Typed references](../../../test/association-dependencies.test.ts) | Current references apply within a specified component, including nested and same-submission references. Historical links stay historical. The cycle and repeated diamonds retain one originating cause and distinct immediate routes. Reversing traversal with a new status instance yields equal status. |
| [Exports challenge](../../../test/contribution-modules.test.ts) | Establishing a runtime-registration concern affects the earlier catalogue. A later Entity reader can select that concern separately. Revision affects its readers and leaves the reserved value reader alone. A conflict between the reserved entry and revised account appears on both endpoints and in fresh exports support. Both remain standing. The original snapshot is unchanged. |
| [Restricted access](../../../test/book-foundation.test.ts) | An Architecture reader receives a bounded warning through an independent sibling of an organizer-supplied answer. The sibling stays unaffected. The notice names only the reader's own input, with no private change identity or grounds. A separate inventory reader gets a scope warning. Neither notice settles the hidden cause. |
| [Characterization](../../../test/book-execution.test.ts) | A later assignment C leaves exact A and B membership intact. The survey that selected individual assignments has no collection route. Adding the collection as support affects both survey outputs, including the other node. Direct startup lists A, B and two labels, delivers three supporting bodies, and records the prior answer for review. Its inventory carries C. A new covering answer separately affects the reader of the earlier answer. |
| [Tags and relationships](../../../test/book-foundation.test.ts) | A new definition reaches assignment and perspective through their exact selected definition. A later designation starts after that addition. Rename and final withdrawal leave identity and historical selection intact. An unread matching assignment's removal changes tag discovery. |
| [Dialog notices](../../../test/contribution-dialog.test.ts) | A supersession received before publication discloses the exact displacement and the new alternative as immediate routes. The receipt retains the routes. The notice supplies no replacement item. A later independent revision remains applicable. |

The shared inventory in the two-node survey warrants inspection of the
first node's completeness. The second node in this fixture has no specific
link to that assignment. The additional warning there illustrates the
cost of sharing exploratory inputs across one publication. Conversely,
individual acquisition misses a change to the set. The host cannot infer
a claim of completeness from the old selection. An input first read after
a change can already carry a cause even though the reader gets no new
warning. These distinctions matter when assessing the live trials.

## Mechanical comparison and limits

The [mechanical timing comparison](../../../test/publication-dependencies.test.ts)
uses a controlled organizing policy on a dynamic collection. The policy
selects a different previously retained item on the same attribute.
A, F and a later independent output are separate accepted mechanical
executions. The prospective N comparison supplies F's production identity
and combines F's receipts with the later acquisition for a read-only
pending-status calculation. The host permits continuing submissions for
organizers only. This tests the timing rule and the independent execution
control, without demonstrating a continuing mechanical provider.
The organizer comparison uses actual intermediate acceptance throughout.

Provider authorization remains as clarified in the [task](../../tasks/2026-12-17-information-model.md).
The exports comparisons keep unauthorized new replacement content excluded.
No new revision capability, inference or live provider trial was used.

## Method, cost and verification

[Status](../../../src/lib/contributions/status.ts) uses contribution status
version 9. [Traversal](../../../src/lib/contributions/association-causes.ts)
shares completed publication and membership calculations for one ledger
position. Pending receipts are evaluated afresh. The 29-use cyclic fixture
observed 58 displacement lookups for the entire first status pass,
including public standing reads. That bound concerns this fixture. It
does not bound the number of alternatives, changes or routes in a real
Session. Exact dialog notices bound the route list and retain the omitted
count. Client support retains full immediate routes and resolves the
original change. The contribution, projection, inspection, export, map,
dialog, hosted and trial presentation versions changed with these shapes.

On Node 26.11.0, `npm run check` and `npm run build` passed.
`node --test --test-concurrency=2 _build/test/*.test.js` passed 667 tests
with no skips, using loopback for authentication fixtures. The run emitted
the Node deprecation warning for `module.register()`. After that suite
started, two test-only changes added the continuing catalogue case and
strengthened the definition alternative assertions. The rebuilt Book
foundation and execution suites passed all 66 tests. Type checking and
the ten-file focused reproduction in the review handoff then passed
with 190 tests and no skips. The full suite was not repeated after those
test-only edits. Both edited trial scripts passed `node --check`.

The comparisons caught a missing inconsistency in fresh exports support
and a removal outside the returned tag page. Both have regression checks.
Earlier fixtures which intended to follow a judgment through bare text
now explicitly acquire the relevant entry. Separate literal controls
check that the removed inheritance stays absent. The integrated milestone
still needs the remaining adapter audit, authorized live comparisons and
independent review of the complete system.

## Round 1 corrections and comparisons

2026-12-18 · [Review findings](../../reviews/information-model/2026-12-18-derive-and-disclose-round-1-findings.md)

The reviewer ran all 668 tests on the original target. Three additional
regressions failed on that implementation before correction.

- [Dialog disclosure](../../../test/contribution-dialog.test.ts) acquires
  E and C based on E. E is withdrawn before another read of X based on E.
  X discloses the withdrawal. The next exchange now warns once through
  C. The published judgment retains that route. There is no direct
  warning through E and no new route through X.
- [Restricted routes](../../../test/book-foundation.test.ts) compares
  Book and Architecture reads of the same permitted change. The latter
  retains the public route and reports one withheld route without its
  private identity. A second case exercises a dialog notice. The initial
  fix produced a redundant restricted warning when notice removed the
  direct route. The corrected notice and receipt count the private route
  once. Its full derivation survives for authorized inspection.
  A separate offline probe extended the dialog case with 25 additional
  collection entries from a producer that acquired the same premise.
  Reading all 25 alongside the original entry and withdrawal grounds
  yielded 26 permitted routes and one private route. The notice and its
  receipt showed 24 routes, three omitted including one withheld, and
  no private identity. The subsequent exchange had no repeated notice.
  The 25 indirect public routes and one private route survived in status.
- [Cache recovery](../../../test/publication-dependencies.test.ts) injects
  an exception during lookup, retries the same publication at the same
  position and compares against a fresh calculation. Only completed
  traversals populate the shared cache. Delivery and derivation also use
  the same component applicability rule. Route types now live alongside
  receipt types.

### Displacement grounds

The [task clarification](../../tasks/2026-12-17-information-model.md#follow-ups)
preserves the existing delivery roles. The [controlled cases](../../../test/association-dependencies.test.ts)
use one collection member, isolating the explanation for displacement
from any concern-wide sensitivity. Both supersession and withdrawal
supply qualified grounds with an ordinary read of that displaced member.

| Reader | Effect of a later change to the displacing producer's support |
| --- | --- |
| Automatic grounds with a supporting read | One inherited route through the declaring investigram. A downstream reader can receive the same change through this reader's published judgment. |
| Historical review or fixed examination only | No route. Both the entry and grounds receipts have the original purpose. |
| Review or examination followed by separate support | The second acquisition establishes the inherited route. |
| Original entry followed by exact notice alone | No grounds receipt or inherited route. |
| Supporting read of both the displaced member and the producer's premise | Direct and inherited routes. Exact notice of the changed premise leaves the inherited route. |
| First read after that change | The grounds disclose the existing cause. No later-change warning starts from that disclosure. |

For supersession the replacement has an independent typed reference.
Changing that reference and then withdrawing the replacement leaves the
grounds-only path unaffected. Opening the replacement as a judgment
exposes both changes. Reading its body separately follows just the
current reference.

During integrated trials, trace warnings through automatically supplied
grounds separately from explicit reads of replacement entries and
collection or concern sensitivity. Compare the affected decision with
the displacing producer's actual inputs and the number of downstream
judgments reached. Record whether the changed input undermines the
reason for displacement or reflects unrelated exploration. Include
cases with no additional warning and measure the cost of checking
restricted inputs over long dialogs. The scripted comparisons establish
the paths only. No live trial has been run for this checkpoint.

### Verification after correction

On Node 26.11.0, `npm run check`, `npm run build` and
`git diff --check` passed. The full offline run passed 672 tests before
the grounds comparisons. With both comparisons and the separate body
control, `node --test --test-concurrency=2 _build/test/*.test.js` passed
all 674 tests with no skips. Authentication fixtures used loopback.
The edited trial runner passed `node --check`. Dialog version 39 and
wire version 19 distinguish the changed notice behavior and counts.
