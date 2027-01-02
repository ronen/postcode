import { assessedReply } from './contribution-agent.js';
import assert from 'node:assert/strict';
import path from 'node:path';
import { cpSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import type { TestContext } from 'node:test';
import { temporaryDirectory } from './temporary-directory.js';
import test from 'node:test';
import { openApplication, CommandInterrupted } from '../src/lib/application/index.js';
import { applicationCatalog, captureApplicationCatalog } from '../src/lib/application/catalog.js';
import type { ApplicationCatalog } from '../src/lib/application/catalog.js';
import type { ApplicationResult, ApplicationSession } from '../src/lib/application/index.js';
import { dialogInstructions } from '../src/lib/contributions/dialog.js';
import type { DialogAgent, DialogInput, DialogReply } from '../src/lib/contributions/dialog.js';
import { contributionEvaluation } from '../src/lib/contributions/evaluation.js';
import { sessionLedger } from '../src/lib/contributions/modules.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { InvestigationUsage } from '../src/lib/investigation/usage.js';
import { surveyContract } from '../src/lib/contributions/book-organizing.js';
import type { BookNodeId, InvocationRequest, SubjectRef } from '../src/lib/contributions/model.js';
import { session as sessionId, agentic, caveat } from './contribution-helpers.js';

const project: SubjectRef = { kind: 'scope', scope: 'configured-project' };
const configured = (names = ['guide']): ApplicationCatalog => ({ ...applicationCatalog,
  operations: { ...applicationCatalog.operations, ...Object.fromEntries(names.map(id => [id, { id, maintenance: { answers: 'required' as const, dynamic: false }, audience: 'human-facing' as const, domain: 'architecture' as const,
    subject: 'project' as const, method: `test/${id}@1`, objective: 'Explain responsibilities or communication in the project.', resultContracts: [null],
    parameters: { perspective: { meaning: 'Choose responsibilities for division of work; interactions for communication.', choices: ['responsibilities', 'interactions'] } } }])) },
  repertoire: names.map(operation => ({ operation, implementation: 'stub' })),
});
const request = (operation: string, parameters = {}, resultContract: string | null = null, subjects: readonly SubjectRef[] = [project]): InvocationRequest => ({ operation, subjects: subjects.map(subject => ({ role: null, subject })), parameters, context: [], resultContract });
const local = (key: string, item = 'answer') => ({ kind: 'item', item: { investigram: { local: key }, item } });
const answer = (input: DialogInput, type: string, body: unknown, key = 'result'): DialogReply => ({ kind: 'submit', contribution: { investigrams: [{ key, qualification: caveat,
  items: [{ key: 'answer', type, body }], declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result }, members: [local(key)] }] }] } });
const coverage = { coverage: 'Only the controlled fixture.', limitations: ['Limited controlled assessment.'], unresolvedLeads: ['Unexamined runtime paths.'], stoppingReason: 'Useful bounded guide.' };
const projection = (result: ApplicationResult) => {
  assert.equal(result.kind, 'answer'); if (result.kind !== 'answer') throw new Error('Expected answer');
  assert.equal(result.answer.content.contract, 'contribution'); if (result.answer.content.contract !== 'contribution') throw new Error('Expected contribution');
  return result.answer.content.value.projection;
};
function participant(step: (input: DialogInput, index: number) => DialogReply | Promise<DialogReply>) {
  const inputs: DialogInput[] = [];
  const agent: DialogAgent = { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' }, open() {
    let start: DialogInput | undefined, index = 0;
    return { close() {}, async exchange(input) { inputs.push(input); start ??= input; return assessedReply(start, await step(input, index++)); } };
  } };
  return { agent, inputs };
}
async function opening(t: TestContext, agent: DialogAgent, catalog = configured()) {
  const root = temporaryDirectory(t, 'postcode-book-organizing-');
  cpSync(path.resolve('fixtures/module-investigation-assessment'), root, { recursive: true });
  execFileSync('git', ['init', '--quiet', root]);
  const opened = await openApplication({ configPath: path.join(root, 'tsconfig.json') }, { investigation: { agent } }, catalog);
  assert.equal(opened.status, 'opened'); if (opened.status !== 'opened') throw new Error('Expected session');
  return opened.session;
}
async function origin(session: ApplicationSession) {
  const result = await session.execute({ kind: 'lens', lens: 'summarize', designation: { kind: 'name', value: 'counter' } });
  const value = projection(result), page = await session.book.registerPage(value.question.request);
  assert.equal(page.kind, 'page-node');
  return { page: page.id as BookNodeId, answers: value.alternatives.map(answer => ({ designation: answer.designation })), value };
}

test('all maintained Book dialogs teach the discovery scopes and the applicable submission shapes', () => {
  const { operations } = captureApplicationCatalog({ ...applicationCatalog, repertoire: [{ operation: 'functionality', implementation: 'dialog' }] });
  const scopes = ['{kind:"book-objects",objectKind:"nodes"|"tags"}', '{kind:"relationships",endpoint}', '{kind:"nodes-by-tag",tag}',
    '{kind:"tag-families"}', '{kind:"family-tags",focus}', '{kind:"questions",investigation}'];
  for (const id of ['global-book-survey', 'local-book-survey', 'organizing-focus', 'node-characterization']) {
    const instructions = dialogInstructions(operations[id]!, 'book', operations);
    for (const scope of scopes) assert.ok(instructions.includes(scope), id + ' needs ' + scope);
    assert.ok(instructions.includes('entries or members whose purposes include "support"'));
    assert.ok(instructions.includes('rejectedCitations'));
    if (id.endsWith('book-survey')) {
      assert.match(instructions, /"operation":"functionality","subjectKind":"module"/);
      assert.ok(instructions.includes('subjects:[{kind:"entity",entity:moduleEntityHandle}]'));
      assert.ok(instructions.includes('report:{kind:"book-survey",territory:string,perspectives:[string],limitations:[string],acquisitions:[number]}'));
    }
    if (id === 'organizing-focus') assert.ok(instructions.includes('target:{kind:"book-object",object:definition.informand,role:definition.key}'));
  }
  const ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, operations);
  assert.throws(() => ledger.discovery.scope({ kind: 'nodes' } as never, 'book'), (error: Error) =>
    scopes.every(scope => error.message.includes(scope)));
});

test('repertoires are captured before opening and bindings execute independently without selecting destinations by inference', async () => {
  for (const names of [['guide'], ['overview', 'perspective']]) {
    const definitions = configured(names);
    const catalog = captureApplicationCatalog({ ...definitions, operations: { ...definitions.operations, outside: { ...definitions.operations[names[0]!]!, id: 'outside' } } });
    const store = new MemoryProgramRecordStore(), ledger = sessionLedger(store, sessionId, catalog.operations);
    const evaluate = contributionEvaluation(store, ledger, { lookup: () => undefined, query: () => { throw new Error('No source needed'); } }, new InvestigationUsage(), { operations: catalog.operations }, async () => {}, new AbortController().signal);
    const name = names[0]!;
    const result = await evaluate.evaluate(request(name, { perspective: 'interactions' }), catalog.operations[name]!, null, { subject: sessionId });
    assert.equal(result.execution?.outcome.kind, 'accepted');
    const body = ledger.investigram(result.execution!.production.investigrams[0]!).items[0]!.body as { text: string };
    assert.match(body.text, /STUB/); assert.match(body.text, /interactions/); assert.match(body.text, /configured-project/);
    const organizer = ledger.invoke(request('global-book-survey', {}, surveyContract.id)).invocation;
    const handle = ledger.begin({ producer: agentic(), invocation: organizer.id });
    assert.throws(() => ledger.registerInquiry(handle, request(name, { perspective: 'invented' })), /parameter/);
    const outside = request('outside', { perspective: 'responsibilities' });
    assert.throws(() => ledger.registerInquiry(handle, outside), /repertoire/);
    const existing = ledger.registerPage(outside);
    const count = ledger.bookObjects().length;
    assert.equal(ledger.registerInquiry(handle, outside).node?.id, existing.id);
    assert.equal(ledger.bookObjects().length, count);
    assert.throws(() => ledger.registerInquiry(handle, request('outside', { perspective: 'interactions' })), /repertoire/);
    const page = ledger.registerInquiry(handle, request(name, { perspective: 'responsibilities' })).node;
    assert.ok(page); assert.equal(ledger.productions().filter(production => production.outcome.kind !== 'running').length, 1);
    handle.close();
  }
  assert.throws(() => captureApplicationCatalog({ ...configured(), repertoire: [{ operation: 'architectural-survey', implementation: 'dialog' }] }), /human-facing/);
  assert.throws(() => captureApplicationCatalog({ ...configured(), repertoire: [{ operation: 'missing', implementation: 'stub' }] }), /human-facing/);
});
test('interruption closes the public request and preserves work diagnostics', async t => {
  let started!: () => void;
  const ready = new Promise<void>(resolve => { started = resolve; });
  const { agent } = participant(async () => { started(); return new Promise<DialogReply>(() => {}); });
  const session = await opening(t, agent);
  const pending = session.execute({ kind: 'global-book-survey' });
  const rejected = assert.rejects(pending, CommandInterrupted);
  await ready; await session.interrupt(); await rejected;
  assert.ok(session.work());
  await session.close();
});

test('subject-derived architecture follow-up refuses book context before invocation instead of throwing', async t => {
  let architecture: SubjectRef;
  const { agent, inputs } = participant(input => {
    if (input.request.operation === 'functionality') return answer(input, 'prose', { text: 'Architecture subject.' });
    assert.equal(input.request.operation, 'global-book-survey');
    return { kind: 'submit', contribution: { investigrams: [{ key: 'offer', qualification: caveat,
      items: [{ key: 'answer', type: 'book-survey-coverage', body: coverage }],
      declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: input.request.result }, members: [local('offer')] }],
      options: [{ key: 'bad-context', meaning: 'Explain an architectural subject with incompatible context.', request: {
        operation: 'explain-selection', subjects: [{ subject: architecture }],
        context: [{ kind: 'content', item: { investigram: { local: 'offer' }, item: 'answer' } }] } }] }] } };
  });
  const definitions = configured();
  const session = await opening(t, agent, { ...definitions, operations: { ...definitions.operations,
    'explain-selection': { id: 'explain-selection', maintenance: { answers: 'required' as const, dynamic: false }, audience: 'human-facing', domain: 'subjects', subject: 'selected-content',
      method: 'test/explain-selection@1', objective: 'Explain the selected content.', resultContracts: [null] } } });
  try {
    const first = await origin(session);
    architecture = { kind: 'content', item: first.value.alternatives[0]!.items[0]!.address, component: null };
    const survey = projection(await session.execute({ kind: 'global-book-survey' }));
    const count = inputs.length;
    const result = await session.execute({ kind: 'lens', lens: 'follow-up', designation: { kind: 'reference', value: survey.alternatives[0]!.designation.investigram }, parameters: { option: 'bad-context' } });
    assert.equal(result.kind, 'resolution');
    if (result.kind === 'resolution') assert.equal(result.resolution.reason, 'unsupported-subject');
    assert.equal(inputs.length, count, 'unsupported context never starts an investigator');
  } finally { await session.close(); }
});

test('local exploration starts on an unanswered page, distinct from global coverage and from other nodes', async t => {
  const { agent, inputs } = participant(input => answer(input, 'book-survey-coverage', coverage));
  const session = await opening(t, agent);
  t.after(() => session.close());
  const node = await session.book.registerPage(request('guide', { perspective: 'responsibilities' }));
  assert.equal(node.kind, 'page-node');
  const local = { kind: 'local-book-survey', node: node.id } as const;
  for (const wrong of [{ kind: 'page-situation', page: node.id }, { kind: 'book-survey' },
    { ...local, answers: [] }, { ...local, need: 'Inject a question' }, { ...local, node: node.result }]) {
    const rejected = await session.execute(wrong as never);
    assert.equal(rejected.kind, 'resolution');
  }
  assert.equal(inputs.length, 0);
  function reportedSurvey(result: ApplicationResult, operation: 'add' | 'supersede') {
    assert.equal(result.kind, 'answer');
    const value = projection(result);
    assert.deepEqual(result.reporting?.organizing?.acceptedChanges, [{
      ...value.alternatives[0]!.designation, operation, targets: [{ kind: 'result', result: value.question.result }],
    }]);
    return value;
  }
  const first = reportedSurvey(await session.execute(local), 'add');
  assert.equal(first.alternatives.length, 1);
  assert.equal(inputs[0]!.request.operation, local.kind);
  assert.ok(JSON.stringify(inputs[0]!.responses).includes('responsibilities'));
  const page = (await session.book.map()).pages[0]!;
  assert.deepEqual(page.answers, []);
  assert.equal((await session.book.discover({ kind: 'questions', investigation: 'global-book-survey' })).total, 0);
  const global = { kind: 'global-book-survey' } as const;
  const initial = reportedSurvey(await session.execute(global), 'add');
  assert.notEqual(first.question.result, initial.question.result);
  assert.deepEqual(projection(await session.execute(local)), first);
  assert.equal(inputs.length, 2);
  for (const [action, previous] of [[local, first], [global, initial]] as const) {
    const revised = reportedSurvey(await session.execute({ ...action, fresh: true }), 'supersede');
    assert.equal(revised.question.result, previous.question.result);
    assert.equal(revised.alternatives.length, 1);
    assert.notDeepEqual(revised.alternatives[0]!.designation, previous.alternatives[0]!.designation);
    assert.deepEqual(projection(await session.execute({ kind: 'present', target: previous.id })), previous);
    const history = await session.book.inquiry(revised.question.result);
    assert.equal(history.assessments.length, 2);
    assert.equal(history.assessments[1]!.previous, history.assessments[0]!.id);
  }
  const second = await session.book.registerPage(request('guide', { perspective: 'interactions' }));
  assert.equal(second.kind, 'page-node');
  assert.notEqual(projection(await session.execute({ ...local, node: second.id })).question.result, first.question.result);
});
