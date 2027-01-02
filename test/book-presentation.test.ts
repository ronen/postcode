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
    metadata: [],
    evidence: [{ sourceText: 'PRIVATE_SOURCE_SENTINEL' }] };
  const use = (key: string, item: string) => ({ address: { investigram: 'owner', declaration: key }, declaration: { operation: 'add', qualification, grounds: { text: 'Declaration grounds <unsafe>' }, members: [{ kind: 'item', item: { investigram: 'owner', item } }] },
    status: { standing: { state: 'standing', displacedBy: [] }, membership: [], producing: [{ operation: 'add', change: { investigram: 'later', declaration: 'new' } }], content: [] } });
  const node = (id: string) => ({ identity: { id, result: `result-${id}` }, inquiry: { request: { operation: 'context', subjects: [{ role: null, subject: { kind: 'scope', scope: 'configured-project' } }], parameters: { perspective: 'State <unsafe>' } } }, associations: [], support });
  const map = { id: 'map', pages: [{ node: node('one'), answers: [], assignments: [] }, { node: node('two'), answers: ['stub-answer'], assignments: [] }],
    tags: [{ identity: { id: 'tag' }, associations: [use('name-a', 'description'), use('name-b', 'description')], support }],
    relationships: [{ identity: { id: 'one' }, associations: [use('edge', 'relationship')], support }],
    coverage: { omitted: ['Account paths omitted without inferred connections.'] } };
  const rendered = view.map(map, { repertoire: [{ operation: 'context', implementation: 'stub' }], stubAnswerResults: ['result-two'] });
  assert.equal(rendered.names.get('one'), 'Page 1');
  assert.match(rendered.html, /Page 1 is broader than Page 2/);
  assert.match(rendered.html, /Relationship 1/);
  const html = view.document('Controlled <map>', [rendered.html]);
  for (const expected of ['Tag &lt;script&gt;', 'Description &lt;unsafe&gt;', 'Relationship grounds &lt;unsafe&gt;', 'Declaration grounds &lt;unsafe&gt;', 'Qualification &lt;limit&gt;\\u001b', 'Withdrawal grounds &lt;unsafe&gt;', 'name-a', 'name-b', 'require reconsideration', 'Prospective question', 'STUB answer available', 'Account paths omitted']) assert.ok(html.includes(expected), expected);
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

test('archived assignments and parallel links identify the selected definition separately from the current tag name', async () => {
  const { bookPresentation } = await import(renderer.href);
  const view = bookPresentation();
  const entry = (key: string) => ({ address: { investigram: 'owner', declaration: key },
    declaration: { operation: 'add', members: [{ kind: 'item', item: { investigram: 'owner', item: key } }] },
    status: { standing: { state: key === 'original' ? 'superseded' : 'standing' } } });
  const item = (key: string, type: string, body: unknown) => ({ address: { investigram: 'owner', item: key }, item: { type, body } });
  const selection = { tag: 'tag', definitions: [{ declaration: 'original', investigram: 'owner' }] };
  const link = { broader: 'one', narrower: 'two', perspectives: [selection], grounds: 'Scope' };
  const support = { owners: [], changes: [], uses: [entry('original')], items: [
    item('current', 'book-description', { name: 'Current name', description: 'Revised meaning' }),
    item('assignment', 'book-tag-assignment', selection),
    item('original', 'book-description', { name: 'Earlier name', description: 'Selected meaning' }),
    item('first', 'book-relationship-assertion', { ...link, label: 'First <link>', description: 'One <description>' }),
    item('second', 'book-relationship-assertion', { ...link, label: 'Second', description: 'Another' }),
    item('unscoped', 'book-relationship-assertion', { ...link, perspectives: [] }),
  ] };
  const { html } = view.map({ id: 'map', coverage: { omitted: [] },
    pages: [{ node: { identity: { id: 'one' }, inquiry: { request: { operation: 'guide', subjects: [], parameters: {} } },
      associations: [entry('assignment')], support }, answers: [] }],
    tags: [{ identity: { id: 'tag' }, associations: [entry('current')], support }],
    relationships: ['first', 'second', 'unscoped'].map(key => ({ identity: { id: 'one' }, associations: [entry(key)], support })),
  });
  for (const value of ['declaration: original', 'Earlier name', 'Selected meaning']) {
    assert.equal(html.split(value).length - 1, 3, value);
  }
  assert.ok(html.includes('Current name'));
  assert.ok(html.includes('No perspective specified.'));
  for (const value of ['First &lt;link&gt;', 'One &lt;description&gt;', 'Second', 'Another']) assert.ok(html.includes(value), value);
});

test('book answer rendering keeps recommendations distinct and discloses unsupported selected content', async () => {
  const { bookPresentation } = await import(renderer.href);
  const view = bookPresentation();
  const alternative = {
    designation: { investigram: 'owner', declaration: 'answer' }, grounds: { text: 'Answer grounds <unsafe>' }, qualification: null, ownerQualification: null, producing: [], membership: [], unmet: [],
    items: [{ address: { investigram: 'owner', item: 'characterization' }, type: 'node-characterization', qualification: null, ownerQualification: null, body: {
      summary: 'Only selected contexts.', grounds: ['Bound reached.'], uncertainties: ['Unexamined alternatives.'],
      recommendations: ['Suggested perspective.'] } },
    { address: { investigram: 'owner', item: 'diagram' }, type: 'state-model', body: { source: 'MUST_NOT_RENDER' }, qualification: null, ownerQualification: null }],
  };
  const support = { owners: [], changes: [], metadata: [],
    uses: [{ address: alternative.designation, declaration: { operation: 'add',
      members: alternative.items.map(item => ({ kind: 'item', item: item.address })) } }],
    items: alternative.items.map(item => ({ address: item.address, item })) };
  const html = view.answer({ id: 'answer', fulfillment: 'fulfilled', support, alternatives: [alternative] }, 'Characterization');
  for (const value of ['Answer grounds &lt;unsafe&gt;', 'Suggested perspective.', 'Only selected contexts.', 'Unexamined alternatives.', 'Bound reached.', 'has no rendering here']) assert.ok(html.includes(value), value);
  assert.ok(!html.includes('MUST_NOT_RENDER'));
});

test('Book answers and independent accounts preserve the qualified paths of nested interpretations', async () => {
  const { bookPresentation } = await import(renderer.href);
  const view = bookPresentation();
  const designation = { investigram: 'outer', declaration: 'answer' };
  const inner = { investigram: 'child', declaration: 'reading' };
  const item = (key: string) => ({ kind: 'item', item: { investigram: 'child', item: key } });
  const shared = item('common'), nested = { kind: 'association', association: inner };
  const status = { standing: { state: 'standing' }, membership: [], producing: [] };
  const claims = ['local', 'remote'];
  const qualification = { status: 'interpretation', method: 'test/reader', limitations: ['Child scope'] };
  const support = {
    owners: [{ investigram: 'child', qualification }], changes: [], evidence: [{ text: 'PRIVATE_SOURCE' }],
    uses: [
      { address: designation, status, declaration: { operation: 'add', members: [nested, shared],
        interpretations: [{ key: 'combined', members: [nested, shared], grounds: 'Outer grounds', limitations: ['Outer limit'] }] } },
      { address: inner, status, declaration: { operation: 'add', members: claims.map(item), qualification,
        grounds: { text: 'Child declaration' }, interpretations: claims.map(key => ({
          key, members: [item(key)], grounds: key + ' <grounds>', limitations: [key + ' <limit>'],
        })) } },
    ],
    items: [
      ...claims.map(key => ({ address: item(key).item, item: { type: 'architectural-survey',
        body: { summary: key + ' finding', responsibilities: [], interactions: [], structuralContext: [], uncertainties: [] } } })),
      { address: shared.item, item: { type: 'prose', body: { text: 'Shared explanation' } } },
      { address: item('other').item, item: { type: 'prose', body: { text: 'Unselected support' } } },
    ],
  };
  const projection = { id: 'answer', support, alternatives: [{ designation, unmet: [], items: support.items.slice(0, 3) }] };
  for (const html of [view.answer(projection, 'Selected answer'), view.account(support, 'Independent', new Map(), designation)]) {
    const readings = html.split('<section class="reading">').slice(1);
    assert.equal(readings.length, 2);
    for (const [i, key] of claims.entries()) {
      const reading = readings[i]!;
      for (const field of ['Outer grounds', 'Outer limit', 'Shared explanation', 'Child declaration', 'Child scope',
        key + ' finding', key + ' &lt;grounds&gt;', key + ' &lt;limit&gt;']) assert.ok(reading.includes(field), field);
      assert.ok(!reading.includes(claims[1 - i]!));
    }
    assert.doesNotMatch(html, /Unselected support|PRIVATE_SOURCE|<grounds>|<limit>/);
  }
  assert.equal(view.exposed.filter((entry: { field: string }) => entry.field === 'interpretation-grounds').length, 8);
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
