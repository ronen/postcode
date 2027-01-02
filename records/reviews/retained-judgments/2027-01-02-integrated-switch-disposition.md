Record type: disposition
Date: 2027-01-02
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Handoff: [Integrated review of the slice 4 switch](2027-01-02-integrated-switch-handoff.md)
Findings: [Round 1](2027-01-02-integrated-switch-round-1-claude-findings.md) and [Round 2](2027-01-02-integrated-switch-round-2-claude-findings.md)

# Integrated switch of slice 4

## Findings and dispositions

1. Accepted. `5de1584f` restores the identification format for searchable
   Entity names and checks lookup through the application. Tests use the
   production catalog to cover the shared assessment instructions.
2. Accepted. The human chose removal before slice 5. `1359940c` removes
   the alternative ledger, dialog and schema behavior. Standalone
   mechanisms use controlled maintenance contracts or provider policies.
   Continuing tests use those contracts. Tests of superseded permissions
   have been retired.
3. Accepted. `4fea0184` identifies unsupplied records and ineligible
   retained citations together, including on grounds, without partial
   acceptance. `5de1584f` explains both kinds in the dialog.
4. Accepted. `c34a6650` and `1359940c` align method versions and
   maintenance requirements with the implementation.
5. Accepted. `523333aa` checks organizing reports and page link exclusion.
   `1359940c` and `ddfc124e` exercise Domain filters, including the cause
   before notice filtering, and refusal of circular required input.

## Verification and gate conclusion

Round 1 reviewed `622dfb9e`. The [verification record](../../validation/retained-judgments/supported-contracts.md#integrated-review-round-1)
covers the corrections, removal checks, 810 passing tests and 87 additional
requests across all 11 operations. Slice 4 used 398 of 448 authorized requests.
Round 2 reviewed `7042a2ff`, independently checked trial logs, repeated the
suite and mutation checks and confirmed all five corrections. In response
to its observations, `c23b94c6` documents historical paging and records
the unused null contract field for later cleanup. Three targeted tests
passed. Slice 5 will check naming when live investigators introduce Entities.

The [human direction](../../tasks/2026-12-26-retained-judgments.md#follow-ups)
to proceed satisfies the integrated switch gate. After slice 5 and any
corrections, the next review is Copilot, followed by the final integrated
review by a fresh Codex reviewer.
