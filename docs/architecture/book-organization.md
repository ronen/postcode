# Book organization and account execution

The [Book maintenance decision](../decisions/book-organization-maintenance.md)
and [retained attribute rules](../decisions/retained-attribute-maintenance.md)
govern this implementation. See also [classification and discovery](../decisions/investigation-audience-and-domain.md)
and [qualified access](../decisions/book-map-and-qualified-access.md).
The [common contribution mechanism](contributions.md) describes assessment,
support, delivery and reuse.

## Captured contracts and acceptance

The Session captures the operation catalog and resolves each question to
a continuing inquiry. Each inquiry maintains its own answers. The table
identifies the other responsibilities that may accompany that answer.

| Operation | Question | Further responsibilities |
| --- | --- | --- |
| Architectural Survey | Configured project or unordered set of established Entities | Its own authorized architectural attributes |
| Organizing Focus | Explicit identity with a fixed organizing concern | Current brief and definitions of its tags |
| Node Characterization | One PageNode or AccountNode | Description, label, complete tag assignment and relationship collections |
| Global Book Survey | Configured project | None |
| Local Book Survey | One PageNode or AccountNode | None |

See the [account contracts](../../src/lib/contributions/book-accounts.ts)
and [survey contracts](../../src/lib/contributions/book-organizing.ts).
All five require designated typed answers. The host checks the content,
membership, responsibility and supporting receipts. Semantic adequacy
and useful organization still require judgment.

## Account execution and accepted submissions

An investigator receives the fixed question and the review for its
inquiry. A fresh execution must account for the previous assessment,
outstanding advice and every responsibility, including assessed empty
collections. A changed value displaces the previous standing entry.
Confirmation keeps its address and can renew its support. A single
assessment settles the resulting values together. Missing, stale or
ineligible support can prevent publication. A rejected proposal can be
repaired within the execution allowance.

The Architectural Survey receives Architecture material only. It can
use direct program evidence and establish findings independently of a
waiting Book caller. Its account distinguishes responsibilities,
interactions, structural context and uncertainties. Changes remain
discoverable even when that caller stops.

Organizing Focus maintains the framing as prose on its brief attribute.
The host connects the designated answer to the resulting brief. A
different organizing concern can have a separate explicit identity.
Node Characterization can assess a prospective page from the represented
question. Its answer explains placements, grounds and uncertainties.
Recommendations about someone else's responsibilities require separate
advice to reach the maintainer. They confer no authority over that value.

## Direct organizing operations

Use `session.execute({ kind: 'global-book-survey' })` for project-wide
exploration or `session.execute({ kind: 'local-book-survey', node })` for
local exploration. Either accepts `fresh: true`. A Local Book Survey
can run before any Global Book Survey, including on an unanswered node.
The former Page Situation operation and its global-coverage gate are retired.

A survey can register questions, pages, account nodes and organizing
briefs and request evaluations from its repertoire. Its final answer
records coverage, limitations, unresolved leads and a stopping reason.
Progress reports use `book-survey` and can guide later work. They do
not settle the coverage question. Registrations, reports, advice and
independent completed work can survive an interrupted survey. A stopped
caller cannot publish its proposed changes through another inquiry.

### Repertoire and startup

Assembly checks the survey routes, available human-facing destinations
and executable bindings separately from the public Lens catalog.
The surveys can evaluate Architectural Survey, Organizing Focus and Node
Characterization. Characterization can seek wider exploration through
Local Book Survey. The shared request allowance and active inquiry checks
also apply to nested work.

[Startup](../../src/lib/contributions/book-startup.ts) uses ordinary
acquisitions. Global exploration starts with project orientation. Local
exploration previews node characterization, tags, incident relationships
and available global coverage. Surveys can see relevant briefs and
vocabulary. Characterization can locate tag families and brief definitions.
These previews are bounded guidance. Investigators must acquire eligible
evidence for their own claims. An omitted preview says nothing about the
existence of further material.

## Identities and qualified attributes

A PageNode identifies a human-facing question and an AccountNode an
agent-facing one. Their identity survives changes of label, placement,
answer and assessment. A tag belongs to the family of its maintaining
focus. Each assignment or relationship is a whole entry in its owner's
collection. A relationship identifies broader and narrower nodes and
any tag perspectives. Either endpoint can maintain its own view. The
two accounts have separate attribution and revision histories.

## Discovery and reconsideration

Use [discovery](../../src/lib/contributions/discovery.ts) to locate
questions, registered objects, tag families and relationships incident
on one endpoint. Follow continuations within their captured scope.
Discovering the existence of an inquiry does not acquire its account.
Inspect the relevant judgment, support and standing before relying on it.
A pending advisory can prompt reconsideration without replacing the
maintainer's last assessment.

## Application access and map snapshots

[Session Book access](../../src/lib/application/book.ts) exposes
`registerPage` without evaluation, `discover`, `inventory`, `inspect`,
`acquire` and `inquiry`. Inspection shows responsibility, assessment and
settlement alongside the qualified associations. History includes
displaced material. Inquiry access includes attempts, assessments,
executions, progress and advice. A retained selection can still be
examined after a newer assessment.

`session.book.map()` captures all registered pages with their current
descriptions, labels and assignments, the page-to-page relationships
and referenced tags, including tags lacking a current definition.
Each relationship inspection identifies the owning node and selects
the particular entry. AccountNodes, links involving them and unused tags
are outside this projection. The coverage record discloses omissions.
A capture remains unchanged when a later map reflects new work. Map
access neither runs investigations nor counts as producer exposure.

## Verification and remaining work

See [execution tests](../../test/book-execution.test.ts),
[organizing workflows](../../test/book-organizing.test.ts),
[maintained Book tests](../../test/maintained-book.test.ts) and
[application access](../../test/book-application.test.ts). The
[validation runner guide](../book-organization-validation.md) describes
separate experiments. Earlier trial archives reflect their recorded
contracts. Wider live comparisons and evaluation of guide quality are
separate from checking the production switch.
