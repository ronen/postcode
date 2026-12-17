import { conductDialog } from '../src/lib/contributions/dialog.js';
import { contributionOperations } from '../src/lib/contributions/operations.js';
import type { AssociationAddress, SubjectRef } from '../src/lib/contributions/model.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { ScriptedContributionAgent } from './contribution-agent.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { InvalidAcquisition } from '../src/lib/contributions/model.js';
import { agentic, caveat, createLedger, submit, summaryInvocation } from './contribution-helpers.js';

function fixture() {
  const ledger = createLedger();
  const entity = submit(ledger, agentic(), [{ key: 'queue', qualification: caveat, entities: [{ key: 'queue', entityKind: 'queue' }] }]).entity('queue');
  const define = (key: string) => submit(ledger, agentic(), [{ key, attributes: [{
    key, entity, label: 'Queue', meaning: key, type: 'collection', itemType: 'prose',
  }] }]).acceptance.productions[0]!.attributes![key]!;
  const publish = (attribute: string, key: string) => submit(ledger, agentic(), [{ key, qualification: caveat,
    items: [{ key, type: 'prose', body: { text: key } }], declarations: [{ key, operation: 'add', target: { kind: 'entity', entity, attribute },
      members: [{ kind: 'item', item: { investigram: { local: key }, item: key } }] }] }]).use(key, key);
  return { ledger, entity, define, publish, reader: () => ledger.begin({ producer: agentic() }) };
}

test('catalogue support starts empty and tracks only establishments, with frozen pages and exact notices', () => {
  const { ledger, entity, define, publish, reader } = fixture(), producer = reader();
  const start = producer.entityContext(entity);
  assert.deepEqual([start.entityKind, start.catalogue.complete, start.catalogue.total], ['queue', true, 0]);
  const a = define('one'), b = define('two');
  const page = producer.catalogue(entity, { limit: 1 });
  assert.equal(page.entries[0]!.key, a);
  assert.equal(page.total, 2);
  assert.ok(page.next);
  const c = define('three');
  publish(a, 'entry');
  const continuation = producer.catalogue(entity, { continuation: page.next });
  assert.deepEqual(continuation.entries.map(value => value.key), [b]);
  assert.equal(continuation.capturedAt, page.capturedAt);
  assert.equal(continuation.next, null);
  const continued = producer.deliveries.at(-1)!;
  assert.ok(continued.kind === 'attribute-catalogue');
  assert.equal(continued.position, ledger.position);
  assert.ok(continued.coverage.capturedAt < continued.position);
  const now = producer.catalogue(entity);
  assert.equal(now.total, 3);
  assert.deepEqual(now.entries[0], page.entries[0]);
  assert.deepEqual(producer.definition(entity, a), page.entries[0]);
  const inputs = producer.deliveries;
  const result = summaryInvocation(ledger, entity).result.id;
  assert.throws(() => producer.catalogue(result, { continuation: page.next! }), InvalidAcquisition);
  assert.throws(() => producer.definition(entity, 'unknown'), InvalidAcquisition);
  assert.deepEqual(producer.deliveries, inputs);
  const changes = [a, b, c].map(attribute => ({ informand: entity, attribute }));
  assert.deepEqual(producer.pending().map(cause => cause.change), changes);
  producer.notifyEstablishment(changes[0]!);
  assert.deepEqual(producer.pending().map(cause => cause.change), changes.slice(1));
  assert.ok(inputs.every(input => input.purposes.length === 1 && input.purposes[0] === 'support'));
});

test('bounded inventory records its whole requested population and preserves unread withdrawals and history', () => {
  const { entity, ledger, define, publish, reader } = fixture();
  const attribute = define('active'), scope = { kind: 'entity' as const, entity, attribute };
  const early = reader();
  assert.deepEqual(early.inventory(scope, 'current-only', {}).listed, []);
  const a = publish(attribute, 'one'), b = publish(attribute, 'two');
  assert.deepEqual(early.pending().map(value => value.change), [a, b]);
  const current = reader(), history = reader();
  const first = current.inventory(scope, 'current-only', { limit: 1 });
  history.inventory(scope, 'all-history', { limit: 1 });
  assert.deepEqual(first.listed, [a]);
  const remove = submit(ledger, agentic(), [{ key: 'remove', qualification: caveat, declarations: [
    { key: 'withdraw', operation: 'withdraw', displaces: [b], grounds: { text: 'Outside scope.' } },
  ] }]).use('remove', 'withdraw');
  assert.deepEqual(current.pending().map(value => value.change), [remove]);
  assert.deepEqual(history.pending(), []);
  const continuation = first.coverage!.next!;
  assert.throws(() => history.inventory(scope, 'all-history', { continuation }), InvalidAcquisition);
  assert.deepEqual(current.inventory(scope, 'current-only', { continuation }).listed, [b]);
  assert.deepEqual(current.inventory(scope, 'current-only', {}).listed, [a]);
  assert.deepEqual(history.inventory(scope, 'all-history', {}).listed, [a, b]);
});

test('oversized definitions preserve catalogue access, coverage and later entries', () => {
  const { ledger, entity, reader, define } = fixture();
  const meaning = 'qualified '.repeat(5200);
  const long = submit(ledger, agentic(), [{ key: 'long', attributes: [
    { key: 'long', entity, label: 'Detailed', meaning, type: 'concern' },
  ] }]).acceptance.productions[0]!.attributes!.long!;
  const short = define('short');
  const handle = reader(), first = handle.entityContext(entity).catalogue;
  assert.equal(first.complete, false);
  assert.ok('omitted' in first.entries[0]!);
  assert.equal(first.entries[0].key, long);
  assert.equal(handle.definition(entity, long).meaning, meaning);
  assert.deepEqual(handle.catalogue(entity, { continuation: first.next! }).entries.map(entry => entry.key), [short]);
  const delivery = handle.deliveries[0]!;
  assert.deepEqual(delivery.kind === 'attribute-catalogue' && delivery.compact, [long]);
});

const offline = { store: new MemoryProgramRecordStore(), evidence: { lookup: () => undefined, query(): never { throw Error('Unexpected source acquisition'); } },
  check: async () => {} };

for (const id of ['clarification', 'decomposition', 'examination', 'examine-content']) {
  test(id + ' preserves fixed selections and restricts recovery to the actual selection', async () => {
    const { ledger, entity } = fixture(), origin = summaryInvocation(ledger, entity);
    const source = submit(ledger, agentic(), [{ key: 'account', qualification: caveat, items: [
      { key: 'table', type: 'test-table', body: { rows: ['row', 'large'.repeat(13000)] } },
      { key: 'sibling', type: 'prose', body: { text: 'Other work' } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: origin.result.id },
        members: [{ kind: 'item', item: { investigram: { local: 'account' }, item: 'table' } }] }] }]);
    const item = source.item('account', 'table'), entry = source.use('account', 'answer');
    const subject: SubjectRef = id === 'clarification' ? { kind: 'content', item, component: 'row' }
      : id === 'decomposition' ? { kind: 'investigram', investigram: item.investigram }
      : { kind: 'designation', association: entry };
    const invocation = ledger.invoke({ operation: id, subjects: [{ role: null, subject }], context: [], parameters: {}, resultContract: null }).invocation;
    const recover = subject.kind === 'designation' ? { kind: 'examine-member', entry, item } : { kind: 'examine-item', item };
    const agent = new ScriptedContributionAgent([input => {
      assert.equal(input.responses[0]?.tool, 'unavailable');
      return { kind: 'tools', requests: [{ ...recover, excerptCharacters: 42 },
        { kind: 'examine-item', item: { ...item, item: 'sibling' } }, { kind: 'item', item, excerptCharacters: 42 }] };
    }, input => {
      assert.deepEqual(input.responses.map(value => value.tool === 'contribution' ? value.purposes : value.tool),
        [['fixed-examination'], id === 'decomposition' ? ['fixed-examination'] : 'unavailable', ['support']]);
      return { kind: 'ended' };
    }]);
    const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations[id]!, agent });
    const excerpts = production.deliveries.filter(value => value.kind === 'item' && value.coverage === 'excerpt');
    assert.deepEqual(excerpts.map(value => value.purposes), [['fixed-examination'], ['support']]);
    assert.ok(production.deliveries.every(value => value.kind !== 'item' || value.item.item === 'sibling' || value.coverage === 'excerpt'));
  });
}

test('a review continuation recovers omitted answers from opening history without admitting later publications', async () => {
  const { ledger, entity } = fixture(), origin = summaryInvocation(ledger, entity);
  const publish = (index: number) => submit(ledger, agentic(), [{ key: 'owner', qualification: caveat,
    items: [{ key: 'text', type: 'prose', body: { text: 'Alternative ' + index } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: origin.result.id },
      members: [{ kind: 'item', item: { investigram: { local: 'owner' }, item: 'text' } }] }] }]).use('owner', 'answer');
  const answers = Array.from({ length: 33 }, (_, index) => publish(index));
  const invocation = summaryInvocation(ledger, entity, null, true).invocation;
  const agent = new ScriptedContributionAgent([input => {
    const history = input.responses.find(value => value.tool === 'contribution' && value.kind === 'inventory');
    assert.ok(history?.tool === 'contribution');
    const { listed, coverage } = history.value as import('../src/lib/contributions/production.js').DeliveredInventory;
    assert.equal(listed.length, 32);
    const later = publish(34);
    return { kind: 'tools', requests: [{ kind: 'review-inventory', continuation: coverage!.next }, { kind: 'review-entry', entry: later }] };
  }, input => {
    const [history, late] = input.responses;
    assert.equal(late?.tool, 'unavailable');
    assert.ok(history?.tool === 'contribution');
    assert.deepEqual((history.value as { listed: unknown[] }).listed, answers.slice(-1));
    return { kind: 'tools', requests: [{ kind: 'review-entry', entry: answers[32], content: true },
      { kind: 'inventory', scope: { kind: 'result', result: origin.result.id }, inventory: 'current-only', limit: 50 }] };
  }, input => {
    const [review, current] = input.responses;
    assert.ok(review?.tool === 'contribution' && current?.tool === 'contribution');
    assert.deepEqual(review.purposes, ['historical-review']);
    assert.equal((current.value as { listed: unknown[] }).listed.length, 34);
    return { kind: 'ended' };
  }]);
  const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: { id: 'summarize', method: 'test/summary@1', objective: 'Review prior work.' }, agent });
  assert.deepEqual(production.deliveries.map(value => [value.kind, ...value.purposes]), [['attribute-catalogue', 'support'],
    ['scope', 'historical-review'], ['scope', 'historical-review'], ['association', 'historical-review'], ['item', 'historical-review'], ['scope', 'support']]);
});

test('name discovery preserves independent questions, qualified alternatives, origin, exact spelling and history', () => {
  const { entity, ledger } = fixture();
  const register = (key: string, label: string) => submit(ledger, agentic(), [{ key, attributes: [
    { key, entity, type: 'concern', label, meaning: key },
  ] }]).acceptance.productions[0]!.attributes![key]!;
  const language = register('code', 'name'), architecture = register('architecture', 'name'), operations = register('operations', 'name');
  const spelling = register('spelling', 'Name'), purpose = register('purpose', 'task');
  const add = (attribute: string, name: string, before?: AssociationAddress) =>
    submit(ledger, agentic(), [{ key: 'opinion', qualification: caveat,
      items: [{ key: 'id', type: 'identification', body: { name, nameOrigin: attribute === language ? 'system-under-study' : 'assigned', designation: name } }],
      declarations: [{ key: 'use', ...(before ? { operation: 'supersede' as const, displaces: [before], grounds: { text: 'Describes purpose.' } } : { operation: 'add' as const }),
        target: { kind: 'entity', entity, attribute }, members: [{ kind: 'item', item: { investigram: { local: 'opinion' }, item: 'id' } }] }] }]).use('opinion', 'use');
  add(language, 'breaker');
  const old = add(architecture, 'Circuit Breaker');
  add(architecture, 'Recovery Controller');
  add(operations, 'Request Guard');
  add(spelling, 'Incorrect label');
  submit(ledger, agentic(), [{ key: 'prose', qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: 'Prose name' } }],
    declarations: [{ key: 'entry', operation: 'add', target: { kind: 'entity', entity, attribute: operations },
      members: [{ kind: 'item', item: { investigram: { local: 'prose' }, item: 'p' } }] }] }]);
  const names = ['breaker', 'Circuit Breaker', 'Recovery Controller', 'Request Guard'];
  assert.deepEqual(names.flatMap(name => ledger.lookupName(name).matches.map(match => [match.attribute, match.name.origin])),
    [[language, 'system-under-study'], [architecture, 'assigned'], [architecture, 'assigned'], [operations, 'assigned']]);
  for (const name of ['Incorrect label', 'Prose name', 'Breaker', 'architecture']) assert.deepEqual(ledger.lookupName(name).matches, []);
  const first = ledger.lookupName('Circuit Breaker');
  add(purpose, 'Circuit Breaker', old);
  assert.deepEqual(ledger.lookupName('Circuit Breaker').matches, []);
  assert.equal(first.matches[0]!.standing.state, 'standing');
  assert.equal(ledger.lookupName('Circuit Breaker', { history: true }).matches[0]!.standing.state, 'displaced');
  add(operations, 'Circuit Breaker');
  assert.deepEqual(ledger.lookupName('Circuit Breaker', { history: true }).matches.map(value => value.attribute), [architecture, operations]);
});
