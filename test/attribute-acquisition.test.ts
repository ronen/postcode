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
  assert.deepEqual(history.pending(), []);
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
  const { ledger, entity, define } = fixture();
  const other = submit(ledger, agentic(), [{ key: 'other', qualification: caveat, entities: [{ key: 'other', entityKind: 'queue' }] }]).entity('other');
  const subjects = [entity, other];
  for (const subject of subjects) submit(ledger, agentic(), [{ key: 'definitions', attributes: Array.from({ length: 47 }, (_, i) => ({
    key: 'key' + i, entity: subject, type: 'concern', label: 'Question', meaning: 'Question ' + i,
  })) }]);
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
      assert.deepEqual(response.purposes, ['support']);
    });
    define('later');
    return { kind: 'tools', requests: [{ kind: 'entity-context', entity }, { kind: 'attribute-catalogue', informand: other }] };
  }, input => {
    assert.equal(input.notices.length, 1);
    assert.equal(input.notices[0]!.operation, 'establish');
    return { kind: 'ended' };
  }]);
  const operation = { id: 'summarize', method: 'test/summary@1', objective: 'Compare subjects.' };
  const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation, agent });
  const receipts = production.deliveries.filter(event => event.kind === 'attribute-catalogue');
  assert.deepEqual(receipts.map(event => [event.informand, event.listed.length, event.coverage.total, !!event.coverage.next]),
    [[entity, 47, 47, false], [other, 47, 47, false], [entity, 32, 48, true], [other, 32, 47, true]]);
  const stopped = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation, agent: new ScriptedContributionAgent([]),
    bounds: { calls: 1, toolCalls: 4, milliseconds: 60_000, characters: 1 } });
  assert.equal(stopped.outcome.kind, 'limit-stop');
  assert.deepEqual(stopped.production.deliveries, []);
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
        [['fixed-examination'], 'unavailable', ['support'], 'unavailable']);
      return { kind: 'ended' };
    }]);
    const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations[id]!, agent });
    const excerpts = production.deliveries.filter(value => value.kind === 'item' && value.coverage === 'excerpt');
    assert.deepEqual(excerpts.map(value => value.purposes), [['fixed-examination'], ['support']]);
    assert.ok(production.deliveries.every(value => value.kind !== 'item' || value.item.item === 'sibling' || value.coverage === 'excerpt'));
  });
}

for (const mode of ['whole', 'parts', 'separate support']) {
  test('decomposition preserves dependencies when acquiring ' + mode, async () => {
    const { ledger, entity, define, publish } = fixture();
    const attribute = define('existing'), inputEntry = publish(attribute, 'input'), old = publish(attribute, 'old');
    const local = (item: string) => ({ investigram: { local: 'source' }, item });
    const member = (item: string) => ({ kind: 'item' as const, item: local(item) });
    const owner = submit(ledger, agentic(), handle => {
      handle.association(inputEntry);
      return [{ key: 'source', qualification: caveat,
        items: [{ key: 'table', type: 'test-table', body: { rows: ['row', 'large'.repeat(mode === 'whole' ? 1 : 13000)] } },
          { key: 'sibling', type: 'prose', body: { text: 'Sibling' } }],
        attributes: [{ key: 'extra', entity, type: 'concern', label: 'Extra', meaning: 'An independent question.' }],
        declarations: [
          { key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute }, members: [member('sibling')] },
          { key: 'remove', operation: 'withdraw', displaces: [old], grounds: { text: 'No longer applies.' } }],
        options: [{ key: 'follow', meaning: 'Follow up', request: { operation: 'summarize', subjects: [{ subject: { kind: 'entity', entity } }] } }],
        illustrations: [{ key: 'picture', diagramType: 'test', inputs: [local('table')] }],
        inconsistencies: [{ key: 'conflict', endpoints: [member('table'), member('sibling')], grounds: { text: 'Disagreement.' } }] }];
    }).investigram('source');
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
      assert.equal(first.recovery.entries.length, 8);
      const requests = first.recovery.entries.map(part => part.kind === 'examine-item' ? { ...part, excerptCharacters: 42 } : part);
      const report = requests.find(part => part.kind === 'examine-metadata' && part.address.metadata === 'inconsistency');
      assert.ok(report?.kind === 'examine-metadata');
      return { kind: 'tools', requests: [...requests,
        ...(mode === 'separate support' ? [{ kind: 'metadata', address: report.address }] : [])] };
    }, input => {
      assert.ok(input.responses.every(response => response.tool === 'contribution'));
      assert.deepEqual(input.responses.slice(0, 8).map(response => response.purposes), Array(8).fill(['fixed-examination']));
      return { kind: 'submit', contribution: proseContribution(input) };
    }]);
    const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations.decomposition!, agent });
    const answer = production.investigrams[0]!;
    const receipts = ledger.publicationInputs(answer).deliveries;
    const fixed = receipts.filter(receipt => receipt.purposes.includes('fixed-examination'));
    assert.deepEqual(fixed.map(receipt => receipt.kind).sort(), ['association', 'declaration', 'definition', 'item', 'item', 'metadata', 'metadata', 'metadata']);
    assert.deepEqual(fixed.flatMap(receipt => receipt.kind === 'metadata' ? [receipt.address.metadata] : []), ['option', 'illustration', 'inconsistency']);
    assert.deepEqual(receipts.filter(receipt => receipt.purposes.includes('support')).map(receipt => receipt.kind),
      mode === 'separate support' ? ['metadata'] : []);
    const change = submit(ledger, agentic(), [{ key: 'revision', qualification: caveat,
      items: [{ key: 'new', type: 'prose', body: { text: 'New input.' } }],
      declarations: [{ key: 'replace', operation: 'supersede', target: { kind: 'entity', entity, attribute }, displaces: [inputEntry],
        grounds: { text: 'Revised input.' }, members: [{ kind: 'item', item: { investigram: { local: 'revision' }, item: 'new' } }] }] }]).use('revision', 'replace');
    assert.deepEqual(ledger.status.investigram(owner).producing.map(cause => cause.change), [change]);
    const causes = ledger.status.investigram(answer).producing;
    assert.deepEqual(causes.map(cause => cause.change), mode === 'separate support' ? [change] : []);
    if (mode === 'separate support') assert.deepEqual(causes[0]!.routes, [{ kind: 'inherited', from: owner }]);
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
  assert.deepEqual(production.deliveries.map(receipt => [receipt.kind, ...receipt.purposes]), [['definition', 'fixed-examination']]);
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
      publish(attribute, 'later');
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
  assert.deepEqual(production.deliveries.map(receipt => receipt.kind === 'item' && receipt.item.item), ['x']);
});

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

for (const operation of ['clarification', 'examination', 'examine-content']) test(operation + ' separates the selected object from additional and requested support', async () => {
  const { ContentCatalog, proseContract } = await import('../src/lib/contributions/catalog.js');
  const { ContributionLedger } = await import('../src/lib/contributions/ledger.js');
  const { stateModelContract } = await import('../src/lib/contributions/state-model.js');
  const { session } = await import('./contribution-helpers.js');
  const ledger = new ContributionLedger({ session, catalog: new ContentCatalog([proseContract, stateModelContract]), resolvesRecord: () => false });
  const inquiry = (operation: string) => ledger.invoke({ operation, subjects: [], context: [], parameters: {}, resultContract: null }).result.id;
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
  });
  const entry = source.use('source', 'model'), item = source.item('source', 'model');
  const designation = { kind: 'designation' as const, association: entry };
  const subject: SubjectRef = operation === 'clarification' ? { kind: 'content', item, component: 'state:idle' } : designation;
  async function run(mode: 'fixed' | 'context' | 'lookup') {
    const { invocation } = ledger.invoke({ operation, subjects: [{ role: null, subject }],
      context: mode === 'context' ? [designation] : [], parameters: {}, resultContract: null }, { fresh: true });
    const agent = new ScriptedContributionAgent([input => mode === 'lookup'
      ? { kind: 'tools', requests: [{ kind: 'designations', result, content: true }] }
      : { kind: 'submit', contribution: proseContribution(input) },
      input => ({ kind: 'submit', contribution: proseContribution(input) })]);
    const { production } = await conductDialog({ ...offline, ledger, invocation: invocation.id, operation: contributionOperations[operation]!, agent });
    const id = production.investigrams[0]!;
    const receipts = ledger.publicationInputs(id).deliveries;
    const fixed = receipts.find(d => d.kind === 'item' && d.item.investigram === item.investigram && d.purposes.includes('fixed-examination'));
    assert.ok(fixed?.kind === 'item' && fixed.coverage === 'complete');
    assert.equal(fixed.component, subject.kind === 'content' ? subject.component : undefined);
    assert.equal(receipts.some(d => d.kind === 'association' && d.association.investigram === entry.investigram && d.purposes.includes('support')), mode !== 'fixed');
    return () => ledger.status.investigram(id).producing.map(c => c.change);
  }
  const fixed = await run('fixed'), context = await run('context'), lookup = await run('lookup');
  const remove = (address: AssociationAddress) => submit(ledger, agentic(), [{ key: 'remove', qualification: caveat,
    declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [address], grounds: { text: 'No longer endorsed.' } }] }]).use('remove', 'withdraw');
  const direct = remove(entry);
  assert.deepEqual(fixed(), []);
  assert.deepEqual(context(), [direct]);
  assert.deepEqual(lookup(), [direct]);
  const indirect = remove(basis);
  assert.deepEqual(fixed(), []);
  assert.deepEqual(context(), [direct, indirect]);
  assert.deepEqual(lookup(), [direct, indirect]);
});
