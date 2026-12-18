import assert from 'node:assert/strict';
import test from 'node:test';
import { selectContributionAnswer } from '../src/lib/contributions/answers.js';
import { ContributionStatus } from '../src/lib/contributions/status.js';
import { selectContributionInspection } from '../src/lib/contributions/inspection.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import type { AssociationAddress, ItemAddress, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import { agentic, caveat, createLedger, derived, mechanical, session, submit, submitted } from './contribution-helpers.js';

const local = (key: string) => ({ investigram: { local: key }, item: 'text' });
const prose = (key: string) => ({ key, qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: key } }] });

function queue() {
  const ledger = createLedger();
  const entity = submit(ledger, agentic(), [{ key: 'seed', qualification: caveat, entities: [{ key: 'queue', entityKind: 'queue' }] }]).entity('queue');
  const definition = (key: string, type: 'concern' | 'collection' = 'collection') =>
    ({ key, entity, type, label: key, meaning: 'Queue ' + key, itemType: 'prose' });
  const define = (key: string, type?: 'collection' | 'concern') => submit(ledger, agentic(), [
    { key, attributes: [definition(key, type)] }]).acceptance.productions[0]!.attributes![key]!;
  const scope = (attribute: string) => ({ kind: 'entity' as const, entity, attribute });
  const entry = (key: string, attribute: string, item?: ItemAddress): SubmittedInvestigram => ({
    ...(item ? { key, qualification: caveat } : prose(key)),
    declarations: [{ key: 'use', operation: 'add', target: scope(attribute), members: [{ kind: 'item', item: item ?? local(key) }] }],
  });
  const add = (key: string, attribute: string, premise?: AssociationAddress, item?: ItemAddress) =>
    submit(ledger, agentic(), handle => {
      if (premise) handle.association(premise);
      return [entry(key, attribute, item)];
    }).use(key, 'use');
  const withdraw = (use: AssociationAddress) => submit(ledger, agentic(), [{ key: 'revision', qualification: caveat, declarations: [
    { key: 'remove', operation: 'withdraw', displaces: [use], grounds: { text: 'Changed premise.' } }] }]).use('revision', 'remove');
  return { ledger, entity, definition, define, scope, entry, add, withdraw, reader: () => ledger.begin({ producer: agentic() }) };
}

for (const type of ['collection', 'concern'] as const) test(type + ' follows the selected entry and the applicable population', () => {
  const { ledger, define, add, scope, reader, withdraw } = queue();
  const opinions = define('opinions', type), evidence = define('evidence');
  const source = add('source', evidence), other = add('other', evidence);
  const empty = reader(), history = reader();
  empty.inventory(scope(opinions), 'current-only', {});
  history.inventory(scope(opinions), 'all-history', {});
  const a = add('a', opinions, source), b = add('b', opinions, other);
  const exact = reader(), excerpt = reader(), inventory = reader();
  exact.declaration(a);
  excerpt.member(a, { investigram: a.investigram, item: 'text' }, { excerptCharacters: 1 });
  const page = inventory.inventory(scope(opinions), 'current-only', { limit: 1 });
  assert.deepEqual(page.listed, [a]);
  const c = add('c', opinions), indirect = withdraw(other), removal = withdraw(a);
  const later = withdraw(source);
  const changes = (handle: typeof exact) => handle.pending().map(value => value.change);
  const selected = type === 'concern' ? [c, indirect, removal, later] : [removal, later];
  for (const handle of [exact, excerpt]) {
    assert.deepEqual(changes(handle), selected);
    assert.equal(JSON.stringify(handle.deliveries).includes(b.investigram), false);
  }
  assert.deepEqual(changes(inventory), [c, indirect, removal]);
  assert.deepEqual(changes(empty), [a, b, c, indirect, removal]);
  assert.deepEqual(changes(history), [a, b, c]);
  assert.deepEqual(inventory.pending()[1]!.routes, [{ kind: 'value', scope: scope(opinions), association: b }]);
  assert.deepEqual(ledger.status.association(a).producing.map(value => value.change), [later]);
  assert.deepEqual(ledger.status.association(b).producing.map(value => value.change), [indirect]);
  assert.deepEqual(ledger.status.association(c).producing, []);
  if (type === 'concern') {
    assert.deepEqual(exact.pending()[1]!.routes, [{ kind: 'through-entry', association: a, via: b }]);
    exact.notify(indirect);
    assert.deepEqual(changes(exact), selected);
  }
  assert.deepEqual(new ContributionStatus(ledger).pending(excerpt), excerpt.pending());
  assert.deepEqual(inventory.inventory(scope(opinions), 'current-only', { continuation: page.coverage!.next! }).listed, [b]);
});

test('catalogue knowledge excludes only the direct establishment and never reaches an earlier publication', () => {
  const { ledger, entity, definition, reader } = queue();
  const self = reader(), notified = reader(), refreshed = reader(), late = reader();
  for (const handle of [self, notified, refreshed, late]) handle.catalogue(entity);
  const c = submit(ledger, agentic(), handle => {
    handle.catalogue(entity);
    return [{ ...prose('c'), options: [{ key: 'next', meaning: 'Look again', request: { operation: 'queue', subjects: [] } }] }];
  }).investigram('c');
  const metadata = { investigram: c, metadata: 'option' as const, key: 'next' };
  for (const handle of [self, notified]) handle.metadata(metadata);
  const publication = submitted(ledger.accept([{ production: self, contribution: { investigrams: [
    { ...prose('b'), attributes: [definition('threading', 'concern')] }] } }]), self);
  const change = { informand: entity, attribute: publication.acceptance.productions[0]!.attributes!.threading! };
  const indirect = [{ kind: 'inherited', from: c }];
  assert.deepEqual(ledger.status.investigram(c).producing.map(value => value.change), [change]);
  assert.deepEqual(ledger.status.investigram(publication.investigram('b')).producing.map(value => value.routes), [indirect]);
  const store = new MemoryProgramRecordStore();
  store.put([{ id: session, session, kind: 'session', method: 'test/session', methods: [] }]);
  const inspection = selectContributionInspection(store, ledger, [{ kind: 'investigram', investigram: c }]);
  assert.deepEqual(inspection.support.establishments, [ledger.attribute(entity, change.attribute)]);
  notified.notifyEstablishment(change);
  assert.deepEqual(notified.pending().map(value => value.routes), [indirect]);
  refreshed.catalogue(entity);
  assert.deepEqual(refreshed.pending().map(value => value.change), [change]);
  assert.deepEqual(late.metadata(metadata).owner.causes.map(value => value.change), [change]);
  assert.deepEqual(late.pending(), []);
  assert.deepEqual(ledger.status.investigram(c).producing.map(value => value.change), [change]);
});

test('text retains provenance without importing its producer history into reuse, current members or fixed captures', () => {
  const { ledger, define, add, reader, withdraw } = queue();
  const basis = define('basis'), values = define('values');
  const first = add('first', basis), second = add('second', basis), selected = add('selected', basis);
  const text = submit(ledger, agentic(), handle => { handle.association(first); return [{ ...prose('text'),
    options: [{ key: 'next', meaning: 'Related reading', request: { operation: 'read', subjects: [] } }] }]; }).item('text', 'text');
  const u = add('u', values, second, text), v = add('v', values, undefined, text);
  const bare = reader(), through = reader(), both = reader();
  bare.item(text);
  through.member(u, text);
  both.item(text); both.association(u);
  const result = (operation: string) => ledger.invoke({ operation, subjects: [], context: [], parameters: {}, resultContract: null }).result.id;
  const targets = [result('one'), result('two')];
  const answers = submit(ledger, agentic(), handle => {
    handle.association(second);
    return [{ key: 'answers', qualification: caveat, declarations: targets.map((result, index) => ({
      key: String(index), operation: 'add', target: { kind: 'result', result },
      members: [{ kind: 'item', item: text }, ...(index ? [{ kind: 'association' as const, association: selected }] : [])],
    })) }];
  });
  const store = new MemoryProgramRecordStore();
  store.put([{ id: session, session, kind: 'session', method: 'test/session', methods: [] }]);
  const inspect = () => selectContributionInspection(store, ledger, [{ kind: 'result', result: targets[0]! }]);
  const answer = () => selectContributionAnswer(store, ledger, { lens: 'controlled', subject: targets[0]!, parameters: {}, result: targets[0]!, contract: null });
  const before = inspect(), snapshot = structuredClone(before), priorAnswer = answer();
  assert.equal(priorAnswer.alternatives[0]!.options.length, 1);
  const original = withdraw(first);
  assert.deepEqual(ledger.status.investigram(text.investigram).producing.map(c => c.change), [original]);
  assert.deepEqual(bare.item(text).owner.causes, []);
  assert.deepEqual(inspect(), before);
  assert.deepEqual(answer(), priorAnswer);
  for (const handle of [bare, through, both]) assert.deepEqual(handle.pending(), []);
  const cause = withdraw(second), memberChange = withdraw(selected);
  for (const handle of [through, both]) assert.deepEqual(handle.pending().map(c => c.change), [cause]);
  assert.deepEqual(bare.pending(), []);
  assert.deepEqual(ledger.status.association(v).producing, []);
  for (const i of [0, 1]) {
    const status = ledger.status.association(answers.use('answers', String(i)));
    assert.deepEqual(status.producing.map(c => c.change), [cause]);
    assert.deepEqual(status.membership.map(c => c.change), i ? [memberChange] : []);
  }
  assert.notEqual(inspect().id, before.id);
  assert.deepEqual(before, snapshot);
});

for (const indirect of [false, true]) test('mechanical publication timing with ' + (indirect ? 'an intermediate judgment' : 'direct acquisition'), () => {
  const { ledger, add, define, scope, withdraw } = queue();
  const key = define('basis'), e = add('e', key), c = add('c', key, e), spare = add('spare', key), k = add('later', key);
  const method = mechanical('test/organizing-policy@1');
  const output = (key: string) => ({ ...prose(key), qualification: derived });
  const a = submit(ledger, method, handle => { handle.association(e); return [output('a')]; });
  const f = submit(ledger, method, handle => {
    handle.association(e);
    if (indirect) handle.association(c);
    return [{ key: 'f', qualification: derived, declarations: [{
      key: 'replace', operation: 'supersede', target: scope(key), displaces: [e], grounds: { text: 'Choose the other retained finding.' },
      members: [{ kind: 'item', item: { investigram: spare.investigram, item: 'text' } }],
    }] }];
  });
  const change = f.use('f', 'replace');
  const n = submit(ledger, method, handle => { handle.association(k); return [output('n')]; });
  const later = withdraw(k);
  // Mechanical providers finish at acceptance. Combine actual receipts for
  // the prospective continuation only, keeping the accepted executions intact.
  const continuation = { id: f.handle.id, deliveries: [...f.handle.deliveries, ...n.handle.deliveries] };
  const expected = indirect ? [change] : [];
  assert.deepEqual(ledger.status.investigram(a.investigram('a')).producing.map(c => c.change), [change]);
  assert.deepEqual(ledger.status.investigram(change.investigram).producing.map(c => c.change), expected);
  assert.deepEqual(ledger.status.pending(continuation).map(c => c.change), [...expected, later]);
  assert.deepEqual(ledger.status.investigram(n.investigram('n')).producing.map(c => c.change), [later]);
  assert.ok(continuation.deliveries.every(d => d.kind === 'association' && d.association.investigram !== change.investigram));
});

test('simultaneous publication accounts only for the establishment made by each producer', () => {
  const { ledger, entity, definition, reader } = queue();
  const peers = [reader(), reader()];
  for (const peer of peers) peer.catalogue(entity);
  const pool = ledger.accept(peers.map((production, i) => ({ production, contribution: { investigrams: [
    { ...prose('claim' + i), attributes: [definition('question' + i, 'concern')] }] } })));
  for (const [i, peer] of peers.entries()) {
    const own = submitted(pool, peer).investigram('claim' + i);
    const other = pool.productions[1 - i]!.attributes!['question' + (1 - i)]!;
    assert.deepEqual(ledger.status.investigram(own).producing.map(c => c.change), [{ informand: entity, attribute: other }]);
  }
});

test('a failed graph expansion cannot leave a partial publication in the cache', t => {
  const { ledger, define, add, withdraw } = queue();
  const key = define('basis'), basis = add('basis', key), selected = add('selected', key, basis);
  const change = withdraw(basis);
  const status = new ContributionStatus(ledger);
  t.mock.method(ledger, 'association', () => { throw Error('Interrupted expansion'); }, { times: 1 });
  assert.throws(() => status.investigram(selected.investigram), /Interrupted expansion/);
  const retried = status.investigram(selected.investigram);
  assert.deepEqual(retried.producing.map(cause => cause.change), [change]);
  assert.deepEqual(retried, ledger.status.investigram(selected.investigram));
});
