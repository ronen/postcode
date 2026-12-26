# Identity and standing in controlled Sessions

26 December 2026 · [Task](../../tasks/2026-12-26-retained-judgments.md) · [Slice 1](../../../docs/plans/retained-judgments.md#delivery) · Implementation `a9129837`

The ledger can reject competing or unauthorized entries before committing
the pool. A permitted revision leaves both the earlier selection and
the identities it names available. These observations concern registration
and standing only. The supported application still uses its earlier contracts.

## Exact history

In a separate controlled run using the Session and producers from the
[contribution helpers](../../../test/contribution-helpers.ts), a project
survey designated “Timeouts and recovery.” A peer registered for the same
project and tried to supersede that answer. Acceptance refused the peer
with “Only the maintaining inquiry can change this attribute”. The ledger
remained at position 3 with the earlier entry standing. A fresh invocation
of the survey superseded the entry at position 4 with “Recovery.” The
declared grounds were “Controlled scope.”

The first inspection still showed the original designation standing. A
second inspection of the same address showed it displaced and identified
the new declaration. The peer then examined both exact designations with
content. Its five receipts at position 4, all for fixed examination, were
the earlier use, its displacement declaration, the earlier item, the new
use and the new item. Its comparison item `difference` explicitly named
both designations. Exact reverse lookup on the earlier designation found
one match.

The following identifiers share the prefix
`session:11111111-1111-4111-8111-111111111111:`. Both declarations have
key `answer`. The test Session namespace repeats across isolated stores.
These identifiers refer only to this run.

| Selection | Record suffix |
| --- | --- |
| Maintainer | `query-result:423bb4e8e98ba70c4fc9a8008b5c83259f28302d9cf3f3cca810fa5e03051e16` |
| Earlier owner | `investigram:18913979e1c1e504fffd04ba32fd13b96c0910f4b7ccf771fe274d30c1f29ee0` |
| Successor owner | `investigram:6623977a6dde88cdf8ae2478dc593db0809ff92ae3df7a5bb7cdfce19e334da8` |
| First capture | `contribution-inspection-projection:1a3e392909414fb13b24d6ad7e926b05bdc39be8a4c39a6cc1a43a3316b3f98e` |
| Second capture | `contribution-inspection-projection:98854bde3332d06faeda17c96ff994bf4a95f2eaf106943d325de621ab826d77` |
| Comparison owner | `investigram:5440bd2913d3a1998ae700069579009bc866c32aff33b8260e3d1aefb03a82df` |

## Controls

The [ledger and selection tests](../../../test/retained-judgments.test.ts)
exercise these distinctions with qualified local content.

- The rejected mixed pool left both earlier registrations, no proposed
  Entity, no new definition and no owner. Reversing producer order gave
  the same result. Replaying the accepted naming submission after withdrawal
  recovered its receipt without re-establishing either name.
- A compatible move left the historical answer pointing at the original
  use. A second inquiry could neither move the use into its own concern
  nor authorize a move out of the first inquiry. Withdrawal of one collection
  member preserved the other. A required answer could not be withdrawn
  to an empty concern even with a null specialized contract.
- A bounded inclusive search found three permitted references and withheld
  two Book matches. Continuing the first page still returned the two
  remaining handles after a new match appeared. Recapture found four
  visible matches through the displaced selection and none through the
  replacement. The receipts recorded guidance. Direct item delivery
  distinguished owner references from item references.

The [dependency control](../../../test/dependencies.test.ts) used the
real compiler and an external module augmentation. Both collections for
one examined project owner were empty. The excluded owner had a separate
registration for those collections but no corresponding findings basis.
Its recognition basis contained the exact external-owner record. The
two tasks for each examined owner and the excluded owner's recognition
task all selected the same evaluation record. Swapping two delegated
grants failed. With the proper grant, withdrawal survived provider reuse.

## Controls added after the first review

The [first review](../../reviews/retained-judgments/2026-12-26-identity-and-standing-round-1-claude-findings.md)
identified four failures. Eight regression cases reproduced them before
the corrections. The ledger controls now check that refusal leaves no
registration or continuing production, that abandoning an organizer run
after a refused interim withdrawal preserves the required answer, and
that replacing a historical collection member cannot fork its standing
successor. An amendment naming both entries succeeded.

The [exports controls](../../../test/contribution-modules.test.ts) use
one barrel from a real TypeScript project with controlled expansion
outcomes. A full result and a partial subset left the full use standing
in either order. When the partial use stood first, a fresh selection of
that finding showed displacement while the earlier capture still showed
standing. A failed result before or after a full one had its own finding
and no use. A further case omitted the partial finding's claim from a
different full result. Both remained selectable and the partial use
stood. Repeating the second result added no production in any case.

The dependency control limited a pass to one of two recognition records.
The record was retained with no ordered coverage entry. The full pass
reused that record in a single ordered pair. Repeating both passes
preserved the entry and the production count.

With corrections `aead8a1b` and `29530019`, `npm run check` and all 784
tests in `npm test` passed on Node 26.13.0 with local listener access.

## Limits

The dependency selection describes the coverage of a retained pass. It
does not publish a complete assessment or settle an inquiry. These trials
used the real ledger, provider and application selection functions with
controlled producers. They did not exercise hosted instructions, a client
survey request, Book registration, advisory handling, complete review,
renewal or coordinated migration. No inference requests were made.
