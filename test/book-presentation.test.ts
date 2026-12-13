import assert from 'node:assert/strict';
import test from 'node:test';

const renderer = new URL('../../scripts/book-organization/render.mjs', import.meta.url);
test('book trial presentation preserves alternatives, grounds and qualifications without exposing source or executable markup', async () => {
  const { bookPresentation } = await import(renderer.href);
  const view = bookPresentation();
  const qualification = { status: 'organizing-policy', method: 'test/qualification', scope: 'Controlled scope', guarantee: null, limitations: ['Qualification <limit>\u001b'] };
  const support = { owners: [{ investigram: 'owner', producer: { mechanism: 'agentic', method: 'test/agent' }, qualification, producing: [] }],
    items: [
      { address: { investigram: 'owner', item: 'description' }, item: { type: 'book-description', body: { name: 'Tag <script>', description: 'Description <unsafe>' }, qualification } },
      { address: { investigram: 'owner', item: 'label' }, item: { type: 'prose', body: { text: 'Cross-page index' }, qualification } },
      { address: { investigram: 'owner', item: 'relationship' }, item: { type: 'book-relationship-assertion', body: { broader: 'one', narrower: 'two', perspectives: ['tag'], grounds: 'Relationship grounds <unsafe>' }, qualification } },
    ], uses: [], changes: [{ address: { investigram: 'owner', declaration: 'old' }, declaration: { operation: 'withdraw', grounds: { text: 'Withdrawal grounds <unsafe>' }, qualification } }],
    metadata: [{ address: { investigram: 'owner', metadata: 'inconsistency', key: 'conflict' }, value: { grounds: { text: 'Unresolved disagreement <unsafe>' }, qualification } }],
    evidence: [{ sourceText: 'PRIVATE_SOURCE_SENTINEL' }] };
  const use = (key: string, item: string) => ({ address: { investigram: 'owner', declaration: key }, declaration: { operation: 'add', qualification, grounds: { text: 'Declaration grounds <unsafe>' }, members: [{ kind: 'item', item: { investigram: 'owner', item } }] },
    status: { standing: { state: 'standing', displacedBy: [] }, membership: [], producing: [{ operation: 'add', change: { investigram: 'later', declaration: 'new' } }], content: [], inconsistencies: [] } });
  const node = (id: string) => ({ identity: { id, result: `result-${id}` }, inquiry: { request: { operation: 'context', subjects: [{ role: null, subject: { kind: 'scope', scope: 'configured-project' } }], parameters: { perspective: 'State <unsafe>' } } }, associations: [], support });
  const map = { id: 'map', pages: [{ node: node('one'), answers: [], assignments: [] }, { node: node('two'), answers: ['stub-answer'], assignments: [] }],
    tags: [{ identity: { id: 'tag' }, associations: [use('name-a', 'description'), use('name-b', 'description')], support }],
    relationships: [{ identity: { id: 'edge' }, associations: [use('edge', 'relationship')], support }],
    coverage: { omitted: ['Account paths omitted without inferred connections.'] } };
  const rendered = view.map(map, { repertoire: [{ operation: 'context', implementation: 'stub' }], stubAnswerResults: ['result-two'] });
  const html = view.document('Controlled <map>', [rendered.html]);
  for (const expected of ['Tag &lt;script&gt;', 'Description &lt;unsafe&gt;', 'Relationship grounds &lt;unsafe&gt;', 'Declaration grounds &lt;unsafe&gt;', 'Qualification &lt;limit&gt;\\u001b', 'Withdrawal grounds &lt;unsafe&gt;', 'Unresolved disagreement &lt;unsafe&gt;', 'name-a', 'name-b', 'require reconsideration', 'Prospective question', 'STUB answer available', 'Account paths omitted']) assert.ok(html.includes(expected), expected);
  const label = use('remaining-label', 'label');
  const missing = view.map({ ...map, tags: [{ ...map.tags[0], hasCurrentDefinition: false,
    associations: [{ ...label, declaration: { ...label.declaration, target: { kind: 'book-object', object: 'tag', role: 'label' } } }] }] });
  assert.equal(missing.names.get('tag'), 'Tag 1 (no current definition)');
  assert.ok(missing.html.includes('Tag 1 (no current definition)'));
  assert.ok(missing.html.includes('Cross-page index'), 'the standing label remains visible alongside the missing-definition disclosure');
  assert.ok(!html.includes('PRIVATE_SOURCE_SENTINEL'));
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('\u001b'));
  assert.ok(view.exposed.some((entry: { field: string }) => entry.field === 'relationship-grounds'));
});

test('book answer rendering keeps recommendations distinct and discloses unsupported selected content', async () => {
  const { bookPresentation } = await import(renderer.href);
  const view = bookPresentation();
  const html = view.answer({ id: 'answer', fulfillment: 'fulfilled', support: { owners: [], changes: [], metadata: [] }, alternatives: [{
    designation: { investigram: 'owner', declaration: 'answer' }, grounds: { text: 'Answer grounds <unsafe>' }, qualification: null, ownerQualification: null, producing: [], membership: [], unmet: [],
    items: [{ address: { investigram: 'owner', item: 'situation' }, type: 'page-situation', qualification: null, ownerQualification: null, body: {
      status: 'limited', changes: [], coverage: 'Only selected contexts.', uncertainties: ['Unexamined alternatives.'], stoppingReason: 'Bound reached.',
      tags: [{ tag: 'tag', grounds: 'Suggested perspective.' }], destinations: [], relationships: [] } },
    { address: { investigram: 'owner', item: 'diagram' }, type: 'state-model', body: { source: 'MUST_NOT_RENDER' }, qualification: null, ownerQualification: null }],
  }] }, 'Situation');
  for (const value of ['Answer grounds &lt;unsafe&gt;', 'Suggested tags; not an assignment', 'Only selected contexts.', 'Unexamined alternatives.', 'Bound reached.', 'No candidate reported in the stated searched scope', 'has no rendering here']) assert.ok(html.includes(value), value);
  assert.ok(!html.includes('MUST_NOT_RENDER'));
});

test('shared producer qualifications retain exact scope once while changed capture status stays local', async () => {
  const { bookPresentation } = await import(renderer.href);
  const view = bookPresentation();
  const qualification = { status: 'interpretation', method: 'test/shared', limitations: ['Architectural sample only <bounded>.'] };
  const owner = { investigram: 'mixed-owner', qualification, producer: { mechanism: 'agentic', method: 'test/shared' }, producing: [] };
  const support = (producing: unknown[]) => ({ uses: [], owners: [{ ...owner, producing }], changes: [], metadata: [] });
  const first = view.account(support([]), 'Earlier capture');
  const second = view.account(support([{ operation: 'add', change: { investigram: 'later', declaration: 'change' } }]), 'Later capture');
  const other = view.account({ ...support([]), owners: [{ ...owner, investigram: 'independent-owner' }] }, 'Independent account');
  const html = view.document('Qualifications', [first, second, other]);
  assert.equal((html.match(/id="owner-/g) ?? []).length, 2, 'equal text on distinct owners must not conflate provenance');
  assert.equal((html.match(/href="#owner-1"/g) ?? []).length, 2);
  assert.equal((html.match(/Architectural sample only &lt;bounded&gt;/g) ?? []).length, 2);
  assert.ok(!first.includes('require reconsideration'));
  assert.ok(second.includes('require reconsideration'));
  assert.ok(html.includes('not separate explanations of each organizing assertion'));
  assert.ok(html.includes('mixed-owner') && html.includes('independent-owner'));
});
