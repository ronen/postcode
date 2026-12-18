# Information model integrated review: findings

Record type: findings
Received: 2026-12-18
Reviewer: Claude (Opus 5.5), follow-up review requested by the human
Handoff: [Integrated review](2026-12-18-integrated-handoff.md)
Round: 6
Reviewed target: `1da82ae3356c94d35dd6be442b7c9e200acc9ab1` (follow-up range `57d6fdec..1da82ae3`, with implementation in `b3dcf6dc` and evidence in `1da82ae3`)
Prior findings: [Round 5](2026-12-18-integrated-round-5-claude-findings.md)
Prior reviewed target: `11f938861a537e65952c217b5d58648d6307f911`

## Returned findings

The human scoped this round to the startup catalogue change made after
the [integrated disposition](2026-12-18-integrated-disposition.md) in
response to round 5 observation O1, under the
[task follow-up](../../tasks/2026-12-17-information-model.md#follow-ups)
of 2026-12-18. Its main question is whether expanding each subject's startup
page independently could exhaust the aggregate dialog budget when smaller
pages would have allowed the investigation to proceed. The scope covers:

- multiple subjects and aggregate resource bounds;
- fallback paging, visibility and dependency preservation;
- the hosted comparison and whether its conclusions are justified.

**Recommendation: one correction before closure.** For a single subject the
change works as directed. Paging, visibility and dependency scope are
preserved. The hosted comparison supports its narrow conclusion. Each
subject's page is still sized independently, however, so the follow-up's
requirements to fit "within existing resource bounds" and preserve "the
ability to accommodate multiple subject Entities" are not yet met.

### Medium: startup pages are sized per subject with no aggregate fallback

[`dialog.ts`](../../../src/lib/contributions/dialog.ts) requests
`limit: maximumPageEntries` (256) for every distinct subject and
context Entity. Each page is then filled up to the 48,000-character page
budget, independently of the others. Nothing at startup divides the space
or falls back to the ordinary 32-entry page when the subjects together
are too large.

- **Character guard.** In an offline probe, each Entity had 256 ordinary
  definitions of about 760 serialized characters. Startup delivered 63
  definitions per Entity. The first exchange carried 506,587 characters
  for 10 subjects and 1,977,157 for 40. With 45 subjects, `volume(input)`
  exceeded the 2,000,000-character dialog guard. The dialog ended in
  `limit-stop` before any provider request, and all startup deliveries
  were discarded. With 32 definitions per subject, 60 subjects needed only
  1,534,933 characters, and the limit falls at about 78. Between roughly
  41 and 78 crowded subjects, the new startup stops an investigation that
  the old page size would have let proceed. With fewer subjects, startup
  uses up guard budget that the investigation needs later. Ten crowded
  subjects use about 0.5M of the 2M characters instead of about 0.26M.
  The largest hosted cumulative deliveries were 0.67–0.75M.
- **Provider context.** The guard counts each new input once. The
  [OpenAI adapter](../../../src/lib/investigation/openai/adapter.ts) resends
  the whole `history` on every request without truncation. Startup pages
  are therefore billed on every round, and no host bound keeps the
  cumulative history inside the model's context window. Each crowded
  subject now adds about 12k tokens to every request instead of about
  6k. Twenty crowded subjects would add about 240k tokens to the first
  request alone. I did not verify the model's limit. An overflow would end
  the attempt as a provider failure that smaller pages would have avoided.
- **Reach.** `architectural-survey` accepts `unordered-nonempty` Entity
  subjects registered by organizers. Ordinary operations also accept
  context Entities. Real catalogues are small today (9–11 definitions in
  the trials), so the risk is latent. It grows as dynamic definitions
  accumulate in a Session. The per-subject worst case is unchanged: 32
  large definitions could already fill 48,000 characters. What changes is
  that typical definitions now reach that worst case once a catalogue has
  about 60 or more definitions.
- **Evidence.** The [crowded-startup report](../../validation/information-model/crowded-startup.md)
  acknowledges that "many large subject pages can exhaust the aggregate
  budget". It does not size the risk or report it as unmet direction. The
  new test sets `characters: 1`. That checks rollback, which the old page
  size would also trigger. It does not show fallback paging under aggregate
  pressure.

A correction that stays within startup catalogue delivery is a startup
catalogue allowance shared across distinct Entities. One option is to fill
full pages in subject order until the allowance is spent, then use the
ordinary page. Another is to divide the allowance among the subjects.
Either way, each page keeps its continuation, so later paging is unaffected.
A test should then show several crowded subjects under realistic bounds
proceeding with paged fallback, where independent full pages would stop.
How large the allowance should be is an operational choice for the human.

### Areas checked without a finding

- **Fallback paging.** Startup still uses `AcquisitionPages`. The
  population identity depends only on scope, Domain and position, not on
  page size. A truncated startup page is frozen for its continuation, and
  continuations default to 32 entries. Within one Entity, the per-entry
  page budget and the compact locator for an oversized definition are
  unchanged. Pages keep within the 60,000-character response bound,
  leaving about 12,000 for the envelope. The size-based test continues
  across a later establishment and recovers the original population.
- **Visibility and dependencies.** The catalogue is still read under the
  handle's Domain. Status derives catalogue causes from the whole visible
  population after `capturedAt`, independently of how much was delivered.
  Listing a key still creates no dependency on its entries. A duplicate
  subject and context Entity still share one response with both purposes.
  An agent's own requests keep the default of 32. The startup receipts
  in the repeat carry `support` only.
- **Versions and documentation.** The method is now `contribution-dialog@41`,
  and the trial script accepts that version. The architecture and
  capability descriptions match the code.

### Hosted comparison

I recomputed the report's figures from `crowded-startup-receipts.json`, and
they match.

- Startup grew from 25,357 to 36,184 and from 25,331 to 36,158 characters.
  The pair grew 43% at startup and 17% in cumulative delivery.
- The pair's provider input went from 192,413 to 414,283 tokens.
- Both repeat catalogues delivered all 47 definitions.
- The definitions opened match the report: `name`, `exports`,
  `dependency` and `values` in the first operation, then `name`,
  `exports`, `type` and `values` in the follow-up.
- The first operation read `all` and `some`. The follow-up read `typed`
  and `runtime-account`.
- The captured answers carry zero producing and zero membership causes.

The conclusion is justified only as far as the report itself claims: the
change can help in this fixture. Each arm has one run. The versions differ
between the runs, and the report says the input growth cannot be attributed
to startup alone. My estimate is that the 15 extra definitions (about 2.7k
tokens per request over 10 requests) account for only about a tenth of
the 222k increase. The rest came from two extra rounds and a 142,286-character
evidence response in the first repeat. The cost therefore reflects the more
thorough exploration more than the larger catalogue. The trial had one
subject, so it gives no evidence for the multi-subject case in the finding
above. "Retain the larger startup page" is reasonable for single subjects
if aggregate fallback is added.

### Verification and limits

- `npm run build`, `npm run check` and `npm test` passed on Node 26.13.0:
  **689 tests, 0 failures, 0 skipped or cancelled**. The focused acquisition,
  foundation and dialog suites passed 71 of 71. `git diff --check` over the
  follow-up range is clean.
- I ran the probe as a scratch test under `_build/test/`, with a scripted
  agent and the default bounds, and then removed it.
- I ran no live inference and did not check the provider's context window.
  The token figures are estimates at about four characters per token.
