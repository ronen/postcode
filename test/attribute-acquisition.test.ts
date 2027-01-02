import type { ProductionHandle } from '../src/lib/contributions/production.js';
import { conductDialog } from '../src/lib/contributions/dialog.js';
import { contributionOperations } from '../src/lib/contributions/operations.js';
import type { AssociationAddress, SubjectRef } from '../src/lib/contributions/model.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { contributionProtocol } from '../src/lib/investigation/openai/contribution-protocol.js';
import { proseContribution, ScriptedContributionAgent } from './contribution-agent.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { InvalidAcquisition } from '../src/lib/contributions/model.js';
import { agentic, caveat, createLedger, submit, summaryInvocation } from './contribution-helpers.js';

function fixture() {
  const ledger = createLedger();
  const queue = (key: string) => submit(ledger, agentic(), [{ key, qualification: caveat, entities: [{ key, entityKind: 'queue' }] }]).entity(key);
  const entity = queue('queue');
  const define = (key: string) => submit(ledger, agentic(), [{ key, attributes: [{
    key, entity, label: 'Queue', meaning: key, type: 'collection', itemType: 'prose',
  }] }]).acceptance.productions[0]!.attributes![key]!;
  const publish = (attribute: string, key: string) => submit(ledger, agentic(), [{ key, qualification: caveat,
    items: [{ key, type: 'prose', body: { text: key } }], declarations: [{ key, operation: 'add', target: { kind: 'entity', entity, attribute },
      members: [{ kind: 'item', item: { investigram: { local: key }, item: key } }] }] }]).use(key, key);
  return { ledger, entity, queue, define, publish, reader: () => ledger.begin({ producer: agentic() }) };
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
  assert.throws(() => producer.catalogue(entity, { continuation: page.next!.replace(/@1$/, '@0') }), InvalidAcquisition);
  const other = reader();
  const separate = other.catalogue(entity, { limit: 1 });
  assert.equal(separate.population, page.population);
  assert.notEqual(separate.next, page.next);
  assert.throws(() => other.catalogue(entity, { continuation: page.next! }), InvalidAcquisition);
  assert.equal(other.deliveries.length, 1);
  const c = define('three');
  publish(a, 'entry');
  const continuation = producer.catalogue(entity, { continuation: page.next });
  assert.deepEqual(continuation.entries.map(value => value.key), [b]);
  assert.equal(continuation.capturedAt, page.capturedAt);
  assert.equal(continuation.next, null);
  assert.deepEqual(producer.catalogue(entity, { continuation: page.next }), continuation);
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
  assert.equal(first.domain, 'architecture');
  assert.equal('withheld' in first, false);
  assert.equal(first.coverage?.total, 2);
  const other = reader();
  other.inventory(scope, 'current-only', { limit: 1 });
  assert.throws(() => other.inventory(scope, 'current-only', { continuation: first.coverage!.next! }), InvalidAcquisition);
  assert.equal(other.deliveries.length, 1);
  history.inventory(scope, 'all-history', { limit: 1 });
  assert.deepEqual(first.listed, [a]);
  const remove = submit(ledger, agentic(), [{ key: 'remove', qualification: caveat, declarations: [
    { key: 'withdraw', operation: 'withdraw', displaces: [b], grounds: { text: 'Outside scope.' } },
  ] }]).use('remove', 'withdraw');
  assert.deepEqual(current.pending().map(value => value.change), [remove]);
  assert.deepEqual(history.pending().map(value => value.change), [remove]);
  const continuation = first.coverage!.next!;
  assert.throws(() => history.inventory(scope, 'all-history', { continuation }), InvalidAcquisition);
  const last = current.inventory(scope, 'current-only', { continuation });
  assert.deepEqual(last.listed, [b]);
  assert.equal('withheld' in last, false);
  assert.deepEqual([last.coverage?.offset, last.coverage?.next, last.coverage?.total], [1, null, 2]);
  assert.deepEqual(current.inventory(scope, 'current-only', {}).listed, [a]);
  assert.deepEqual(history.inventory(scope, 'all-history', {}).listed, [a, b]);
  const receipts = current.deliveries;
  ledger.abandon(current, 'Done');
  assert.throws(() => current.inventory(scope, 'current-only', { continuation }), /concluded/);
  assert.deepEqual(ledger.production(current.id).deliveries, receipts);
  assert.deepEqual(ledger.status.production(current.id).map(value => value.change), [remove]);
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

test('startup supplies each fitting Entity catalogue in full while ordinary requests keep their page size', async () => {
  const { ledger, entity, define, queue } = fixture();
  const other = queue('other');
  const subjects = [entity, other].sort();
  for (const subject of subjects) submit(ledger, agentic(), [{ key: 'definitions', attributes: Array.from({ length: 47 }, (_, i) => ({
    key: 'key' + i, entity: subject, type: 'concern', label: 'Question', meaning: 'Question ' + i,
  })) }], { invocation: summaryInvocation(ledger, subject).invocation.id });
  const expected = subjects.map(subject => ledger.attributes(subject, 'architecture'));
  const invocation = ledger.invoke({ operation: 'summarize', subjects: subjects.map(entity => ({ role: null, subject: { kind: 'entity', entity } })),
    context: [{ kind: 'entity', entity }], parameters: {}, resultContract: null }).invocation;
  const agent = new ScriptedContributionAgent([input => {
    assert.equal(input.responses.length, 2);
    input.responses.forEach((response, index) => {
      assert.ok(response.tool === 'contribution' && response.kind === 'entity-context');
      const { catalogue } = response.value as ReturnType<ProductionHandle['entityContext']>;
      assert.deepEqual([catalogue.complete, catalogue.next, catalogue.total], [true, null, 47]);
      assert.deepEqual(catalogue.entries, expected[index]);
      assert.deepEqual(response.purposes, ['guidance']);
    });
    define('later');
    return { kind: 'tools', requests: [{ kind: 'entity-context', entity }, { kind: 'attribute-catalogue', informand: other }] };
  }, input => {
    assert.deepEqual(input.notices, []);
    return { kind: 'ended' };
  }]);
  const operation = { id: 'summarize', method: 'test/summary@1', objective: 'Compare subjects.' };
  const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation, agent });
  const receipts = production.deliveries.filter(event => event.kind === 'attribute-catalogue');
  assert.deepEqual(receipts.map(event => [event.informand, event.listed.length, event.coverage.total, !!event.coverage.next]),
    [...subjects.map(subject => [subject, 47, 47, false]), [entity, 32, 48, true], [other, 32, 47, true]]);
  const stopped = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation, agent: new ScriptedContributionAgent([]),
    bounds: { calls: 1, toolCalls: 4, milliseconds: 60_000, characters: 1 } });
  assert.equal(stopped.outcome.kind, 'limit-stop');
  assert.deepEqual(stopped.production.deliveries, []);
});

test('crowded subjects share startup space and retain a continuation for each captured catalogue', async () => {
  const { ledger, entity, define, queue } = fixture();
  const entities = [entity, ...Array.from({ length: 44 }, (_, i) => queue('queue' + i))].sort();
  for (const subject of entities) submit(ledger, agentic(), [{ key: 'definitions', attributes: Array.from({ length: 256 }, (_, i) => ({
    key: 'key' + i, entity: subject, type: 'concern', label: 'Question', meaning: 'Explore processing latency for element ' + i + ' in the waiting queue',
  })) }], { invocation: summaryInvocation(ledger, subject).invocation.id });
  const expected = entities.map(subject => ledger.attributes(subject, 'architecture'));
  const invocation = ledger.invoke({ operation: 'summarize',
    subjects: entities.map(entity => ({ role: null, subject: { kind: 'entity', entity } })),
    context: entities.slice(40).map(entity => ({ kind: 'entity', entity })), parameters: {}, resultContract: null }).invocation;
  const agent = new ScriptedContributionAgent([input => {
    assert.equal(input.responses.length, entities.length);
    const pages = input.responses.map((response, i) => {
      assert.ok(response.tool === 'contribution' && response.kind === 'entity-context');
      const { catalogue } = response.value as ReturnType<ProductionHandle['entityContext']>;
      assert.ok(catalogue.next && !catalogue.complete && catalogue.entries.length > 0);
      assert.deepEqual(catalogue.entries, expected[i]!.slice(0, catalogue.entries.length));
      assert.deepEqual(response.purposes, ['guidance']);
      return catalogue;
    });
    const sizes = pages.map(page => page.entries.reduce((size, entry) => size + JSON.stringify(entry).length + 1, 0));
    const total = sizes.reduce((sum, size) => sum + size, 0);
    assert.ok(total > 95_000 && total <= 96_000);
    assert.ok(Math.max(...sizes) - Math.min(...sizes) <= Math.max(...pages.flatMap(page => page.entries.map(entry => JSON.stringify(entry).length + 1))));
    define('later');
    return { kind: 'tools', requests: pages.map(page => ({
      kind: 'attribute-catalogue', informand: page.informand, continuation: page.next!,
    })) };
  }, input => {
    assert.equal(input.responses.length, entities.length);
    input.responses.forEach((response, i) => {
      assert.ok(response.tool === 'contribution' && response.kind === 'attribute-catalogue');
      const page = response.value as ReturnType<ProductionHandle['catalogue']>;
      assert.equal(page.total, 256);
      assert.deepEqual(page.entries, expected[i]!.slice(page.offset, page.offset + 32));
    });
    assert.deepEqual(input.notices, []);
    return { kind: 'submit', contribution: proseContribution(input) };
  }]);
  const operation = { id: 'summarize', method: 'test/summary@1', objective: 'Compare subjects.' };
  const { outcome, production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation, agent });
  assert.equal(outcome.kind, 'accepted');
  const receipts = production.deliveries.filter(event => event.kind === 'attribute-catalogue');
  assert.deepEqual(receipts.map(event => event.informand), [...entities, ...entities]);
  entities.forEach((_, i) => {
    const first = receipts[i]!, next = receipts[entities.length + i]!;
    assert.equal(next.coverage.population, first.coverage.population);
    assert.equal(next.coverage.capturedAt, first.position);
    assert.equal(next.coverage.offset, first.listed.length);
  });
});

test('startup redistributes spare space from small, empty and compact catalogues across subjects and context', async () => {
  const { ledger, entity, define, queue } = fixture();
  define('short');
  const large = queue('large'), compact = queue('compact'), empty = queue('empty');
  submit(ledger, agentic(), [{ key: 'definitions', attributes: [
    ...Array.from({ length: 50 }, (_, i) => ({ key: 'key' + i, entity: large, type: 'concern' as const, label: 'Question', meaning: 'x'.repeat(125) + i })),
    { key: 'oversized', entity: compact, type: 'concern', label: 'Long', meaning: 'x'.repeat(50_000) },
    { key: 'after', entity: compact, type: 'concern', label: 'After', meaning: 'Next question' },
  ] }]);
  const invocation = ledger.invoke({ operation: 'summarize', subjects: [{ role: null, subject: { kind: 'entity', entity } }],
    context: [large, compact, empty, entity].map(entity => ({ kind: 'entity', entity })), parameters: {}, resultContract: null }).invocation;
  const agent = new ScriptedContributionAgent([input => {
    const pages = input.responses.map(response => {
      assert.ok(response.tool === 'contribution' && response.kind === 'entity-context');
      assert.ok(JSON.stringify(response).length <= 60_000);
      return (response.value as ReturnType<ProductionHandle['entityContext']>).catalogue;
    });
    assert.deepEqual(pages.map(page => [page.informand, page.entries.length, page.complete]),
      [[entity, 1, true], [large, 50, true], [compact, 1, false], [empty, 0, true]]);
    assert.ok(JSON.stringify(pages[1]!.entries).length > 40_000);
    const page = pages[2]!;
    assert.ok('omitted' in page.entries[0]! && page.next);
    return { kind: 'tools', requests: [{ kind: 'attribute-catalogue', informand: compact, continuation: page.next }] };
  }, input => {
    const response = input.responses[0]!;
    assert.ok(response.tool === 'contribution' && response.kind === 'attribute-catalogue');
    const page = response.value as ReturnType<ProductionHandle['catalogue']>;
    assert.deepEqual(page.entries, ledger.attributes(compact, 'architecture').slice(1));
    assert.equal(page.next, null);
    return { kind: 'submit', contribution: proseContribution(input) };
  }]);
  const operation = { id: 'summarize', method: 'test/summary@1', objective: 'Compare subjects.' };
  const { outcome, production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation, agent });
  assert.equal(outcome.kind, 'accepted');
  const receipts = production.deliveries.filter(event => event.kind === 'attribute-catalogue');
  assert.equal(receipts.length, 5);
  assert.deepEqual(receipts[2]!.compact, [ledger.attributes(compact, 'architecture')[0]!.key]);
});

test('a deferred first definition preserves Entity context, guidance and a frozen continuation from zero', async () => {
  const { ledger, entity, define, queue } = fixture();
  const entities = [entity, queue('other'), queue('last')].sort();
  const first = entities[0]!;
  entities.forEach((subject, i) => submit(ledger, agentic(), [{ key: 'owner', attributes: [
    { key: 'question', entity: subject, type: 'concern', label: 'Question', meaning: 'x'.repeat(i === 0 ? 45_000 : 33_000) },
  ] }]));
  const original = ledger.attributes(first, 'architecture');
  const invocation = ledger.invoke({ operation: 'summarize', subjects: entities.map(entity => ({ role: null, subject: { kind: 'entity', entity } })),
    context: [], parameters: {}, resultContract: null }).invocation;
  const agent = new ScriptedContributionAgent([input => {
    const pages = input.responses.map((response, i) => {
      assert.ok(response.tool === 'contribution' && response.kind === 'entity-context');
      const context = response.value as ReturnType<ProductionHandle['entityContext']>;
      assert.equal(context.entity, entities[i]);
      assert.equal(context.entityKind, 'queue');
      return context.catalogue;
    });
    assert.deepEqual(pages.map(page => [page.total, page.entries.length, page.complete]), [[1, 0, false], [1, 1, true], [1, 1, true]]);
    const next = pages[0]!.next;
    assert.ok(next);
    define('later');
    return { kind: 'tools', requests: [
      { kind: 'attribute-catalogue', informand: first, continuation: next },
      { kind: 'entity-context', entity, limit: 0 },
    ] };
  }, input => {
    const response = input.responses[0]!;
    assert.ok(response.tool === 'contribution' && response.kind === 'attribute-catalogue');
    const page = response.value as ReturnType<ProductionHandle['catalogue']>;
    assert.deepEqual(page.entries, original);
    assert.deepEqual([page.offset, page.complete, page.next], [0, true, null]);
    assert.equal(input.responses[1]!.tool, 'unavailable');
    assert.deepEqual(input.notices, []);
    return { kind: 'submit', contribution: proseContribution(input) };
  }]);
  const operation = { id: 'summarize', method: 'test/summary@1', objective: 'Compare subjects.' };
  const { outcome, production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation, agent });
  assert.equal(outcome.kind, 'accepted');
  const receipts = production.deliveries.filter(event => event.kind === 'attribute-catalogue');
  assert.equal(receipts.length, 4);
  assert.deepEqual(receipts[0]!.listed, []);
  assert.deepEqual(receipts[0]!.purposes, ['guidance']);
  assert.equal(receipts[3]!.coverage.population, receipts[0]!.coverage.population);
  assert.equal(receipts[3]!.coverage.capturedAt, receipts[0]!.position);
});

test('startup pages a large visible catalogue by size and continues the captured population', async () => {
  const { ledger, entity, define } = fixture();
  submit(ledger, agentic(), [{ key: 'definitions', attributes: Array.from({ length: 47 }, (_, i) => ({
    key: 'key' + i, entity, type: 'concern', label: 'Question', meaning: 'x'.repeat(1100) + i,
  })) }]);
  const original = ledger.attributes(entity, 'architecture');
  const invocation = summaryInvocation(ledger, entity).invocation;
  const agent = new ScriptedContributionAgent([input => {
    const response = input.responses[0]!;
    assert.ok(response.tool === 'contribution' && response.kind === 'entity-context');
    const { catalogue } = response.value as ReturnType<ProductionHandle['entityContext']>;
    assert.ok(!catalogue.complete && catalogue.next && catalogue.entries.length > 0 && catalogue.entries.length < 32);
    assert.ok(JSON.stringify(response).length <= 60_000);
    assert.ok(catalogue.entries.reduce((size, entry) => size + JSON.stringify(entry).length + 1, 0) <= 48_000);
    define('later');
    return { kind: 'tools', requests: [{ kind: 'attribute-catalogue', informand: entity, continuation: catalogue.next }] };
  }, input => {
    const response = input.responses[0]!;
    assert.ok(response.tool === 'contribution' && response.kind === 'attribute-catalogue');
    const page = response.value as ReturnType<ProductionHandle['catalogue']>;
    assert.deepEqual(page.entries, original.slice(page.offset));
    assert.equal(page.next, null);
    assert.equal(page.total, 47);
    return { kind: 'ended' };
  }]);
  const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id,
    operation: { id: 'summarize', method: 'test/summary@1', objective: 'Inspect the catalogue.' }, agent });
  const [first, next] = production.deliveries.filter(event => event.kind === 'attribute-catalogue');
  assert.ok(first && next && next.position > first.position);
  assert.equal(next.coverage.population, first.coverage.population);
  assert.equal(next.coverage.capturedAt, first.position);
  assert.equal(next.coverage.offset, first.listed.length);
  assert.deepEqual([...first.listed, ...next.listed], original.map(attribute => attribute.key));
});

for (const id of ['clarification', 'examination', 'examine-content']) {
  test(id + ' preserves fixed selections and restricts recovery to the actual selection', async () => {
    const { ledger, entity } = fixture(), origin = summaryInvocation(ledger, entity);
    const source = submit(ledger, agentic(), [{ key: 'account', qualification: caveat, items: [
      { key: 'table', type: 'test-table', body: { rows: ['row', 'large'.repeat(13000)] } },
      { key: 'sibling', type: 'prose', body: { text: 'Other work' } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: origin.result.id },
        members: [{ kind: 'item', item: { investigram: { local: 'account' }, item: 'table' } }] }] }]);
    const item = source.item('account', 'table'), entry = source.use('account', 'answer');
    const subject: SubjectRef = id === 'clarification' ? { kind: 'content', item, component: 'row' }
      : { kind: 'designation', association: entry };
    const invocation = ledger.invoke({ operation: id, subjects: [{ role: null, subject }], context: [], parameters: {}, resultContract: null }).invocation;
    const recover = subject.kind === 'designation' ? { kind: 'examine-member', entry, item } : { kind: 'examine-item', item };
    const agent = new ScriptedContributionAgent([input => {
      const first = input.responses[0];
      assert.ok(first?.tool === 'unavailable' && !first.recovery);
      return { kind: 'tools', requests: [{ ...recover, excerptCharacters: 42 },
        { kind: 'examine-item', item: { ...item, item: 'sibling' } }, { kind: 'item', item, excerptCharacters: 42 },
        { kind: 'examine-parts', investigram: item.investigram }] };
    }, input => {
      assert.deepEqual(input.responses.map(value => value.tool === 'contribution' ? value.purposes : value.tool),
        [['fixed-examination'], 'unavailable', ['guidance'], 'unavailable']);
      return { kind: 'ended' };
    }]);
    const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations[id]!, agent });
    const excerpts = production.deliveries.filter(value => value.kind === 'item' && value.coverage === 'excerpt');
    assert.deepEqual(excerpts.map(value => value.purposes), [['fixed-examination'], ['guidance']]);
    assert.ok(production.deliveries.every(value => value.kind !== 'item' || value.item.item === 'sibling' || value.coverage === 'excerpt'));
  });
}

for (const mode of ['whole', 'parts', 'separate guidance']) {
  test('decomposition preserves dependencies when acquiring ' + mode, async () => {
    const { ledger, entity, define, publish } = fixture();
    const attribute = define('existing'), inputEntry = publish(attribute, 'input');
    const invocationId = summaryInvocation(ledger, entity).invocation.id;
    const previous = submit(ledger, agentic(), [{ key: 'prior', qualification: caveat,
      attributes: [{ key: 'list', entity, type: 'collection', label: 'List', meaning: 'Independent observations' }],
      items: [{ key: 'text', type: 'prose', body: { text: 'Old' } }],
      declarations: [{ key: 'old', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'list' } },
        members: [{ kind: 'item', item: { investigram: { local: 'prior' }, item: 'text' } }] }] }], { invocation: invocationId });
    const old = previous.use('prior', 'old');
    const local = (item: string) => ({ investigram: { local: 'source' }, item });
    const member = (item: string) => ({ kind: 'item' as const, item: local(item) });
    const owner = submit(ledger, agentic(), handle => {
      handle.association(inputEntry);
      return [{ key: 'source', qualification: caveat,
        items: [{ key: 'table', type: 'test-table', body: { rows: ['row', 'large'.repeat(mode === 'whole' ? 1 : 13000)] } },
          { key: 'sibling', type: 'prose', body: { text: 'Sibling' } }],
        attributes: [{ key: 'extra', entity, type: 'concern', label: 'Extra', meaning: 'An independent question.' }],
        declarations: [
          { key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute: ledger.entryAttribute(old).key }, members: [member('sibling')] },
          { key: 'remove', operation: 'withdraw', displaces: [old], grounds: { text: 'No longer applies.' } }],
        options: [{ key: 'follow', meaning: 'Follow up', request: { operation: 'summarize', subjects: [{ subject: { kind: 'entity', entity } }] } }],
        illustrations: [{ key: 'picture', diagramType: 'test', inputs: [local('table')] }] }];
    }, { invocation: invocationId }).investigram('source');
    const invocation = ledger.invoke({ operation: 'decomposition', subjects: [{ role: null, subject: { kind: 'investigram', investigram: owner } }],
      context: [], parameters: {}, resultContract: null }).invocation;
    const agent = new ScriptedContributionAgent([input => {
      const first = input.responses[0];
      if (mode === 'whole') {
        assert.ok(first?.tool === 'contribution' && first.kind === 'contribution');
        return { kind: 'submit', contribution: proseContribution(input) };
      }
      assert.ok(first?.tool === 'unavailable' && first.recovery);
      assert.equal(first.recovery.complete, true);
      assert.equal(first.recovery.entries.length, 7);
      const requests = first.recovery.entries.map(part => part.kind === 'examine-item' ? { ...part, excerptCharacters: 42 } : part);
      const illustration = requests.find(part => part.kind === 'examine-metadata' && part.address.metadata === 'illustration');
      assert.ok(illustration?.kind === 'examine-metadata');
      return { kind: 'tools', requests: [...requests,
        ...(mode === 'separate guidance' ? [{ kind: 'metadata', address: illustration.address }] : [])] };
    }, input => {
      assert.ok(input.responses.every(response => response.tool === 'contribution'));
      assert.deepEqual(input.responses.slice(0, 7).map(response => response.purposes), Array(7).fill(['fixed-examination']));
      return { kind: 'submit', contribution: proseContribution(input) };
    }]);
    const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations.decomposition!, agent });
    const answer = production.investigrams[0]!;
    const receipts = ledger.publicationInputs(answer).deliveries;
    const fixed = receipts.filter(receipt => receipt.purposes.includes('fixed-examination'));
    assert.deepEqual(fixed.map(receipt => receipt.kind).sort(), ['association', 'declaration', 'definition', 'item', 'item', 'metadata', 'metadata']);
    assert.deepEqual(fixed.flatMap(receipt => receipt.kind === 'metadata' ? [receipt.address.metadata] : []), ['option', 'illustration']);
    assert.deepEqual(receipts.filter(receipt => receipt.purposes.includes('guidance')).map(receipt => receipt.kind),
      mode === 'separate guidance' ? ['metadata'] : []);
    const change = submit(ledger, agentic(), [{ key: 'revision', qualification: caveat,
      items: [{ key: 'new', type: 'prose', body: { text: 'New input.' } }],
      declarations: [{ key: 'replace', operation: 'supersede', target: { kind: 'entity', entity, attribute }, displaces: [inputEntry],
        grounds: { text: 'Revised input.' }, members: [{ kind: 'item', item: { investigram: { local: 'revision' }, item: 'new' } }] }] }]).use('revision', 'replace');
    assert.deepEqual(ledger.status.investigram(owner).producing.map(cause => cause.change), [change]);
    const causes = ledger.status.investigram(answer).producing;
    assert.deepEqual(causes, [], 'Metadata guidance does not import producer dependencies');
  });
}

test('whole examination pages expose only authorized addresses through private hosted handles', async () => {
  const { ledger, entity, define, publish } = fixture(), other = define('outside'), outside = publish(other, 'outside');
  const owner = submit(ledger, agentic(), [{ key: 'large', qualification: caveat,
    items: Array.from({ length: 32 }, (_, i) => ({ key: 'item-' + i, type: 'prose', body: { text: 'x'.repeat(2100) } })),
    attributes: [{ key: 'inside', entity, type: 'concern', label: 'Inside', meaning: 'Established here.' }] }]).investigram('large');
  const invocation = ledger.invoke({ operation: 'decomposition', subjects: [{ role: null, subject: { kind: 'investigram', investigram: owner } }],
    context: [], parameters: {}, resultContract: null }).invocation;
  const codec = contributionProtocol.codec();
  const agent = new ScriptedContributionAgent([input => {
    const first = input.responses[0];
    assert.ok(first?.tool === 'unavailable' && first.recovery?.next);
    assert.ok(JSON.stringify(first).length <= 60_000);
    const wire = (codec.message(input).responses as typeof input.responses)[0];
    assert.ok(wire?.tool === 'unavailable' && wire.recovery?.next);
    assert.equal(wire.recovery.entries.length, 32);
    assert.notEqual(wire.recovery.investigram, owner);
    assert.notEqual(wire.recovery.next, first.recovery.next);
    const reply = codec.tools({ requests: [{ kind: 'examine-parts', investigram: wire.recovery.investigram, continuation: wire.recovery.next }] });
    assert.ok(reply);
    return reply;
  }, input => {
    const wire = (codec.message(input).responses as typeof input.responses)[0];
    assert.ok(wire?.tool === 'contribution' && wire.kind === 'examine-parts');
    const page = wire.value as { entries: { informand: string }[]; next: string | null };
    assert.equal(page.next, null);
    assert.equal(page.entries.length, 1);
    assert.notEqual(page.entries[0]!.informand, entity);
    const reply = codec.tools({ requests: page.entries });
    assert.ok(reply);
    return reply;
  }, input => {
    assert.equal(input.responses[0]?.tool, 'contribution');
    return { kind: 'tools', requests: [{ kind: 'examine-definition', informand: entity, attribute: other },
      { kind: 'examine-declaration', declaration: outside }, { kind: 'examine-parts', investigram: outside.investigram },
      { kind: 'examine-metadata', address: { investigram: outside.investigram, metadata: 'option', key: 'absent' } }] };
  }, input => {
    assert.equal(input.responses.length, 4);
    for (const response of input.responses) {
      assert.ok(response.tool === 'unavailable' && !response.recovery);
      assert.match(response.limitations.join(' '), /outside the fixed object/);
    }
    return { kind: 'ended' };
  }]);
  const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations.decomposition!, agent });
  codec.close();
  assert.deepEqual(production.deliveries.filter(d => !d.purposes.includes('historical-review')).map(receipt => [receipt.kind, ...receipt.purposes]), [['definition', 'fixed-examination']]);
});

for (const inventory of ['current-only', 'all-history'] as const) for (const limit of [1, 32]) {
  test('oversized inventory address preserves the frozen remainder: ' + inventory + ', limit ' + limit, async () => {
    const { ledger, entity, define, publish } = fixture(), attribute = define('observations');
    const scope = { kind: 'entity' as const, entity, attribute };
    const oversized = 'x'.repeat(60_001);
    publish(attribute, oversized);
    const short = publish(attribute, 'short');
    const invocation = summaryInvocation(ledger, entity).invocation, capturedAt = ledger.position;
    const request = { kind: 'inventory', scope, inventory, limit };
    const agent = new ScriptedContributionAgent([() => ({ kind: 'tools', requests: [request] }), input => {
      const response = input.responses[0];
      assert.ok(response?.tool === 'contribution' && response.kind === 'inventory');
      assert.ok(JSON.stringify(response).length <= 60_000);
      const page = response.value as import('../src/lib/contributions/production.js').DeliveredInventory;
      assert.deepEqual([page.scope, page.inventory, page.listed, page.complete], [scope, inventory, [], false]);
      assert.ok(page.coverage?.next && page.coverage.omitted);
      assert.deepEqual([page.coverage.offset, page.coverage.total, page.coverage.capturedAt, page.coverage.complete], [0, 2, capturedAt, false]);
      return { kind: 'tools', requests: [{ ...request, continuation: page.coverage.next }] };
    }, input => {
      const response = input.responses[0];
      assert.ok(response?.tool === 'contribution' && response.kind === 'inventory');
      const page = response.value as import('../src/lib/contributions/production.js').DeliveredInventory;
      assert.deepEqual(page.listed, [short]);
      assert.deepEqual([page.coverage?.offset, page.coverage?.total, page.coverage?.capturedAt, page.coverage?.next], [1, 2, capturedAt, null]);
      return { kind: 'ended' };
    }]);
    const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id,
      operation: { id: 'summarize', method: 'test/summary@1', objective: 'List entries.' }, agent });
    assert.equal(agent.inputs[0]!.length, 3);
    const receipts = production.deliveries.filter(event => event.kind === 'scope');
    assert.deepEqual(receipts.map(event => [event.scope, event.inventory, event.listed, event.coverage?.capturedAt]),
      [[scope, inventory, [], capturedAt], [scope, inventory, [short], capturedAt]]);
    assert.equal(receipts[0]!.coverage?.population, receipts[1]!.coverage?.population);
    assert.ok(!JSON.stringify(production.deliveries).includes(oversized));
  });
}

test('an oversized locator leaves the remaining fixed parts accessible without inventing a shorter key', async () => {
  const { ledger } = fixture();
  const owner = submit(ledger, agentic(), [{ key: 'source', qualification: caveat, items: [
    { key: 'x'.repeat(61000), type: 'prose', body: { text: 'Too large to address.' } },
    { key: 'x', type: 'prose', body: { text: 'Still accessible.' } }] }]).investigram('source');
  const invocation = ledger.invoke({ operation: 'decomposition', subjects: [{ role: null, subject: { kind: 'investigram', investigram: owner } }],
    context: [], parameters: {}, resultContract: null }).invocation;
  const agent = new ScriptedContributionAgent([input => {
    const first = input.responses[0];
    assert.ok(first?.tool === 'unavailable' && first.recovery?.next && first.recovery.omitted);
    assert.deepEqual(first.recovery.entries, []);
    assert.ok(JSON.stringify(first).length <= 60_000);
    return { kind: 'tools', requests: [{ kind: 'examine-parts', investigram: first.recovery.investigram, continuation: first.recovery.next }] };
  }, input => {
    const next = input.responses[0];
    assert.ok(next?.tool === 'contribution' && next.kind === 'examine-parts');
    return { kind: 'tools', requests: (next.value as { entries: unknown[] }).entries };
  }, input => {
    assert.equal(input.responses[0]?.tool, 'contribution');
    return { kind: 'ended' };
  }]);
  const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations.decomposition!, agent });
  assert.deepEqual(production.deliveries.filter(d => !d.purposes.includes('historical-review')).map(receipt => receipt.kind === 'item' && receipt.item.item), ['x']);
});

test('review recovers a displaced answer from opening history without admitting later publications', async () => {
  const { ledger, entity } = fixture(), origin = summaryInvocation(ledger, entity);
  const answers: AssociationAddress[] = [];
  const publish = (index: number) => {
    const prior = answers.at(-1);
    const published = submit(ledger, agentic(), [{ key: 'owner', qualification: caveat,
      items: [{ key: 'text', type: 'prose', body: { text: 'Alternative ' + index } }],
      declarations: [{ key: 'answer', ...(prior ? { operation: 'supersede' as const, displaces: [prior], grounds: { text: 'Revised' } }
        : { operation: 'add' as const }), target: { kind: 'result', result: origin.result.id },
        members: [{ kind: 'item', item: { investigram: { local: 'owner' }, item: 'text' } }] }] }]).use('owner', 'answer');
    answers.push(published);
    return published;
  };
  for (let index = 0; index < 33; index++) publish(index);
  const invocation = summaryInvocation(ledger, entity, null, true).invocation;
  const agent = new ScriptedContributionAgent([input => {
    assert.ok(input.review);
    return { kind: 'tools', requests: [{ kind: 'inventory', scope: { kind: 'result', result: origin.result.id }, inventory: 'all-history', limit: 32 }] };
  }, input => {
    const first = input.responses[0];
    assert.ok(first?.tool === 'contribution' && first.kind === 'inventory');
    assert.deepEqual(first.purposes, ['historical-review']);
    const page = first.value as import('../src/lib/contributions/production.js').DeliveredInventory;
    assert.deepEqual(page.listed, answers.slice(0, 32));
    assert.ok(page.coverage?.next);
    const later = publish(34);
    return { kind: 'tools', requests: [{ kind: 'review-entry', entry: answers[0], content: true },
      { kind: 'review-entry', entry: later }, { kind: 'review-inventory', continuation: 'unissued' },
      { kind: 'review-inventory', continuation: page.coverage.next }] };
  }, input => {
    const [review, late, unknown, last] = input.responses;
    assert.ok(review?.tool === 'contribution');
    assert.deepEqual(review.purposes, ['historical-review']);
    assert.equal(late?.tool, 'unavailable');
    assert.equal(unknown?.tool, 'unavailable');
    assert.ok(last?.tool === 'contribution' && last.kind === 'review-inventory');
    assert.deepEqual(last.purposes, ['historical-review']);
    assert.deepEqual((last.value as import('../src/lib/contributions/production.js').DeliveredInventory).listed, [answers[32]]);
    return { kind: 'ended' };
  }]);
  const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id,
    operation: { id: 'summarize', method: 'test/summary@1', objective: 'Review prior work.' }, agent });
  assert.ok(production.deliveries.some(d => d.kind === 'association'
    && d.association.investigram === answers[0]!.investigram && d.purposes.includes('historical-review')));
});

test('name discovery preserves independent questions, qualified alternatives, origin, exact spelling and history', () => {
  const { entity, ledger } = fixture();
  const register = (key: string, label: string) => submit(ledger, agentic(), [{ key, attributes: [
    { key, entity, type: 'collection', label, meaning: key },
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
  assert.throws(() => add(purpose, 'Circuit Breaker', old), /compatible attributes/);
  add(architecture, 'Retry Controller', old);
  assert.deepEqual(ledger.lookupName('Circuit Breaker').matches, []);
  assert.equal(first.matches[0]!.standing.state, 'standing');
  assert.equal(ledger.lookupName('Circuit Breaker', { history: true }).matches[0]!.standing.state, 'displaced');
  add(operations, 'Circuit Breaker');
  assert.deepEqual(ledger.lookupName('Circuit Breaker', { history: true }).matches.map(value => value.attribute), [architecture, operations]);
});

for (const operation of ['clarification', 'examination', 'examine-content']) test(operation + ' separates the selected object from additional and requested support', async () => {
  const { ContentCatalog, proseContract } = await import('../src/lib/contributions/catalog.js');
  const { ContributionLedger } = await import('../src/lib/contributions/ledger.js');
  const { stateModelContract } = await import('../src/lib/contributions/state-model.js');
  const { session, observation, fixtureInvestigations } = await import('./contribution-helpers.js');
  const ledger = new ContributionLedger({ session, investigations: { ...fixtureInvestigations(), ...Object.fromEntries(['model', 'premise'].map(id =>
    [id, { ...observation, id, subjects: ['scope'], cardinality: 'one' }])) }, catalog: new ContentCatalog([proseContract, stateModelContract]), resolvesRecord: () => false });
  const inquiry = (operation: string) => ledger.invoke({ operation, subjects: [{ role: null, subject: { kind: 'scope', scope: 'configured-project' } }], context: [], parameters: {}, resultContract: null }).result.id;
  const basis = submit(ledger, agentic(), [{ key: 'basis', qualification: caveat,
    items: [{ key: 'text', type: 'prose', body: { text: 'Independent premise.' } }],
    declarations: [{ key: 'premise', operation: 'add', target: { kind: 'result', result: inquiry('premise') },
      members: [{ kind: 'item', item: { investigram: { local: 'basis' }, item: 'text' } }] }] }]).use('basis', 'premise');
  const result = inquiry('model');
  const source = submit(ledger, agentic(), handle => {
    handle.association(basis);
    return [{ key: 'source', qualification: caveat, items: [{ key: 'model', type: 'state-model', body: {
      bearer: { role: 'one connection' }, states: [{ key: 'idle', label: 'Idle' }], initial: { kind: 'unknown' },
      transitions: [], coverage: { states: 'some', transitions: 'unknown' } } }],
      declarations: [{ key: 'model', operation: 'add', target: { kind: 'result', result },
        members: [{ kind: 'item', item: { investigram: { local: 'source' }, item: 'model' } }] }] }];
  }, { invocation: ledger.result(result).origin });
  const entry = source.use('source', 'model'), item = source.item('source', 'model');
  const designation = { kind: 'designation' as const, association: entry };
  const subject: SubjectRef = operation === 'clarification' ? { kind: 'content', item, component: 'state:idle' } : designation;
  async function run(mode: 'fixed' | 'context' | 'lookup') {
    const { invocation } = ledger.invoke({ operation, subjects: [{ role: null, subject }],
      context: mode === 'context' ? [designation] : [], parameters: {}, resultContract: null }, { fresh: true });
    const agent = new ScriptedContributionAgent([input => mode === 'lookup'
      ? { kind: 'tools', requests: [{ kind: 'entry', entry, content: true }] }
      : { kind: 'submit', contribution: proseContribution(input) },
      input => ({ kind: 'submit', contribution: proseContribution(input) })]);
    const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations[operation]!, agent });
    const id = production.investigrams[0]!;
    const receipts = ledger.publicationInputs(id).deliveries;
    const fixed = receipts.find(d => d.kind === 'item' && d.item.investigram === item.investigram && d.purposes.includes('fixed-examination'));
    assert.ok(fixed?.kind === 'item' && fixed.coverage === 'complete');
    assert.equal(fixed.component, subject.kind === 'content' ? subject.component : undefined);
    assert.equal(receipts.some(d => d.kind === 'association' && d.association.investigram === entry.investigram && d.purposes.includes('support')), mode === 'lookup');
    return () => ledger.status.investigram(id).producing.map(c => c.change);
  }
  const fixed = await run('fixed'), context = await run('context'), lookup = await run('lookup');
  const remove = (address: AssociationAddress) => submit(ledger, agentic(), [{ key: 'remove', qualification: caveat,
    declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [address], grounds: { text: 'No longer endorsed.' } }] }], { invocation: ledger.result(ledger.entryAttribute(address).maintainer!).origin }).use('remove', 'withdraw');
  const direct = remove(entry);
  assert.deepEqual(fixed(), []);
  assert.deepEqual(context(), []);
  assert.deepEqual(lookup(), [direct]);
  const indirect = remove(basis);
  assert.deepEqual(fixed(), []);
  assert.deepEqual(context(), []);
  assert.deepEqual(lookup(), [direct, indirect]);
});

test('an oversized fixed interpretation can recover its grounds and excerpt without widening the selection', async () => {
  const { ledger, entity } = fixture(), origin = summaryInvocation(ledger, entity);
  const member = (item: string) => ({ kind: 'item' as const, item: { investigram: { local: 'work' }, item } });
  const source = submit(ledger, agentic(), [{ key: 'work', qualification: caveat,
    items: [{ key: 'a', type: 'prose', body: { text: 'Selected material ' + 'x'.repeat(80_000) } },
      { key: 'b', type: 'prose', body: { text: 'Other material' } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: origin.result.id },
      members: [member('a'), member('b')], interpretations: ['a', 'b'].map(key =>
        ({ key, members: [member(key)], grounds: 'Reason for ' + key, limitations: ['Scope of ' + key] })) }] }]);
  const entry = source.use('work', 'answer'), item = source.item('work', 'a');
  const invocation = ledger.invoke({ operation: 'examination', subjects: [{ role: null,
    subject: { kind: 'designation', association: entry, interpretation: 'a' } }], context: [], parameters: {}, resultContract: null }).invocation;
  const agent = new ScriptedContributionAgent([input => {
    assert.equal(input.responses[0]!.tool, 'unavailable');
    return { kind: 'tools', requests: [
      { kind: 'examine-entry', entry, interpretation: 'a' }, { kind: 'examine-entry', entry },
      { kind: 'examine-member', entry, item, excerptCharacters: 42 },
      { kind: 'examine-entry', entry, interpretation: 'b' },
      { kind: 'examine-member', entry, item: source.item('work', 'b') },
      { kind: 'references', referent: entity }] };
  }, input => {
    assert.deepEqual(input.responses.map(value => value.tool === 'contribution' ? value.purposes : value.tool),
      [['fixed-examination'], ['fixed-examination'], ['fixed-examination'], 'unavailable', 'unavailable', ['guidance']]);
    for (const response of input.responses.slice(0, 3)) {
      assert.match(JSON.stringify(response), /Reason for a/);
      assert.doesNotMatch(JSON.stringify(response), /Reason for b|Scope of b|Other material/);
    }
    return { kind: 'ended' };
  }]);
  const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations.examination!, agent });
  assert.deepEqual(production.deliveries.flatMap(value => value.kind === 'association' ? [value.interpretation] : []), ['a', 'a', 'a']);
  assert.deepEqual(production.deliveries.flatMap(value => value.kind === 'item' ? [value.item] : []), [item]);
});
