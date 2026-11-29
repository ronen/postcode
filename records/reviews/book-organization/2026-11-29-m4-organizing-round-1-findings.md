# M4 direct organizing operations: findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [M4 direct organizing operations review](2026-11-29-m4-organizing-handoff.md)
Round: 1
Reviewed target: `6fca2301ddcbd0cbcbdabdfda010201b159c1384` (baseline `0ecec9d80a69526847159a585ceb90e99f5ec34d`)

## Returned findings

### Scope and method

I reviewed `0ecec9d..6fca230`, including the new files. I read the whole source,
script and test diff:

- the new `book-organizing.ts`, `book-result.ts` and `stub.ts`;
- the changes to `catalog.ts`, `executor.ts`, `requests.ts` and `session.ts`;
- the changes to `dialog.ts`, `evaluation.ts`, `investigations.ts`, `ledger.ts`,
  `operations.ts`, `book-tools.ts` and `modules.ts`;
- the changes to `evidence-access.ts`, `bounds.ts` and the hosted
  `contribution-protocol.ts`; and
- `test/book-organizing.test.ts` and the added hosted and evidence-access cases.

I also read the surrounding mechanisms needed to judge the change:

- in `dialog.ts`, the startup, stop and rollback paths, including the `undelivered`
  checkpoint and the `deliveryWork` handling;
- the reuse selection in `contributionEvaluation`;
- the ledger's `association`, `standing` and `designations` accessors and its
  registration events; and
- the executor's `delivery` helper.

On the governing side I read:

- the M4, M5 and validation sections of the plan;
- the `book-survey`, `page-situation`, PageNode-definition and repertoire sections of
  the organizing decision; and
- the M4 validation record, `results.md`, the structure of `execution.json`, the live
  runner and the architecture-document changes.

I treated the handoff's claims, the validation record and the earlier reviews as
claims to check, not as proof of correctness. The handoff commit `84e24ed` is the
assignment only.

Where a concern called for it, I wrote temporary deterministic probes against the
built target, in the session scratchpad and outside the repository. I spent no
additional inference. The only repository change I made is this record.

### Verification performed

- `npm run check`, `npm run build` and `git diff --check 0ecec9d 6fca230` passed.
- `npm test` (loopback permitted): 559 passed, 0 failed, skipped or cancelled, in
  about 79 s.
- Probes run against `_build` (the results are under the findings and observations
  below):
  - P1 (ledger): origin-tag authority, other-node assignments, repertoire checks on
    relationship endpoints and recommended destinations, and the edge cases of
    `capturePageAnswers`.
  - P2 (public `session.execute`): unknown and foreign-session pages, empty answers,
    a blank need, malformed members, extra fields, the gate, survey, situation,
    reuse, `present`, startup composition and the bounds recorded in the initiation
    context.
  - P3: host organizing report for a page-situation that creates a PageNode and an
    assertion-free relationship.
  - P4: designation and withdrawal of book-survey coverage by producers that are
    not book-survey productions.
  - P5: a comparison of the guidance strings built at the target with the
    instructions recorded in final live run 5.

### Actionable findings

#### 1. The survey gate can be opened or closed by organizing producers other than book-survey (important; requires human direction on intended authority)

`hasQualifyingSurvey` accepts any standing designation on the configured-project
book-survey Query result that fulfills `postcode/book-survey-coverage-answer@1`. The
ledger does not restrict who may place such a designation. It refuses
architecture-domain producers because of the content type's domain. Any
book-domain producer can still add a designation to the book-survey result, or
displace one.

Probe P4 showed the following:

- An `organizing-rationale` production added a `book-survey-coverage` designation to
  the book-survey result, with no book-survey production ever run, and
  `hasQualifyingSurvey` became true. Account execution is deliberately ungated, so
  this is a route to the gate that starts no survey.
- A `page-situation` production can do the same.
- A `page-situation` production also withdrew every standing coverage designation,
  and `hasQualifyingSurvey` became false. One page-situation request can therefore
  close the gate for every later request in the Session.

Only prompt guidance prevents this ("This is targeted organizing help, not a full
survey"). No test covers it.

Read literally, the decision text ("a standing designation on the book-survey Query
result … whose designated content mechanically fulfills the coverage-answer result
contract") does not name a producer. Its purpose and wording ("a qualifying survey
answer", "a failed first survey", "without … lazily running book-survey") point to
the coverage a survey reports about its own work. The plan also requires that a test
survey answer be "registered, produced and designated through supported mechanisms".

Suggested direction:

- Ask the human whether coverage designations on the book-survey result are reserved
  to book-survey productions.
- If they are, refuse at acceptance any additions, supersessions and withdrawals on
  that result from other operations, and add regressions for the account and
  page-situation cases.
- If they are not, record that reading explicitly in the architecture document and
  add a regression for it, so that the gate does not silently depend on general
  cross-inquiry permissiveness.

#### 2. Repertoire enforcement rejects reuse of existing in-map PageNodes whose inquiry is outside the repertoire (medium; requires human direction)

`ledger.ts` `destination()` rejects any PageNode whose underlying inquiry is not in
the organizer's `destinations`, unless it is the requesting page of the current
page-situation. The check covers:

- a PageNode named or reused in `bookObjects`;
- relationship endpoints;
- the `broader`/`narrower` values in a relationship assertion;
- page-situation `destinations`; and
- the endpoints of recommended relationships.

So an existing node that is already in the map, such as a human-registered page or
the origin page of an earlier page-situation, can never be a relationship endpoint
or recommended destination for a later organizer. P1 confirmed this:

- a survey relationship between an in-repertoire page and an existing outside page
  failed with "Destination is outside the supplied repertoire";
- a page-situation recommendation of an outside page other than the origin was
  refused in the same way; and
- tag assignment to that same outside page was accepted.

The plan says that "newly selected destinations may not" lie outside the repertoire,
and the decision calls the origin "an input to organizing work, not a new destination
selected by the organizer". The decision also says the organizer "reuses sufficient
destinations". The implementation treats every reference to an existing node as
destination selection.

That is defensible, but it has two consequences:

- Once page composition situates outside-repertoire origin pages (the M5 breaker page
  is one), those pages become dead ends. Only their own page-situation can relate
  them, and a later fresh survey cannot connect other pages to them.
- Labelling and tagging those nodes is allowed while relating them is not, which is
  inconsistent.

Suggested direction:

- Ask the human whether repertoire authority governs only new registrations and
  PageNode creation, or every reference to a page.
- Then either relax `destination()` to new selections, or document the stricter
  rule. In either case, add a survey-side regression (the current relationship test
  only exercises the page-situation origin exemption).

#### 3. The host organizing report counts the organizer's own answer designation as an accepted change (nit)

`organizingReport.acceptedChanges` lists every declaration in the attempt's
investigrams, including the designation of `request.result`. In P2, a page-situation
whose producer reported `changes: []`, and which changed nothing in the map, returned
`acceptedChanges.length === 1`.

The entries are untyped declaration addresses. A caller asking "did this request
change the map?" must therefore look up each target to exclude the answer
designation. Created book objects are reported separately through `registrations`
(P3 confirmed the PageNode and the assertion-free relationship appear there). That
also works, but it is equally opaque.

Consider separating the answer designations from map declarations, or giving each
entry its target kind.

#### 4. A page-situation may recommend its own requesting page as a destination (nit)

The check on recommended `destinations` passes `allowOrigin = false`. That only
matters when the origin's inquiry is outside the repertoire. When the requesting
page's inquiry is in the repertoire, P1 showed that a recommendation of the page
itself is accepted. Rejecting self-recommendation outright would be clearer and
would cost little.

### Non-defect observations

**Gate and outcomes.**

- The gate runs after exact-input validation and before `contributions.evaluate`, so
  no agent opens when it is unmet; P2 and the existing tests confirm this.
- Each standing alternative is assessed individually.
- Interim acceptance followed by failure, failed fresh attempts and incidental
  objects behave as the plan requires.
- The failed flag, fulfillment, typed `status`, `reporting.contribution` and
  `reporting.unavailable` keep failed, limited, empty and no-answer outcomes
  distinct.

**Exact input.**

- Unknown pages and foreign-session pages return `invalid-designation`. That is
  reasonable, although it is not the `foreign-answer` distinction used by `present`.
- Non-PageNode objects, members whose declarations target book objects, withdrawal
  declarations (`UnknownReference`), foreign items, unknown components and extra
  fields are all refused without a defect.
- Displaced designations are accepted.
- An omitted component normalizes to `null`.
- The orderings A+B, B+A and A+B+A share an identity, while A alone, a different
  need and an item selection of A are each distinct.
- Need text is not trimmed, so "Tags" and "Tags " are different questions. This is
  consistent with other parameters and is noted only.

**Tag authority.**

- Additions to the origin's tag assignments, supersessions and withdrawals are all
  refused atomically.
- Retargeting through a supersession is refused by the existing same-target rule.
- Assignments on other nodes, and same-submission tag creation with suggestion, are
  accepted.

**Startup and bounds.**

- Startup deliveries go through `contribution()` and `evidence()`. Overflow beyond the
  90,000-character aggregate discards the checkpoint and marks the work withheld.
- A stop during startup discards to the pre-startup `undelivered` checkpoint, which
  preserves M3's rollback behavior.
- Organizer defaults apply only when the caller supplies no bounds, and the
  initiation context records the bounds that were actually used.
- With twelve tags that each have at least two descriptions, survey startup can use
  about 53 of the 128 default acquisitions before the conversation opens. M5 should
  watch this on the representative vocabulary.

**Hosted translation.** Answer routes and recommendation references are scoped wire
handles. Literal need and grounds text are not rewritten.

**Instruction verification.** The book-survey and page-situation objectives and
guidance built at the target appear verbatim in the final live run's recorded
instructions (P5). The changed `request_information` tool description (orientation)
is not in the committed evidence; only the wire version, `postcode/contribution-dialog-wire@14`, identifies it.

**Live content.** I checked the final run's architectural accounts against the four
fixture sources and the README, and they are accurate:

- `entry` is a re-export façade;
- `normalize` clamps to the range 0–100;
- `counter` holds module-private mutable state; and
- `invokeOperation` performs a synchronous callback.

The README's contradiction is identified without being resolved. The page-situation
suggestions are qualified and left the requesting page untagged. The restraint shown
by the fresh survey is plausible.

One readability point: the two `explain-account` pages both render with parameters
`{}`, and nothing distinguishes them in the page-map table. M5's readable maps should
show subjects.

### Unverified areas and residual limits

- No test exercises Session invalidation during an organizing request specifically.
  It relies on the shared dialog path. The interruption test asserts only that work
  diagnostics exist.
- I did not reproduce any live trial, and I did not reconcile the 67 reserved
  requests against the raw API captures, which are not committed. I inspected only
  the structure and usage summaries of `execution.json` and `retained.json`.
- I did not exercise orientation paging over a large flat root group on a real
  project. Its usefulness on Cockatiel remains for M5.
- The semantic quality of the organizing on a representative program, together with
  its cost, is outside this checkpoint, as the handoff states.

### Recommendation

The direct organizing boundary is mechanically sound and well tested on the points
the plan names. I found no correctness defect in exact-input identity, origin-tag
authority, startup exposure or outcome reporting. Findings 1 and 2 concern authority
semantics that the governing text leaves open, and they need human direction rather
than an implementer's choice.

I recommend resolving or explicitly accepting finding 1 before M5. The Cockatiel
page-situation exercise depends on the gate meaning "a survey reported coverage". I
also recommend deciding finding 2 before page placement is assessed in M5. Findings
3 and 4 are minor and can be handled in passing. Neither finding 1 nor finding 2
invalidates the M4 live evidence. Human acceptance of the gate remains required.
