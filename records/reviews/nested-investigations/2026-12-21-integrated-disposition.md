Record type: disposition
Date: 2026-12-21
Task: [Independent architectural authorship and nested investigations](../../tasks/2026-12-21-nested-investigations.md)
Handoff: [Independent architectural authorship and nested investigations](2026-12-21-integrated-handoff.md)

# Independent architectural authorship and nested investigations

## Findings and dispositions

Accepted all seven actionable findings.

- **Round 1, F1.** The live organizer disputed two items. An investigator
  reading either item could miss the dispute. `9dc4d0b6` delivers permitted
  report references with exact items, excerpts and direct members of an
  entry read without content. Architecture readers see a withholding
  indication for Book reports. Acquiring the comparison remains separate.
  Filing it leaves both answers standing and creates no warning.
- **Round 1, F2.** The host power log shows 19,610 seconds of sleep during
  a 19,614.5-second attempt. `c6ebeb5b` records sleep as the very likely
  cause, explains the elapsed-time risk and advises keeping the host awake.
  The clocks and allowances are unchanged.
- **Round 4, finding 1.** A scope limitation could be lost when an
  investigator opened a finding. `1665064f` attributes the reported
  inability to the submission that supplied the selected material,
  including excerpts and interim work. Producer prose stays out of the
  nested execution report.
- **Round 4, finding 2.** Accepted work could be unreachable without
  an answer designation. `1665064f` lets the caller page through visible
  item addresses from the reported production after receiving its report.
  Current answers still require a separate inventory read.
- **Round 4, finding 3.** An ordinary retry could inherit the original
  invocation's fresh flag and exhaust its tools on empty history.
  `5ed29f90` supplies the current request mode at startup and dispatch
  while preserving access to prior answers.
- **Round 4, finding 4.** Coercing a malformed subject kind could throw.
  `5ed29f90` checks its type first. An invalid request leaves registration
  untouched and the batch can continue.
- **Round 5, finding 1.** A failed dialog could hide an answer accepted
  earlier in the same execution. `ba91bca4` counts accepted designations
  and explicit returns when reporting the attempt and reconstructing it
  for reuse. A later failure remains visible with fulfillment unassessed.
  An unrelated standing answer cannot change the partial retention flag.

## Corrections and verification

After round 1, type checking and all 751 tests passed. Round 2 repeated
the dispute probes, checked the hosted reference encoding and confirmed
both corrections. Round 3 reported no open issues and called for human
judgment on cost and usefulness. The [assessment](../../validation/nested-investigations/README.md#review-decision)
records the decision to retain the adopted rules and the limits of the comparison.

A fresh review in round 4 found the acquisition, retry and validation
gaps. After correction, all 760 tests passed. A scripted Session also
recovered undesignated work through the hosted protocol on execution
and reuse. Round 5 confirmed all four corrections and isolated the interim
answer case in a controlled catalog that allowed Page
Situation to request Book Survey.

After round 5, `npm run check`, the build and all 765 tests passed with
no skips. The implementation run used
`node --test --test-concurrency=2 _build/test/*.test.js` so Node applied
the limit. Earlier runs with the option after the file arguments used
default concurrency. Round 6 independently passed the suite and all
12 combinations of interim publication and termination on execution
and reuse. The default nested target remains Architectural Survey.

The [Cockatiel trials](../../validation/nested-investigations/method.md)
used `aff8f07b`. Later delivery and reporting corrections were verified
offline. Whether organizers use the newly visible dispute references
and how the revised responses affect costs remain unmeasured. Before
introducing an Architecture destination with free-text parameters,
decide how to prevent them from carrying a Book author's lead. The
default and representative destinations use closed choices where they
accept parameters.

## Review rounds

| Findings | Reviewed target |
| --- | --- |
| [1, Claude](2026-12-21-integrated-round-1-claude-findings.md) | `4bc0a8dfdea5e0738c0298b318fbba6585512d14` |
| [2, Claude](2026-12-21-integrated-round-2-claude-findings.md) | `c6ebeb5bc9656f5f4784ff3d6eedf42369a5f344` |
| [3, Copilot](2026-12-21-integrated-round-3-copilot-findings.md) | `cc7dfc2b7ea8d02362223b127defa7b27e92e02f` |
| [4, Codex](2026-12-21-integrated-round-4-codex-findings.md) | `0f2ef158aaa5c2b9c521bf9c3146ce1ee8bb096c` |
| [5, Codex](2026-12-21-integrated-round-5-codex-findings.md) | `1665064fe8089b23223f6da9b8952761d7841552` |
| [6, Codex](2026-12-21-integrated-round-6-codex-findings.md) | `ba91bca425aeb70703ba959400577cce4a2e06d0` |

## Gate conclusion

The human confirmed that the final integrated review gate is satisfied
after six rounds. No actionable findings remain open.
