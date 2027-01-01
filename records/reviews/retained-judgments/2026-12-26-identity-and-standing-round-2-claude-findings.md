# Identity and standing before assessment publication: findings

Record type: findings
Received: 2026-12-26
Reviewer: Claude Opus 5.6 (Claude Code), the round-1 reviewer, continuing the session arranged by the human
Handoff: [Identity and standing before assessment publication](2026-12-26-identity-and-standing-handoff.md)
Round: 2
Reviewed target: `ea7c8240554e6c340f487bceccbad8608ced6d72` (corrections in `f289d7f842e9b30e0db7e888f0a7720f4549116a..ea7c8240554e6c340f487bceccbad8608ced6d72`)
Prior findings: [Round 1](2026-12-26-identity-and-standing-round-1-claude-findings.md)
Prior reviewed target: `c8cafb3def1ee823dce4a9e02ac10b5b3d0e9aa6`

## Returned findings

### Recommendation

**Proceed to slice 2, once the human has confirmed the export replacement rule
described below.** All four round-1 findings are corrected. I found no new
actionable defect.

### Corrections presented

`aead8a1b` corrects findings 1, 3 and 4. `29530019` corrects finding 2 and moves
the maintained method versions into `identity.ts`. `ea7c8240` updates the
architecture account and the validation record.

### Round-1 findings

| # | Result | Evidence |
| --- | --- | --- |
| 1. Refused organizer registration | Resolved | The page check now runs before `invoke`. My original sequence leaves position, registrations, establishments and questions unchanged. Registering a permitted account still works. |
| 2. Different provider outcome on an occupied concern | Resolved | Partial then full, full then partial, and failed then full all complete with at most one standing use. Each finding is retained. A partial dependency pass followed by a full one also completes. |
| 3. Interim publication | Resolved | `accept` refuses every intermediate submission in a maintained Session. The earlier required answer survives an abandoned run. |
| 4. Stale collection replacement | Resolved | A replacement must name any standing successor reached through supersession. This holds for collections, concerns and compatible moves. A withdrawal ends the chain, so re-adoption still works. |

A stale withdrawal is still accepted and changes no standing. Round 1 did not
ask for a change there.

### For human confirmation

**When may a provider replace its own standing use?** The correction adds a rule
in `organizingUse` ([`modules.ts`](../../../src/lib/contributions/modules.ts)).
A full exports result supersedes a standing partial one from the same method if
it includes every earlier claim. In all other cases an occupied concern keeps
its use, and the new finding is retained without one.

The rule is narrow, documented and tested, and I think it is reasonable. It
still deserves a deliberate yes, for two reasons.

- The [mechanical decision](../../../docs/decisions/retained-attribute-maintenance.md#mechanical)
  says the controlled partial-exports case "warrants no special ranking, selection
  or multiple-basis machinery". That passage discusses a partial result arriving
  after a full one. This rule covers the opposite order, and I read it as
  compatible. The task record shows no human direction on it.
- The rule looks at the finding and not at who placed the standing use. In a probe
  a delegated host policy deliberately re-established a partial use with its own
  qualification. The first full pass then replaced it automatically. The default
  host grants no such revisions, so this matters only if delegation is used.

### Observations that need no correction now

- A broader partial result does not replace a narrower one. With one claim standing,
  a two-claim partial result was retained without a use. Slice 2 assessments should
  make that newer finding visible to whoever reviews the concern.
- After a full exports use was withdrawn, repeating the same full pass did not restore
  it, as required. A new and different partial result did occupy the empty concern.
  This follows the documented rule, but slice 2 should decide whether a withdrawal
  with reasons ought to need more than that.
- The validation record says eight regression cases reproduced the failures. I count
  nine, and all nine failed on the pre-correction source.
- Three round-1 observations still apply to slice 2: per-subject outcomes for partial
  dependency passes, an explicit "unassessed" state in captures, and local resolution
  of referents.

### Engineering guidelines

The round-1 departure is resolved for the reproduced sequences: the evaluation and
its findings are now both retained. The shared `completedAvailable` predicate removes duplicated
checks. The temporary replacement grant is tied to one producer and exact entries,
and is released when acceptance ends or fails. I found no material departure.

### Method and verification performed

- Read the full correction diff and the affected acceptance, publication and
  selection code.
- `npm run check` passed. `npm test` passed all 784 tests on Node 26.13.0 with an
  unchanged checkout at the target. I used the installed dependencies and did not run
  `npm ci`.
- Built the pre-correction source with the new tests in a separate directory. The nine
  new tests failed there and the other 43 in those three files passed.
- Reran the round-1 probes, including the authority, rollback and restricted
  discovery checks. Those results were unchanged.
- Ran new controlled probes for successive partial results, a stopped pass, withdrawal
  followed by repeated and different passes, and the delegated case above. A policy
  producer without a grant was refused. Four organization request variants gave no
  concern more than one standing use, with or without maintenance.

### Not verified

- The round-1 limits still apply: no live inference, hosted instructions or
  application client path was exercised, and registration cost was not measured
  systematically.
- I did not see the installed provider produce a partial-then-full sequence unaided.
  The evidence for finding 2 rests on controlled outcomes.
- This round was done by the round-1 reviewer. It is independent of the implementer but
  is not a second independent opinion.

### Gate

The corrections satisfy this checkpoint from my side. Whether the gate is satisfied,
and whether the replacement rule stands, are for the human to decide.
