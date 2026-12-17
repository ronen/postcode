Record type: disposition
Date: 2026-12-17
Task: [Information model and dependency tracking](../../tasks/2026-12-17-information-model.md)
Handoff: [Discover and deliver](2026-12-17-discover-and-deliver-handoff.md)
Findings: [Round 1](2026-12-17-discover-and-deliver-round-1-findings.md), [round 2](2026-12-17-discover-and-deliver-round-2-findings.md)

# Discover and deliver

## Findings and dispositions

1. Accepted. When an oversized contribution was the fixed object, a
   participant could neither discover all its parts nor recover metadata,
   withdrawals or definitions for examination. Ordinary metadata recovery
   introduced a spurious inherited cause. Bounded part requests now
   preserve the examination role and refuse expansion outside that owner.
   A separate ordinary read retains its supporting effect.
2. Accepted. Two implementations of the publication boundary risked
   disagreement about the applicable inputs. Status now consumes the
   same publication inputs as the audit.
3. Accepted. The ledger retained every frozen catalogue and inventory.
   Open productions now own continuations and release them on close.
   Equivalent visible populations retain the same identity.
4. Accepted. Paged inventory totals count visible entries. Only the
   unpaged response reports Domain exclusions in `withheld`.

## Corrections and verification

`2a708a9b` corrected all four findings. Type checking, build, diff checks,
159 focused tests and 648 offline tests passed. The [delivery audit](../../validation/information-model/discover-and-deliver.md)
records the measurement, corrected expectations and limits. An individual
address too large for the response is marked omitted, preserving access
to subsequent pages. An access refusal supplies no recovery addresses.

## Review rounds

- Round 1 reviewed `13a4d33853585a4bba897469288c95ad8382415f`.
- Round 2 reviewed `2a708a9b83ebb5d46a59b87e5d6c33d96e07c907`.
  The reviewer independently confirmed the corrections with the full
  suite and probes of recovery, refusal and paging. No new findings.

## Gate conclusion

The human confirmed the accumulated review was sufficient and directed
implementation to proceed. The discovery and delivery gate is satisfied.
The task remains active. The next review covers timing and propagation,
including the surviving indirect route for a producer's own change.
