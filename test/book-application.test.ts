import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { openApplication, SessionClosed } from '../src/lib/application/index.js';
import type { InvocationRequest } from '../src/lib/application/index.js';
import { applicationCatalog, captureApplicationCatalog } from '../src/lib/application/catalog.js';

for (const name of ['global-book-survey', 'local-book-survey'] as const) {
  test(`application assembly protects the ` + name + ` route`, () => {
    const operations = { ...applicationCatalog.operations, [name]: { ...applicationCatalog.operations[name]!, resultContracts: [null] } };
    assert.throws(() => captureApplicationCatalog({ ...applicationCatalog, operations }), /survey contract/);
  });
}

/** A prospective human-facing binding; registration and inspection must not execute it. */
const catalog = { ...applicationCatalog, operations: { ...applicationCatalog.operations,
  'project-overview': { id: 'project-overview', maintenance: { answers: 'required' as const, dynamic: false }, audience: 'human-facing' as const, domain: 'architecture' as const, subject: 'project' as const,
    method: 'test/project-overview@1', objective: 'Explain the configured project from the selected perspective.',
    parameters: { perspective: { meaning: 'What to explain', choices: ['responsibilities', 'interactions'] } } },
} };
const question = (perspective: string): InvocationRequest => ({ operation: 'project-overview', subjects: [{ role: null, subject: { kind: 'scope', scope: 'configured-project' } }],
  parameters: { perspective }, context: [], resultContract: null });

test('direct application book access registers without inference and exposes exact immutable maps through its own lifecycle', async () => {
  const opened = await openApplication({ configPath: path.resolve('fixtures/exports/tsconfig.json') }, {}, catalog);
  assert.equal(opened.status, 'opened'); if (opened.status !== 'opened') return;
  const session = opened.session;
  try {
    const first = await session.book.registerPage(question('responsibilities'));
    assert.ok(first.kind === 'page-node');
    const before = await session.book.map(), serialized = JSON.stringify(before);
    assert.equal(before.pages.length, 1);
    assert.equal(before.pages[0]!.answers.length, 0);
    assert.equal((await session.book.registerPage(question('responsibilities'))).id, first.id);
    for (const designation of [{ kind: 'selection' as const, subject: { kind: 'result' as const, result: first.result } },
      { kind: 'reference' as const, value: first.result }]) {
      const inspected = await session.execute({ kind: 'lens', lens: 'inspect', designation });
      assert.ok(inspected.kind === 'answer' && inspected.answer.content.contract === 'contribution-inspection');
      const projection = inspected.answer.content.value.projection;
      assert.deepEqual(projection.questions?.map(entry => entry.request), [question('responsibilities')]);
      assert.deepEqual(projection.investigations, []);
      assert.deepEqual(projection.uses, []);
    }
    const second = await session.book.registerPage(question('interactions'));
    assert.ok(second.kind === 'page-node');
    assert.equal('establishRelationship' in session.book, false);
    await assert.rejects(session.book.discover({ kind: 'relationships', endpoint: second.id, other: first.id } as never), /one endpoint/);
    assert.deepEqual((await session.book.discover({ kind: 'relationships', endpoint: second.id })).entries, []);
    const current = await session.book.map();
    assert.equal(current.pages.length, 2); assert.equal(current.relationships.length, 0);
    assert.notEqual(current.id, before.id);
    assert.equal(JSON.stringify(await session.book.exactMap(before.id)), serialized);
    await assert.rejects(session.book.registerPage(question('invented')), /parameter/);
    assert.ok(Object.isFrozen(current.pages[0]!.node));
    await session.close();
    assert.equal(JSON.stringify(before), serialized, 'captured output remains readable without a live Session');
    await assert.rejects(session.book.map(), SessionClosed);
  } finally { await session.close(); }
});

test('Session ledger catalog capture is explicit and rejects late or mismatched declarations', async () => {
  const { sessionLedger } = await import('../src/lib/contributions/modules.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const { session } = await import('./contribution-helpers.js');
  const store = new MemoryProgramRecordStore();
  const ledger = sessionLedger(store, session, catalog.operations);
  assert.equal(sessionLedger(store, session), ledger);
  assert.equal(sessionLedger(store, session, structuredClone(catalog.operations)), ledger);
  assert.throws(() => sessionLedger(store, session, applicationCatalog.operations), /already captured/);
  const early = new MemoryProgramRecordStore();
  sessionLedger(early, session);
  assert.throws(() => sessionLedger(early, session, catalog.operations), /already captured/);
  const resolver = () => undefined, customStore = new MemoryProgramRecordStore();
  const custom = sessionLedger(customStore, session, undefined, resolver);
  assert.equal(sessionLedger(customStore, session), custom);
  assert.equal(sessionLedger(customStore, session, undefined, resolver), custom);
  assert.throws(() => sessionLedger(customStore, session, undefined, () => undefined), /resolver was already captured/);
  assert.throws(() => sessionLedger(store, session, undefined, resolver), /resolver was already captured/);
  assert.equal(ledger.registerPage(question('responsibilities')).kind, 'page-node');
});
