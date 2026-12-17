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
