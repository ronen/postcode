/** Focused M4 live trial through the public application request path.
 * node scripts/book-organization/run-organizing-trial.mjs spec.json
 * Spec: { id, project, output, budget, stages?, repertoire?, destinationOperations?, localRequest?, existingPages?, situationNeed? }. Output must be new; budget is a finite request ledger.
 */
import assert from 'node:assert/strict';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { openApplication } from '../../_build/src/lib/application/index.js';
import { applicationCatalog, captureApplicationCatalog } from '../../_build/src/lib/application/catalog.js';
import { productionChatGPTCredentials } from '../../_build/src/lib/application/accounts.js';
import { chatGPTDialogAgent } from '../../_build/src/lib/investigation/openai/contribution-protocol.js';
import { methods } from '../../_build/src/lib/identity.js';
import { requestBudget } from '../module-investigation/request-budget.mjs';

const spec = JSON.parse(readFileSync(process.argv[2], 'utf8'));
for (const key of ['project', 'output', 'budget']) assert.ok(path.isAbsolute(spec[key]));
mkdirSync(spec.output, { recursive: false, mode: 0o700 });
const save = (name, value) => writeFileSync(path.join(spec.output, name), JSON.stringify(value, null, 2) + '\n', { mode: 0o600 });
const append = (name, value) => appendFileSync(path.join(spec.output, name), JSON.stringify(value) + '\n', { mode: 0o600 });
const definitions = { ...applicationCatalog, operations: { ...applicationCatalog.operations,
  'project-guide': { id: 'project-guide', audience: 'human-facing', domain: 'architecture', subject: 'project', method: 'trial/project-guide@1', resultContracts: [null],
    objective: 'Explain the configured project through a specific architectural perspective. Use for broader context around focused pages.',
    parameters: { perspective: { meaning: 'responsibilities: division of work and boundaries; interactions: cooperation and significant call paths; state: what persists across calls and who controls it. Choose the perspective that answers the context need.', choices: ['responsibilities', 'interactions', 'state'] } } },
  'explain-account': { id: 'explain-account', audience: 'human-facing', domain: 'subjects', subject: 'selected-content', method: 'trial/explain-account@1', resultContracts: [null],
    objective: 'Explain an exact retained account or finding, preserving its qualifications. Use when a retained account supplies the desired architectural or organizing context.' },
  ...spec.destinationOperations,
}, repertoire: spec.repertoire ?? [{ operation: 'project-guide', implementation: 'stub' }, { operation: 'explain-account', implementation: 'stub' }] };
const budget = requestBudget(spec.budget);
let stage, attempt, ordinal, session;
const interrupt = () => { void session?.interrupt(); };
process.once('SIGINT', interrupt);
try {
  const hosted = chatGPTDialogAgent(await (await productionChatGPTCredentials()).session(), {
    fetch: async (url, options) => {
      assert.equal(String(url), 'https://api.openai.com/v1/responses');
      ordinal = budget.reserve(spec.id); if (ordinal === null) throw new Error('Trial request cap reached');
      try { const response = await fetch(url, options); budget.record(ordinal, { status: 'headers', stage, httpStatus: response.status }); return response; }
      catch (error) { budget.record(ordinal, { status: 'transport-failed', stage }); throw error; }
    },
    onExchange: exchange => { append('exchanges.jsonl', { stage, attempt, ordinal, ...exchange }); if (ordinal) budget.record(ordinal, { status: 'response', stage, usage: exchange.response?.usage ?? null }); },
  });
  const agent = { identity: hosted.identity, open() { const conversation = hosted.open(); return { close: () => conversation.close(), exchange(input, signal, usage) {
    attempt = input.attempt; append('inputs.jsonl', { stage, input }); return conversation.exchange(input, signal, usage);
  } }; } };
  const opened = await openApplication({ configPath: spec.project, excludedOutputDirectories: [spec.output] }, { investigation: { agent,
    onReport: report => append('attempts.jsonl', { stage, report }) } }, definitions);
  assert.equal(opened.status, 'opened'); session = opened.session;
  save('spec.json', spec); save('methods.json', methods); save('catalog.json', captureApplicationCatalog(definitions));
  assert.equal(session.usage().calls, 0);
  for (const request of spec.existingPages ?? []) await session.book.registerPage(request);
  save('initial-map.json', await session.book.map());
  for (stage of spec.stages ?? ['survey', 'local', 'situation']) {
    let request;
    if (stage === 'survey' || stage === 'fresh-survey') request = { kind: 'book-survey', ...(stage === 'fresh-survey' ? { fresh: true } : {}) };
    if (stage === 'local') request = spec.localRequest ?? { kind: 'lens', lens: 'summarize', designation: { kind: 'name', value: 'counter' } };
    if (stage === 'situation') {
      const local = JSON.parse(readFileSync(path.join(spec.output, 'local.json'), 'utf8')).answer.content.value.projection;
      const page = await session.book.registerPage(local.question.request);
      request = { kind: 'page-situation', page: page.id, answers: local.alternatives.map(answer => ({ designation: answer.designation })),
        need: spec.situationNeed ?? 'Suggest suitable tags and broader or contrasting context for this local answer. Reuse justified existing destinations where they fit; investigate a specific gap only when useful.' };
    }
    assert.ok(request, `Unknown trial stage: ${stage}`);
    save(`${stage}-request.json`, request); save(`${stage}-before-map.json`, await session.book.map());
    const result = await session.execute(request);
    save(`${stage}.json`, result); save(`${stage}-work.json`, session.work()); save(`${stage}-map.json`, await session.book.map());
    const accepted = [];
    for (const change of result.reporting?.organizing?.acceptedChanges ?? []) if (change.operation !== 'withdraw') {
      accepted.push({ change, support: await session.book.acquire({ association: { investigram: change.investigram, declaration: change.declaration } }) });
    }
    save(`${stage}-accepted.json`, accepted);
    // Inspect independent work even when it was reused or never placed on the map.
    const nested = [];
    for (const { current, outcome } of result.attribution.work) {
      if (current.role !== 'nested-evaluation' || !outcome.execution) continue;
      const origin = { caller: current.attempt, sequence: current.sequence, production: outcome.records[0] };
      for (const { designation } of outcome.execution.answers) {
        nested.push({ ...origin, designation, support: await session.book.acquire({ association: designation }) });
      }
      for (const item of outcome.execution.partial?.retained ?? []) {
        nested.push({ ...origin, item, support: await session.book.acquire({ item }) });
      }
    }
    save(`${stage}-nested.json`, nested);
    assert.equal(result.kind, 'answer'); assert.equal(result.failed, false);
    if (stage !== 'local') assert.equal(result.answer.content.value.projection.fulfillment, 'fulfilled');
    if (stage !== 'fresh-survey') {
      const { fresh: _fresh, ...ordinaryRequest } = request;
      const before = session.usage().calls, reused = await session.execute(ordinaryRequest);
      assert.equal(session.usage().calls, before, 'ordinary request must reuse without a new provider call');
      assert.equal(reused.answer.content.value.projection.question.result, result.answer.content.value.projection.question.result);
    }
    process.stdout.write(JSON.stringify({ stage, kind: result.kind, failed: result.failed, fulfillment: result.answer?.content.value.projection.fulfillment, calls: session.usage().calls }) + '\n');
  }
  const questions = {};
  for (const investigation of Object.keys(captureApplicationCatalog(definitions).operations)) {
    let page = await session.book.discover({ kind: 'questions', investigation });
    const pages = [page];
    while (page.next) { page = await session.book.discover({ kind: 'questions', investigation }, { continuation: page.next }); pages.push(page); }
    questions[investigation] = pages;
  }
  save('questions.json', questions);

} finally { await session?.close(); process.removeListener('SIGINT', interrupt); budget.close(); }
