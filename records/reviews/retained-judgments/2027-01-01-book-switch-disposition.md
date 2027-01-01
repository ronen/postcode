Record type: disposition
Date: 2027-01-01
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Handoff: [Review of the Book migration](2027-01-01-book-switch-handoff.md)
Findings: [Round 1](2027-01-01-book-switch-round-1-claude-findings.md) and [Round 2](2027-01-01-book-switch-round-2-claude-findings.md)

# Book migration during slice 4

## Findings and dispositions

### Round 1

1. Accepted. Failed discovery requests cannot establish that there are
   no relationships. `c9d07990` lists all six discovery scopes in Book
   instructions and in the refusal for an unknown scope.
2. Accepted. Inventory requires support, so following the old nested
   report could prevent a caller from reading a collaborator's answer.
   `c9d07990` directs callers to assessment of answers in the report and
   hosted tool. Tests cover guidance in both directions and continued
   refusal of supporting inventory for guidance-only results.
3. Accepted. Agents confused the page descriptor with its parameters
   and misidentified the target of a brief. `c9d07990` separates
   `subjectKind` from page parameters and specifies the Book object
   and role for a brief.
4. Accepted. Parallel links could look identical and a changed tag
   could obscure the meaning selected at publication. `b32b230c` shows
   link labels and descriptions and distinguishes the current tag name
   from the definition selected for assignments and perspectives.
5. Accepted. Two supported behaviors had lost regression coverage.
   `c9d07990` checks reuse of existing pages outside the repertoire
   without creating new ones. It also checks the 90,000-character
   startup limit, omission notices, withheld receipts and continuation.

### Round 2

1. Accepted. A generic refusal left investigators guessing which valid
   evidence to retain. `7e9c8d9d` reports each rejected citation and
   the affected item or declaration grounds in `rejectedCitations`,
   using local keys or retained handles. Instructions identify how to
   obtain complete items for support through entries and members.
2. Accepted. A contribution can contain supporting entries alongside
   guidance-only items. `7e9c8d9d` reports each item's actual delivery
   purposes from its receipt and documents that distinction.

## Corrections and verification

After round 1, `cea90c58` clarified progress arrays and delivery indices.
The live repeats exposed a direct item read labeled as support even
though citation was refused. `858fc2e3` reports that read as guidance
and preserves eligibility rules. `4ffad2e9` and `cbb20755` record the
trial changes and evidence. All 795 offline tests passed. The repeats
used 97 requests, bringing slice 4 to 254.

After round 2, a live lookup exposed a canonical Session address in
a missing-reference refusal. `afc1b210` keeps the address in the host
diagnostic. A scripted regression checks the investigator response
and absence of an entry receipt. `20ea95d1` records the
[Book and shared citation checks](../../validation/retained-judgments/supported-contracts.md).
The 57 additional requests brought slice 4 to 311 of 320.

An unassisted local survey read two characterizations as guidance and
cited a page answer and six program records for both coverage and its
grounds. It needed no citation repair. Scripted tests demonstrate
selective repair while retaining valid citations. The survey produced
no live tag assignment or link. Independent assessment of guide quality
belongs to slice 5.

`npm run check` and `npm test` passed with Node 26.13.0, including
loopback authentication tests, with 798 passing and no skips. Both trial
runners passed syntax checks and the review range passed `git diff --check`.

## Review rounds

Claude Opus 5.6 requested corrections in [round 1](2027-01-01-book-switch-round-1-claude-findings.md)
on `07d1f0ea619a4dda2ca1919ed81010272d8e326f`.
[Round 2](2027-01-01-book-switch-round-2-claude-findings.md) on
`cbb2075505a133dc73d2dde90d6a49f3ed1cdac4` confirmed all five
corrections and recommended integrated review with local verification
of the two remaining corrections.

## Gate conclusion

The [human direction](../../tasks/2026-12-26-retained-judgments.md#follow-ups)
to proceed to the non-Book review after verification satisfies the Book
migration gate. The non-Book and integrated reviews remain pending.
