/** One application Session from empty guide through local and fresh work. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { trial } from './trial.mjs';
import { openApplication } from '../../_build/src/lib/application/index.js';
import { applicationCatalog, captureApplicationCatalog } from '../../_build/src/lib/application/catalog.js';

const destinations = JSON.parse(readFileSync(new URL('../book-organization/representative-repertoire.json', import.meta.url)));
const catalog = { ...applicationCatalog, operations: { ...applicationCatalog.operations, ...destinations },
  repertoire: [...Object.keys(destinations), 'functionality', 'state-behavior'].map(operation => ({ operation, implementation: 'dialog' })) };

const singleSurvey = process.argv[5] === '--global-only';
await trial(async ({ agent, record, phase, configPath }) => {
  record({ catalog: captureApplicationCatalog(catalog) });
  const opened = await openApplication({ configPath }, { investigation: { agent, onReport: report => record({ report }) } }, catalog);
  assert.equal(opened.status, 'opened');
  const { session } = opened;
  try {
    const before = await session.book.map();
    record({ before });
    async function run(label, request) {
      phase(label);
      const start = performance.now(), calls = session.usage().calls;
      const result = await session.execute(request);
      const elapsed = performance.now() - start;
      const projection = result.answer?.content?.value?.projection;
      const inquiry = projection?.question?.result ?? result.reporting?.contribution?.result;
      const outcome = result.reporting?.contribution?.outcome?.kind ?? result.kind;
      const map = await session.book.map();
      const history = inquiry ? await session.book.inquiry(inquiry) : null;
      record({ request, result, outcome, history, map, elapsed });
      console.log(label, outcome, session.usage().calls - calls, map.pages.length, map.tags.length, map.relationships.length);
      if (!singleSurvey && projection && !result.failed && !request.fresh) {
        const used = session.usage().calls;
        const reused = await session.execute(request);
        assert.equal(session.usage().calls, used);
        assert.equal(reused.answer.content.value.projection.question.result, inquiry);
        record({ reused: inquiry, calls: 0 });
      }
      return projection;
    }
    const global = { kind: 'global-book-survey' };
    await run('global', global);
    if (!singleSurvey) {
      const page = await run('breaker', { kind: 'lens', lens: 'state-behavior', designation: { kind: 'name', value: 'circuit-breaker-policy' } });
      if (page) {
        const node = await session.book.registerPage(page.question.request);
        await run('local', { kind: 'local-book-survey', node: node.id });
      }
      await run('fresh', { ...global, fresh: true });
    }
    phase('inspect');
    assert.deepEqual(await session.book.exactMap(before.id), before);
    for (const investigation of Object.keys(catalog.operations)) {
      const scope = { kind: 'questions', investigation };
      let continuation;
      do {
        const page = await session.book.discover(scope, { continuation });
        for (const { question } of page.entries) record({ question, history: await session.book.inquiry(question.result) });
        continuation = page.next;
      } while (continuation);
    }
  } finally { await session.close(); }
}, 0, singleSurvey);
