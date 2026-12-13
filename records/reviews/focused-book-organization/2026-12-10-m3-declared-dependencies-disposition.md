# M3 declared association dependencies and membership propagation

Record type: disposition
Date: 2026-12-10
Task: [Focused book organization](../../tasks/2026-12-09-focused-book-organization.md)
Handoff: [M3 declared dependencies](2026-12-10-m3-declared-dependencies-handoff.md)

## Findings and dispositions

- [Round 1](2026-12-10-m3-declared-dependencies-round-1-findings.md) identified F1. Commit `8683a9c` delivers each displacing declaration and its qualified grounds with the dependent item. The obsolete item-disclosure field was removed. Type checking and all 604 tests passed. O1 was documented and tested. Reading through membership tracks subsequent displacement of that association, while a bare item read delivers its currently known dependency displacements. O2 and O3 required no changes.
- [Round 2](2026-12-10-m3-declared-dependencies-round-2-findings.md) confirmed F1 and the disclosure-field nit resolved, verified the reading-path behavior and raised no new findings. The reviewer passed 49 focused tests and reran both full-suite files affected by a concurrent worktree write with all 14 checks passing.
- [Round 3](2026-12-10-m3-declared-dependencies-round-3-copilot-findings.md) reported no open issues. Copilot left runtime verification and the dependency, timing and disclosure assessment to the planned gate, covered by the preceding rounds.

## Gate conclusion

The human authorized M4 after processing the clean Copilot review. M3 review is sufficient. M4 proceeds with the documented reading-path behavior.
