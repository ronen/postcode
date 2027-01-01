/** Slice 4 verification. Keep the input, output and finite request ledger separate.
 * No investigator receives trial-only instructions or a prepared answer. */
import { trialAgent } from '../trial-agent.mjs';
import assert from 'node:assert/strict';
import { appendFileSync, cpSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { requestBudget } from '../module-investigation/request-budget.mjs';
import { openApplication } from '../../_build/src/lib/application/index.js';
import { applicationCatalog } from '../../_build/src/lib/application/catalog.js';
import { productionChatGPTCredentials } from '../../_build/src/lib/application/accounts.js';
import { chatGPTDialogAgent, contributionWireProtocol } from '../../_build/src/lib/investigation/openai/contribution-protocol.js';
import { methods } from '../../_build/src/lib/identity.js';
import { sessionLedger, moduleEntity } from '../../_build/src/lib/contributions/modules.js';
import { contributionEvaluation } from '../../_build/src/lib/contributions/evaluation.js';
import { resultContract } from '../../_build/src/lib/contributions/operations.js';
import { sharedCeiling } from '../../_build/src/lib/investigation/request-budget.js';
import { InvestigationUsage } from '../../_build/src/lib/investigation/usage.js';
import { openTypeScriptProject } from '../../_build/src/lib/typescript/project.js';
import { evaluateModules } from '../../_build/src/lib/evaluation.js';
import { MemoryProgramRecordStore } from '../../_build/src/lib/memory-store.js';
import { evidenceAccess } from '../../_build/src/lib/evidence-access.js';

const [, , output, file, scenario, consent] = process.argv;
assert.ok(['module', 'options', 'accounts', 'architecture', 'focused', 'global', 'local', 'nested', 'nested-short', 'guidance'].includes(scenario));
assert.equal(consent, '--send-fixture-to-openai');
mkdirSync(output, { mode: 0o700 });
const root = path.resolve(output, 'fixture');
cpSync('fixtures/module-investigation-assessment', root, { recursive: true });
execFileSync('git', ['init', '--quiet', root]);
const configPath = path.join(root, 'tsconfig.json');
let stage = 'setup', operation, ordinal, stopped = false;
const log = data => appendFileSync(path.join(output, 'trial.jsonl'), JSON.stringify({ stage, ...data }) + '\n', { mode: 0o600 });
const budget = requestBudget(file);
try {
  const hosted = chatGPTDialogAgent(await (await productionChatGPTCredentials()).session(), {
    fetch: async (url, options) => {
      assert.equal(String(url), 'https://api.openai.com/v1/responses');
      if (stopped) throw new Error('Trial stopped');
      ordinal = budget.reserve(path.basename(output));
      if (ordinal === null) { stopped = true; throw new Error('Trial request ceiling reached'); }
      try {
        const response = await fetch(url, options);
        budget.record(ordinal, { stage, operation, status: 'headers', httpStatus: response.status });
        if (!response.ok) stopped = true;
        return response;
      } catch (error) {
        stopped = true;
        budget.record(ordinal, { stage, operation, status: 'transport-failed' });
        throw error;
      }
    },
    onExchange: exchange => {
      if (ordinal) budget.record(ordinal, { status: exchange.failure ? 'failed' : 'response',
        usage: exchange.response?.usage ?? null, failure: exchange.failure?.code ?? null });
      log({ ordinal, operation, exchange });
      ordinal = undefined;
    },
  });
  log({ methods, contributionWireProtocol, identity: hosted.identity });
  const agent = trialAgent(hosted, exchange => async (input, signal, usage) => {
    operation = input.request.operation;
    log({ input });
    const reply = await exchange(input, signal, usage);
    log({ operation, reply });
    return reply;
  });
  if (['accounts', 'architecture', 'focused'].includes(scenario)) await accounts(agent);
  else await application(agent);
} finally {
  budget.close();
}

function record(outcome, data) {
  log({ outcome, data });
  console.log(JSON.stringify({ stage, outcome }));
  if (stopped) throw new Error('Trial stopped at transport or request limit');
}

// Author two versions of a small fixture note to supply a displaced selection and exact questions.
// Every requested investigation runs through the normal production agent.
function scriptedNotes() {
  return { identity: { provider: 'postcode-test', model: 'fixture-notes', configuration: {}, origin: 'scripted' },
    open() { return { close() {}, async exchange(input) {
      const { result } = input.request, previous = input.review.assessment;
      const target = { informand: result, attribute: 'answers' };
      const item = { investigram: { local: 'notes' }, item: 'subject' };
      const text = previous ? 'The sequence increments before the new value is returned.' : 'The sequence advances on calls.';
      const options = previous ? [{
        key: 'both', meaning: 'Examine whether the revised note is supported. Compare the fixed previous assessment with the current one. Verify the code.',
        request: { operation: 'examine-content', subjects: [{ subject: { kind: 'content', item } }],
          inputs: [{ kind: 'fixed', target, assessment: previous.id }, { kind: 'current', target }] },
      }] : [
        { key: 'diagram', meaning: 'Show a drawable state model for nextSequence, including how successive calls change the result.',
          request: { operation: 'state-behavior', subjects: [{ subject: input.request.subjects[0].subject }], resultContract: 'postcode/state-diagram-answer@1' } },
        { key: 'compare', meaning: 'Explain what the earlier note left unclear. Contrast it with the current note and verify the claim from source.',
          request: { operation: 'clarification', subjects: [{ subject: { kind: 'content', item } }], inputs: [{ kind: 'current', target }] } },
      ];
      return { kind: 'submit', contribution: { assessment: { previous: previous?.id ?? null, acknowledged: true,
        values: [{ target, confirm: [], scope: 'Counter', grounds: 'Scripted observation for the selection trial.', limitations: ['Illustrative'] }] },
        investigrams: [{ key: 'notes', qualification: { limitations: ['Fixture note. Check against the program.'] }, options,
          items: [{ key: 'subject', type: 'prose', body: { text } }], declarations: [{ key: 'answer',
            ...(previous ? { operation: 'supersede', displaces: previous.values[0].entries } : { operation: 'add' }),
            target: { kind: 'result', result }, members: [{ kind: 'item', item }], grounds: { text: 'Controlled fixture note.' } }] }] } };
    } }; } };
}

// Controlled counterpart to an unassisted nested survey. Exercise all three
// reads even when a short survey would ordinarily skip evaluation. Keep the
// scripted prefix distinct from the hosted investigator's coverage judgment.
function guidanceProbe(hosted) {
  const agent = trialAgent(hosted, exchange => {
    let review, pageResult, turn = 0;
    const responses = [], notices = [];
    return async (input, ...args) => {
      if (input.request.operation === 'node-characterization') {
        const grounds = 'Controlled characterization of the counter page only.';
        return { kind: 'submit', contribution: {
          assessment: { previous: null, acknowledged: true, values: input.review.definitions.map(d => ({
            target: { informand: d.informand, attribute: d.key }, confirm: [], scope: 'Counter', grounds,
            limitations: ['No wider placement established.'] })) },
          investigrams: [{ key: 'node', qualification: { limitations: ['Fixture judgment.'] },
            items: [{ key: 'placement', type: 'node-characterization', body: {
              summary: 'Start from the counter question.', grounds: [grounds], uncertainties: ['Wider context.'] } }],
            declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result },
              members: [{ kind: 'item', item: { investigram: { local: 'node' }, item: 'placement' } }], grounds: { text: grounds } }] }] } };
      }
      assert.equal(input.request.operation, 'local-book-survey');
      if (++turn > 4) return exchange(input, ...args);
      responses.push(...input.responses);
      notices.push(...input.notices);
      const tools = (...requests) => ({ kind: 'tools', requests });
      const first = input.responses[0];
      if (turn === 1) {
        review = input.review;
        pageResult = input.responses.find(r => r.kind === 'book-object').value.identity.result;
        return tools({ kind: 'evaluate', request: { operation: 'node-characterization', subjects: [input.request.subjects[0].subject] } });
      }
      if (turn === 2) {
        assert.equal(first.report.outcome, 'accepted');
        return tools({ kind: 'assessment', target: { informand: first.report.result, attribute: 'answers' } },
          { kind: 'assessment', target: { informand: pageResult, attribute: 'answers' } });
      }
      if (turn === 3) {
        assert.deepEqual(first.purposes, ['guidance']);
        const { address: entry, content } = first.value.entries[0], item = content[0].address;
        const page = input.responses[1];
        assert.deepEqual(page.purposes, ['support']);
        const pageItem = page.value.entries[0].content[0];
        assert.deepEqual(pageItem.purposes, ['support']);
        return tools({ kind: 'entry', entry }, { kind: 'member', entry, item }, { kind: 'item', item },
          { kind: 'contribution', investigram: pageItem.address.investigram });
      }
      assert.deepEqual(input.responses.map(r => [r.kind, r.purposes]),
        [['entry', ['guidance']], ['member', ['guidance']], ['item', ['guidance']], ['contribution', ['support']]]);
      assert.deepEqual(input.responses[3].value.items.map(item => item.purposes), [['guidance']]);
      // One startup for the hosted portion, with the actual responses and
      // remaining allowance following the scripted requests.
      return exchange({ ...input, review, responses, notices }, ...args);
    };
  });
  return { ...agent, identity: { provider: 'postcode-test', model: 'controlled-prefix', origin: 'scripted',
    configuration: { hosted: hosted.identity } } };
}

async function application(hosted) {
  const fixture = scriptedNotes();
  const participant = scenario === 'guidance' ? guidanceProbe(hosted) : hosted;
  const active = () => stage === 'notes' ? fixture : participant;
  const agent = { get identity() { return active().identity; }, open: () => active().open() };
  const catalogue = { ...applicationCatalog, repertoire: [{ operation: 'functionality', implementation: 'dialog' }] };
  // Give a Local Book Survey room to commission and inspect the page's characterization.
  // The investigator still decides whether to request the work and how to read it.
  const nested = scenario === 'nested' || scenario === 'nested-short';
  if (nested) catalogue.evaluationRepertoires = { 'local-book-survey': ['node-characterization'] };
  const survey = scenario === 'global' || scenario === 'local' || nested || scenario === 'guidance';
  const calls = scenario === 'guidance' ? 12 : scenario === 'nested-short' ? 14 : nested ? 22 : 6;
  const investigation = survey ? { agent, sharedCeiling: { ...sharedCeiling, calls } } : { agent };
  const opened = await openApplication({ configPath }, { investigation }, catalogue);
  assert.equal(opened.status, 'opened');
  const session = opened.session;
  async function run(label, request) {
    stage = label;
    const result = await session.execute(request);
    const value = result.answer?.content?.value?.projection;
    const history = value?.question ? await session.book.inquiry(value.question.result) : null;
    record(result.reporting?.contribution?.outcome.kind ?? result.kind, { request, result, history });
    if (!value || result.failed || result.reporting?.contribution?.outcome.kind !== 'accepted') {
      throw new Error('Unsuccessful ' + stage + ' trial');
    }
    if (value.question.request.resultContract) assert.equal(value.fulfillment, 'fulfilled');
    return value;
  }
  const module = (lens, value) => ({ kind: 'lens', lens, designation: { kind: 'name', value } });
  const follow = (investigram, option) => ({ kind: 'lens', lens: 'follow-up', designation: { kind: 'reference', value: investigram }, parameters: { option } });
  try {
    if (scenario === 'module') {
      const summary = module('summarize', 'counter');
      await run('functionality', summary);
      await run('confirm', { ...summary, fresh: true });
      await run('stateless', module('state-behavior', 'normalize'));
      await run('stateful', module('state-behavior', 'counter'));
    } else if (scenario === 'options') {
      const note = module('summarize', 'counter');
      const initial = await run('notes', note);
      const revised = await run('notes', { ...note, fresh: true });
      const designation = initial.alternatives[0].designation;
      assert.notDeepEqual(revised.alternatives[0].designation, designation);
      const conditional = await run('conditional', module('state-behavior', 'counter'));
      const diagram = await run('diagram', follow(designation.investigram, 'diagram'));
      assert.notEqual(diagram.question.result, conditional.question.result);
      await run('compare', follow(designation.investigram, 'compare'));
      await run('both', follow(revised.alternatives[0].designation.investigram, 'both'));
      for (const lens of ['examine', 'decompose']) await run(lens, { kind: 'lens', lens,
        designation: { kind: 'reference', value: designation.investigram } });
    } else {
      const request = { kind: scenario === 'global' ? 'global-book-survey' : 'local-book-survey' };
      if (request.kind === 'local-book-survey') {
        const summary = await run(scenario === 'guidance' ? 'notes' : 'page', module('summarize', 'counter'));
        request.node = (await session.book.registerPage(summary.question.request)).id;
      }
      await run(scenario, request);
      log({ map: await session.book.map() });
    }
  } finally { await session.close(); }
}

async function accounts(agent) {
  const opened = await openTypeScriptProject({ configPath });
  assert.equal(opened.status, 'opened');
  const check = async () => assert.equal(await opened.changed(), false);
  const store = new MemoryProgramRecordStore(), { operations } = applicationCatalog;
  opened.retainOpeningBasis(store);
  const ledger = sessionLedger(store, opened.session, operations);
  const evidence = evidenceAccess(store, opened.analysis, opened.session);
  const modules = evaluateModules(store, opened.analysis).modules;
  const counter = modules.find(id => store.get(store.get(id).claim).information.handle === 'counter');
  assert.ok(counter);
  const entity = moduleEntity(store, counter);
  const evaluation = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(),
    { agent, operations, ...(scenario === 'focused' ? { sharedCeiling: { ...sharedCeiling, calls: 10 } } : {}) }, check, new AbortController().signal);
  const question = (operation, subjects) => ({ operation, subjects: subjects.map(subject => ({ role: null, subject })),
    parameters: {}, context: [], resultContract: operations[operation].resultContracts[0] });
  async function run(label, request, options = {}) {
    stage = label;
    const evaluated = await evaluation.evaluate(request, operations[request.operation], resultContract(request.resultContract),
      { subject: opened.session, ...options });
    const { result, attemptResult } = evaluated;
    record(attemptResult.outcome.kind, { result, attemptResult, assessment: ledger.assessment(result),
      entries: ledger.designations(result), owners: evaluated.execution.production.investigrams.map(id => ledger.investigram(id)) });
    assert.equal(attemptResult.outcome.kind, 'accepted');
    assert.ok(ledger.assessment(result));
    assert.equal(ledger.designations(result).length, 1);
    return result;
  }
  const architecture = question('architectural-survey', [{ kind: 'entity', entity }]);
  const account = scenario === 'focused' ? ledger.invoke(architecture).result.id : await run('architecture', architecture);
  if (scenario !== 'focused') await run('reassess', architecture, { fresh: true });
  if (scenario === 'architecture') return;
  const project = { kind: 'scope', scope: 'configured-project' };
  const invocation = ledger.invoke(question('global-book-survey', [project])).invocation;
  const organizer = ledger.begin({ producer: { mechanism: 'agentic', agent: { provider: 'postcode-test', model: 'register', configuration: {}, origin: 'scripted' },
    method: 'trial/register@1' }, invocation: invocation.id });
  const brief = ledger.establishBrief(organizer, 'Help readers find mutable state and distinguish it from stateless computation in this project.');
  const node = ledger.establishAccountNode(organizer, account);
  ledger.abandon(organizer, 'Registration only');
  const focus = question('organizing-focus', []);
  await run('focus', focus, { result: brief.maintainer });
  const characterize = question('node-characterization', [{ kind: 'book-object', object: node.id }]);
  await run('characterize', characterize);
  await run('focus-again', focus, { result: brief.maintainer, fresh: true });
  await run('characterize-again', characterize, { fresh: true });
}
