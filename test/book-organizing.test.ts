import assert from 'node:assert/strict';
import path from 'node:path';
import { cpSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import type { TestContext } from 'node:test';
import { temporaryDirectory } from './temporary-directory.js';
import test from 'node:test';
import { openApplication, CommandInterrupted, SessionInvalidated } from '../src/lib/application/index.js';
import { applicationCatalog, captureApplicationCatalog } from '../src/lib/application/catalog.js';
import type { ApplicationCatalog } from '../src/lib/application/catalog.js';
import type { ApplicationResult, ApplicationSession } from '../src/lib/application/index.js';
import type { ContributionTool, DialogAgent, DialogInput, DialogReply } from '../src/lib/contributions/dialog.js';
import type { DeliveredAssociation, DeliveredItem } from '../src/lib/contributions/production.js';
import { contributionEvaluation } from '../src/lib/contributions/evaluation.js';
import { sessionLedger } from '../src/lib/contributions/modules.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { InvestigationUsage } from '../src/lib/investigation/usage.js';
import { capturePageAnswers, hasQualifyingSurvey, surveyContract } from '../src/lib/contributions/book-organizing.js';
import type { AssociationAddress, BookNodeId, InvocationRequest, SubjectRef } from '../src/lib/contributions/model.js';
import { session as sessionId, agentic, caveat } from './contribution-helpers.js';

const project: SubjectRef = { kind: 'scope', scope: 'configured-project' };
const configured = (names = ['guide']): ApplicationCatalog => ({ ...applicationCatalog,
  operations: { ...applicationCatalog.operations, ...Object.fromEntries(names.map(id => [id, { id, audience: 'human-facing' as const, domain: 'architecture' as const,
    subject: 'project' as const, method: `test/${id}@1`, objective: 'Explain responsibilities or communication in the project.', resultContracts: [null],
    parameters: { perspective: { meaning: 'Choose responsibilities for division of work; interactions for communication.', choices: ['responsibilities', 'interactions'] } } }])) },
  repertoire: names.map(operation => ({ operation, implementation: 'stub' })),
});
const request = (operation: string, parameters = {}, resultContract: string | null = null, subjects: readonly SubjectRef[] = [project]): InvocationRequest => ({ operation, subjects: subjects.map(subject => ({ role: null, subject })), parameters, context: [], resultContract });
const local = (key: string, item = 'answer') => ({ kind: 'item', item: { investigram: { local: key }, item } });
const use = (owner: string, declaration: string) => ({ kind: 'association', association: { investigram: { local: owner }, declaration } });
const focusRequest = { key: 'focus', request: { operation: 'organizing-focus', subjects: [] } };
const focusBody = { title: 'Reader perspectives', brief: 'Group useful perspectives on the guide.', summary: 'Assess the retained vocabulary.',
  decisions: ['Group related perspectives.'], grounds: ['They illuminate related questions.'], alternatives: ['A single undifferentiated index.'], uncertainties: ['Controlled fixture.'] };
const nodeBody = { summary: 'Assess this node’s placement.', grounds: ['The selected uses fit its question.'], uncertainties: ['Controlled fixture.'] };
function suppliedAssessment(key: string, type: 'organizing-focus' | 'node-characterization', result: unknown, members: unknown[], body: unknown = type === 'organizing-focus' ? focusBody : nodeBody) {
  return { key, qualification: caveat, items: [{ key: 'answer', type, body }], declarations: [
    { key: 'answer', operation: 'add', target: { kind: 'result', result }, members: [local(key), ...members] },
  ] };
}
function withFocus<T extends { key: string }>(map: T, ...declarations: string[]) {
  return { inquiries: [focusRequest], investigrams: [map, suppliedAssessment('focus', 'organizing-focus', { local: 'focus' }, declarations.map(key => use(map.key, key)))] };
}
const answer = (input: DialogInput, type: string, body: unknown, key = 'result'): DialogReply => ({ kind: 'submit', contribution: { investigrams: [{ key, qualification: caveat,
  items: [{ key: 'answer', type, body }], declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result }, members: [local(key)] }] }] } });
const coverage = { coverage: 'Only the controlled fixture.', limitations: ['Limited controlled assessment.'], unresolvedLeads: ['Unexamined runtime paths.'], stoppingReason: 'Useful bounded guide.' };
const situation = { status: 'complete', tags: [], destinations: [], relationships: [], changes: [], coverage: 'Searched supplied answers and current vocabulary.', uncertainties: [], stoppingReason: 'No suitable candidate in the searched scope.' };
const projection = (result: ApplicationResult) => {
  assert.equal(result.kind, 'answer'); if (result.kind !== 'answer') throw new Error('Expected answer');
  assert.equal(result.answer.content.contract, 'contribution'); if (result.answer.content.contract !== 'contribution') throw new Error('Expected contribution');
  return result.answer.content.value.projection;
};
function participant(step: (input: DialogInput, index: number) => DialogReply | Promise<DialogReply>) {
  const inputs: DialogInput[] = [];
  const agent: DialogAgent = { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' }, open() { let index = 0; return { close() {}, async exchange(input) { inputs.push(input); return step(input, index++); } }; } };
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

test('direct organizer requests gate before inference, preserve exact collections, reuse and retain empty/limited answers', async t => {
  let limited = false;
  const { agent, inputs } = participant(input => input.request.operation === 'functionality' ? answer(input, 'prose', { text: 'Controlled local answer.' })
    : input.request.operation === 'book-survey' ? answer(input, 'book-survey-coverage', coverage)
    : answer(input, 'page-situation', { ...situation, status: limited ? 'limited' : 'complete' }));
  const session = await opening(t, agent);
  try {
    assert.equal(inputs.length, 0, 'opening incurs no inference');
    assert.equal(session.usage().calls, 0);
    const first = await origin(session);
    assert.equal(session.usage().calls, 1, 'usage reports a numeric provider-call count');
    const blocked = await session.execute({ kind: 'page-situation', ...first, need: 'Tags' } as never);
    assert.equal(blocked.kind, 'resolution'); // extra caller data is rejected rather than ignored
    const call = { kind: 'page-situation' as const, page: first.page, answers: first.answers, need: 'Tags' };
    const gated = await session.execute(call);
    assert.equal(gated.kind, 'resolution'); if (gated.kind === 'resolution') assert.equal(gated.resolution.reason, 'prerequisite-not-met');
    assert.equal(inputs.length, 1);
    const survey = await session.execute({ kind: 'book-survey' });
    assert.equal(projection(survey).fulfillment, 'fulfilled');
    const startup = inputs.at(-1)!;
    assert.ok(startup.responses.some(response => response.tool === 'evidence' && response.response.selected.length));
    assert.ok(startup.responses.some(response => response.tool === 'contribution' && response.kind === 'discovery'));
    assert.ok(startup.instructions.includes('Choose responsibilities'));
    assert.ok(startup.instructions.includes('guide'));
    assert.ok(!startup.instructions.includes('functionality: one discovered module'), 'unsupplied operations are not advertised as organizer choices');
    const result = await session.execute(call);
    assert.equal(projection(result).fulfillment, 'fulfilled');
    assert.equal(result.kind, 'answer'); if (result.kind !== 'answer') return;
    assert.deepEqual(result.reporting!.organizing!.acceptedChanges.map(change => ({ operation: change.operation, targets: change.targets })),
      [{ operation: 'add', targets: [{ kind: 'result', result: projection(result).question.result }] }]);
    assert.deepEqual(result.reporting!.organizing!.registrations, []);
    assert.deepEqual(inputs.at(-1)!.request.parameters.answers, first.answers);
    const situationInput = result.usage.attempts.find(attempt => attempt.attempt === result.reporting!.attempt)!.contributionDeliveries!;
    const surveyUse = projection(survey).alternatives[0]!.designation;
    assert.deepEqual(situationInput.find(receipt => receipt.kind === 'association' && receipt.association.investigram === surveyUse.investigram)?.purposes, ['support']);
    const count = inputs.length;
    assert.equal(projection(await session.execute({ ...call, answers: [...first.answers, ...first.answers] })).question.result, projection(result).question.result);
    assert.equal(inputs.length, count);
    limited = true;
    const fresh = await session.execute({ ...call, fresh: true });
    assert.equal(projection(fresh).question.result, projection(result).question.result);
    assert.equal(projection(fresh).alternatives.length, 2, 'fresh production does not displace independent coverage');
    const other = await session.execute({ ...call, need: 'Broader context' });
    assert.notEqual(projection(other).question.result, projection(result).question.result);
    const presented = await session.execute({ kind: 'present', target: projection(result).id });
    assert.equal(projection(presented).id, projection(result).id);
  } finally { await session.close(); }
});

test('page input rejects wrong designation and accepts displaced selections; collection order and exact routes define identity', () => {
  const catalog = captureApplicationCatalog(configured()), ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
  const page = ledger.registerPage(request('guide', { perspective: 'responsibilities' }));
  const other = ledger.registerPage(request('guide', { perspective: 'interactions' }));
  const invoke = ledger.invoke(request('guide', { perspective: 'responsibilities' })).invocation;
  const producer = ledger.begin({ producer: agentic(), invocation: invoke.id });
  const accepted = ledger.accept([{ production: producer, contribution: { investigrams: [{ key: 'origin', qualification: caveat,
    items: [{ key: 'a', type: 'prose', body: { text: 'A' } }, { key: 'b', type: 'prose', body: { text: 'B' } }],
    declarations: ['a', 'b'].map(key => ({ key, operation: 'add', target: { kind: 'result', result: page.result }, members: [local('origin', key)] })) }] } }]);
  const owner = accepted.productions[0]!.investigrams.origin!;
  const a = { designation: { investigram: owner, declaration: 'a' } }, b = { designation: { investigram: owner, declaration: 'b' } };
  const ask = (answers: unknown[], need = 'Tags') => ledger.invoke(request('page-situation', { need, answers }, catalog.operations['page-situation']!.resultContracts![0]!, [{ kind: 'book-object', object: page.id }])).result.id;
  assert.equal(ask([a, b]), ask([b, a, a])); assert.notEqual(ask([a]), ask([a, b])); assert.notEqual(ask([a]), ask([a], 'Context'));
  assert.throws(() => capturePageAnswers(ledger, other.id, [a]), /originating page/);
  assert.throws(() => ask([{ ...a, selection: { item: { investigram: owner, item: 'b' }, component: null } }]), /does not belong/);
  const selected = { ...a, selection: { item: { investigram: owner, item: 'a' }, component: null } };
  assert.notEqual(ask([a]), ask([selected]));
  const withdrawal = ledger.begin({ producer: agentic(), invocation: invoke.id });
  ledger.accept([{ production: withdrawal, contribution: { investigrams: [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'w', operation: 'withdraw', displaces: [a.designation], grounds: { text: 'Controlled replacement.' } }] }] } }]);
  assert.equal(capturePageAnswers(ledger, page.id, [a])[0]!.designation.declaration, 'a');
  assert.equal(ledger.standing(a.designation).state, 'displaced');
});

function surveyEvaluation(agent: DialogAgent) {
  const catalog = captureApplicationCatalog(configured()), store = new MemoryProgramRecordStore();
  const ledger = sessionLedger(store, sessionId, catalog.operations);
  const evaluation = contributionEvaluation(store, ledger, { lookup: () => undefined, query: () => ({ status: 'available', records: [], selected: [], limitations: [] }) },
    new InvestigationUsage(), { agent, operations: catalog.operations }, async () => {}, new AbortController().signal);
  const run = (fresh: boolean) => evaluation.evaluate(request('book-survey', {}, surveyContract.id),
    catalog.operations['book-survey']!, surveyContract, { fresh, subject: sessionId });
  return { ledger, run };
}

for (const explicit of [false, true]) test('first coverage after focused work with ' + (explicit ? 'explicit answer acquisition' : 'startup alone'), async () => {
  const { agent } = participant((input, index) => {
    if (explicit && index === 0) return { kind: 'tools', requests: [{ kind: 'designations', result: input.request.result, content: true }] };
    if (index === (explicit ? 1 : 0)) return { kind: 'submit', intermediate: true, contribution: {
      inquiries: [focusRequest, { key: 'placement', request: { operation: 'node-characterization',
        subjects: [{ kind: 'book-object', object: { local: 'node' } }] } }],
      investigrams: [
        suppliedAssessment('focus', 'organizing-focus', { local: 'focus' }, []),
        { key: 'map', qualification: caveat, bookObjects: [{ key: 'node', kind: 'account-node', result: { local: 'focus' } }],
          items: [{ key: 'name', type: 'book-description', body: { name: 'Reader perspectives', description: 'Ways to approach the guide.' } }],
          declarations: [{ key: 'description', operation: 'add', target: { kind: 'book-object', object: { local: 'node' }, role: 'description' },
            members: [local('map', 'name')] }] },
        suppliedAssessment('placement', 'node-characterization', { local: 'placement' }, [use('map', 'description')]),
      ],
    } };
    return answer(input, 'book-survey-coverage', coverage);
  });
  const { ledger, run } = surveyEvaluation(agent);
  const survey = await run(false);
  assert.equal(survey.execution!.outcome.kind, 'accepted');
  const production = survey.execution!.production;
  assert.equal(production.submissions!.length, 2);
  const earlier = production.submissions![0]!;
  const designation = survey.attemptResult!.answers[0]!.designation;
  assert.ok(earlier.position < ledger.publicationInputs(designation.investigram).position);
  const scope = { kind: 'result', result: survey.result };
  const expected = explicit ? [{ change: designation, routes: [{ kind: 'scope', scope, effect: 'addition', association: designation }] }] : [];
  assert.equal(earlier.investigrams.length, 3);
  for (const investigram of earlier.investigrams) {
    const entry = ledger.investigram(investigram).declarations[0]!;
    const status = ledger.status.association({ investigram, declaration: entry.key });
    assert.deepEqual(status.producing.map(({ change, routes }) => ({ change, routes })), expected);
    assert.deepEqual(status.producing, ledger.status.investigram(investigram).producing);
    if (!explicit) assert.deepEqual(status.membership, []);

    const inputs = ledger.publicationInputs(investigram);
    assert.equal(inputs.production, production.id);
    const discovery = inputs.deliveries.find(d => d.kind === 'discovery-scope' && d.scope.kind === 'questions' && d.scope.investigation === 'book-survey');
    assert.ok(discovery?.kind === 'discovery-scope');
    assert.deepEqual([discovery.purposes, discovery.listed], [['support'], [survey.result]]);
    const listings = inputs.deliveries.filter(d => d.kind === 'scope').filter(d => d.scope.kind === 'result' && d.scope.result === survey.result);
    assert.deepEqual(listings.map(d => [d.inventory, d.purposes, d.listed, d.complete]), explicit ? [['current-only', ['support'], [], true]] : []);
    assert.ok(listings.every(d => d.position < inputs.position));
  }
  assert.deepEqual(ledger.status.association(designation).producing, []);
});

for (const mode of ['ordinary', 'fresh', 'support on retry', 'support on both attempts']) test('survey retry after interim coverage and lost communication: ' + mode, async () => {
  const initialSupport = mode === 'support on both attempts';
  const supporting = initialSupport || mode === 'support on retry';
  let phase = 'interim';
  const { agent } = participant((input, index) => {
    if (!index && ((phase === 'interim' && initialSupport) || (phase === 'retry' && supporting))) {
      return { kind: 'tools', requests: [{ kind: 'designations', result: input.request.result, content: true }] };
    }
    if (phase === 'interim') return index === (initialSupport ? 1 : 0) ? { ...answer(input, 'book-survey-coverage', coverage), intermediate: true }
      : { kind: 'communication-failure', code: 'timeout', diagnostic: 'Lost connection.' };
    return answer(input, 'book-survey-coverage', coverage);
  });
  const { ledger, run } = surveyEvaluation(agent);
  const first = await run(false);
  assert.equal(first.attemptResult?.outcome.kind, 'communication-failure');
  const prior = ledger.designations(first.result, 'current')[0]!.address;
  phase = 'retry';
  const retry = await run(mode === 'fresh');
  assert.equal(retry.reused, false);
  const receipts = retry.execution!.production.deliveries.filter(event => event.kind === 'scope' || event.kind === 'association' || event.kind === 'item');
  const delivery = (role: string) => ['scope', 'association', 'item'].map(kind => [kind, role]);
  assert.deepEqual(receipts.map(event => [event.kind, ...event.purposes]), [...delivery('historical-review'), ...supporting ? delivery('support') : []]);
  assert.deepEqual(receipts.find(event => event.kind === 'association')?.association, prior);
  const address = retry.attemptResult!.answers[0]!.designation;
  const causes = () => ledger.status.association(address).producing.map(cause => cause.change);
  // The retry's own addition can return through the prior answer only if that answer depended on the listing.
  assert.deepEqual(ledger.status.association(prior).producing.map(cause => cause.change), initialSupport ? [address] : []);
  assert.deepEqual(causes(), initialSupport ? [address] : []);
  phase = 'later';
  const later = (await run(true)).attemptResult!.answers[0]!.designation;
  assert.deepEqual(causes(), initialSupport ? [address, later] : supporting ? [later] : []);
});

test('gate uses each standing coverage answer, including interim coverage followed by failure and a failed fresh attempt', async t => {
  let run = 0;
  const { agent } = participant((input, index) => {
    if (input.request.operation === 'functionality') return answer(input, 'prose', { text: 'Local' });
    if (input.request.operation === 'page-situation') return answer(input, 'page-situation', situation);
    if (index === 0 && run++ === 0) return { ...answer(input, 'book-survey-coverage', coverage), intermediate: true } as DialogReply;
    return { kind: 'ended' };
  });
  const session = await opening(t, agent);
  try {
    const first = await session.execute({ kind: 'book-survey' });
    assert.equal(first.kind, 'answer'); if (first.kind === 'answer') assert.equal(first.failed, true);
    assert.equal(projection(first).fulfillment, 'fulfilled');
    const failed = await session.execute({ kind: 'book-survey', fresh: true });
    assert.equal(projection(failed).fulfillment, 'fulfilled');
    const input = await origin(session);
    assert.equal((await session.execute({ kind: 'page-situation', page: input.page, answers: input.answers, need: 'Tags' })).kind, 'answer');
  } finally { await session.close(); }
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
    const organizer = ledger.invoke(request('book-survey', {}, surveyContract.id)).invocation;
    const handle = ledger.begin({ producer: agentic(), invocation: organizer.id });
    assert.throws(() => ledger.registerInquiry(handle, request(name, { perspective: 'invented' })), /parameter/);
    assert.throws(() => ledger.registerInquiry(handle, request('outside', { perspective: 'responsibilities' })), /repertoire/);
    const page = ledger.registerInquiry(handle, request(name, { perspective: 'responsibilities' })).node;
    assert.ok(page); assert.equal(ledger.productions().filter(production => production.outcome.kind !== 'running').length, 1);
    handle.close();
  }
  assert.throws(() => captureApplicationCatalog({ ...configured(), repertoire: [{ operation: 'architectural-survey', implementation: 'dialog' }] }), /human-facing/);
  assert.throws(() => captureApplicationCatalog({ ...configured(), repertoire: [{ operation: 'missing', implementation: 'stub' }] }), /human-facing/);
});

test('page-situation cannot assign, supersede or withdraw origin tags but may suggest a newly retained tag', async () => {
  const catalog = captureApplicationCatalog(configured()), ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
  const page = ledger.registerPage(request('guide', { perspective: 'responsibilities' }));
  const origin = ledger.begin({ producer: agentic(), invocation: ledger.result(page.result).origin });
  const accepted = ledger.accept([{ production: origin, contribution: { investigrams: [{ key: 'origin', qualification: caveat, items: [{ key: 'answer', type: 'prose', body: { text: 'Local' } }], declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: page.result }, members: [local('origin')] }] }] } }]);
  const answers = [{ designation: { investigram: accepted.productions[0]!.investigrams.origin!, declaration: 'a' } }];
  const invocation = ledger.invoke(request('page-situation', { need: 'Tags', answers }, catalog.operations['page-situation']!.resultContracts![0]!, [{ kind: 'book-object', object: page.id }])).invocation;
  const handle = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const tag = { key: 'tag', qualification: caveat, bookObjects: [{ key: 'tag', kind: 'book-tag' }],
    items: [{ key: 'name', type: 'book-description', body: { name: 'Concern', description: 'Controlled concern.' } }, { key: 'assignment', type: 'book-tag-assignment', body: { tag: { local: 'tag' }, definitions: [{ investigram: { local: 'tag' }, declaration: 'name' }] } },
      { key: 'answer', type: 'page-situation', body: { ...situation, tags: [{ tag: { local: 'tag' }, grounds: 'Fits the controlled answer.' }] } }],
    declarations: [{ key: 'name', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [local('tag', 'name')] },
      { key: 'a', operation: 'add', target: { kind: 'result', result: invocation.result }, members: [local('tag')] }] };
  assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ ...tag, declarations: [...tag.declarations,
    { key: 'assign', operation: 'add', target: { kind: 'book-object', object: page.id, role: 'tag-assignment' }, members: [local('tag', 'assignment')] }] }] } }]), /cannot assign/);
  ledger.accept([{ production: handle, contribution: withFocus(tag, 'name') }]);
  assert.equal(ledger.associations({ kind: 'book-object', object: page.id, role: 'tag-assignment' }, 'current').length, 0);
  assert.equal(ledger.bookObjects().filter(object => object.kind === 'book-tag').length, 1);
  assert.equal(hasQualifyingSurvey(ledger), false, 'incidental book objects do not satisfy the gate');
  const survey = ledger.invoke(request('book-survey', {}, surveyContract.id)).invocation;
  const assignment = ledger.begin({ producer: agentic(), invocation: survey.id });
  const tagId = ledger.bookObjects().find(object => object.kind === 'book-tag')!.id;
  const assigned = ledger.accept([{ production: assignment, contribution: { inquiries: [{ key: 'placement', request: { operation: 'node-characterization', subjects: [{ kind: 'book-object', object: page.id }] } }], investigrams: [{ key: 'assign', qualification: caveat,
    items: [{ key: 'tag', type: 'book-tag-assignment', body: { tag: tagId, definitions: ledger.associations({ kind: 'book-object', object: tagId, role: 'description' }, 'current').map(use => use.address) } }], declarations: [{ key: 'use', operation: 'add',
      target: { kind: 'book-object', object: page.id, role: 'tag-assignment' }, members: [local('assign', 'tag')] }] }, suppliedAssessment('placement', 'node-characterization', { local: 'placement' }, [use('assign', 'use')])] } }]);
  const address = { investigram: assigned.productions[0]!.investigrams.assign!, declaration: 'use' };
  const change = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const nodeResult = assigned.productions[0]!.inquiries!.placement!;
  for (const operation of ['add', 'withdraw', 'supersede']) {
    const proposal = { key: 'change', operation, ...(operation === 'add' ? {} : { displaces: [address], grounds: { text: 'Controlled revision.' } }),
      ...(operation === 'withdraw' ? {} : { target: { kind: 'book-object', object: page.id, role: 'tag-assignment' },
        members: [{ kind: 'item', item: { investigram: address.investigram, item: 'tag' } }] }) };
    const assessment = suppliedAssessment('proposal', 'node-characterization', nodeResult, operation === 'withdraw' ? [] : [use('change', 'change')]);
    assert.throws(() => ledger.accept([{ production: change, contribution: { investigrams: [
      { key: 'change', qualification: caveat, declarations: [proposal] }, assessment,
    ] } }]), /cannot assign/);
    assert.equal(ledger.standing(address).state, 'standing');
  }
  const newTag = { key: 'alternative', qualification: caveat, bookObjects: [{ key: 'new', kind: 'book-tag' }],
    items: [{ key: 'name', type: 'book-description', body: { name: 'Lifecycle', description: 'State across successive calls.' } }],
    declarations: [{ key: 'name', operation: 'add', target: { kind: 'book-object', object: { local: 'new' }, role: 'description' }, members: [local('alternative', 'name')] }] };
  const proposed = withFocus(newTag, 'name');
  const acceptedChange = ledger.accept([{ production: change, contribution: { ...proposed, investigrams: [...proposed.investigrams,
    suppliedAssessment('retained', 'node-characterization', nodeResult, [{ kind: 'association', association: address }], {
      ...nodeBody, grounds: ['Concern is the only standing assignment. This organizer cannot change the requesting page’s assignments.'],
      recommendations: ['Add Lifecycle for readers following the lifetime of state.'],
    }), { key: 'advice', qualification: caveat, items: [{ key: 'answer', type: 'page-situation', body: { ...situation,
      tags: [{ tag: { local: 'new' }, grounds: 'A useful additional perspective.' }] } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: invocation.result }, members: [local('advice')] }] },
  ] } }]).productions[0]!;
  assert.deepEqual(ledger.associations({ kind: 'book-object', object: page.id, role: 'tag-assignment' }, 'current').map(entry => entry.address), [address]);
  assert.deepEqual(ledger.memberAssociations({ investigram: acceptedChange.investigrams.retained!, declaration: 'answer' }), [address]);
});

test('interruption closes the public request and preserves work diagnostics', async t => {
  let started!: () => void;
  const ready = new Promise<void>(resolve => { started = resolve; });
  const { agent } = participant(async () => { started(); return new Promise<DialogReply>(() => {}); });
  const session = await opening(t, agent);
  const pending = session.execute({ kind: 'book-survey' });
  const rejected = assert.rejects(pending, CommandInterrupted);
  await ready; await session.interrupt(); await rejected;
  assert.ok(session.work());
  await session.close();
});

test('any one fulfilled standing survey alternative qualifies; unfulfilled alternatives and failure diagnostics do not', () => {
  const catalog = captureApplicationCatalog(configured()), ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
  const inquiry = ledger.invoke(request('book-survey', {}, surveyContract.id)).invocation;
  const add = (key: string, type: string, body: unknown) => {
    const handle = ledger.begin({ producer: agentic(), invocation: inquiry.id });
    const accepted = ledger.accept([{ production: handle, contribution: { investigrams: [{ key, qualification: caveat, items: [{ key: 'answer', type, body }],
      declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: inquiry.result }, members: [local(key)] }] }] } }]);
    return { investigram: accepted.productions[0]!.investigrams[key]!, declaration: 'a' };
  };
  assert.throws(() => add('unfulfilled', 'prose', { text: 'No coverage contract.' }), /no book-survey-coverage/);
  assert.equal(hasQualifyingSurvey(ledger), false);
  const fulfilled = add('qualified', 'book-survey-coverage', coverage);
  assert.equal(hasQualifyingSurvey(ledger), true);
  const withdraw = ledger.begin({ producer: agentic(), invocation: inquiry.id });
  ledger.accept([{ production: withdraw, contribution: { investigrams: [{ key: 'withdraw', qualification: caveat,
    declarations: [{ key: 'w', operation: 'withdraw', displaces: [fulfilled], grounds: { text: 'Coverage is no longer applicable.' } }] }] } }]);
  assert.equal(hasQualifyingSurvey(ledger), false);
});

test('compact startup bounds vocabulary with explicit continuation and charges reused acquisition work', async () => {
  const catalog = captureApplicationCatalog(configured()), store = new MemoryProgramRecordStore(), ledger = sessionLedger(store, sessionId, catalog.operations);
  const inquiry = ledger.invoke(request('book-survey', {}, surveyContract.id)).invocation;
  const seed = ledger.begin({ producer: agentic(), invocation: inquiry.id });
  const tags = Array.from({ length: 20 }, (_, index) => `tag-${index}`);
  ledger.accept([{ production: seed, contribution: withFocus({ key: 'vocabulary', qualification: caveat,
    bookObjects: tags.map(key => ({ key, kind: 'book-tag' })), items: tags.map(key => ({ key, type: 'book-description', body: { name: key, description: 'A qualified meaning.' } })),
    declarations: tags.map(key => ({ key, operation: 'add', target: { kind: 'book-object', object: { local: key }, role: 'description' }, members: [local('vocabulary', key)] })) }, ...tags) }]);
  const { agent, inputs } = participant(input => answer(input, 'book-survey-coverage', coverage));
  const evaluate = contributionEvaluation(store, ledger, { lookup: () => undefined, query: () => ({ status: 'available', records: [], selected: [], limitations: ['Controlled empty module population.'] }) },
    new InvestigationUsage(), { agent, operations: catalog.operations }, async () => {}, new AbortController().signal);
  const result = await evaluate.evaluate(request('book-survey', {}, surveyContract.id), catalog.operations['book-survey']!, surveyContract, { fresh: true, subject: sessionId });
  assert.equal(result.execution?.outcome.kind, 'accepted');
  const discovery = inputs[0]!.responses.find(response => response.tool === 'contribution' && response.kind === 'discovery'
    && (response.value as { scope: { kind: string; objectKind?: string } }).scope.objectKind === 'tags');
  assert.ok(discovery?.tool === 'contribution');
  const page = discovery.value as { entries: unknown[]; next: string | null; total: number };
  assert.equal(page.total, 20); assert.equal(page.entries.length, 12); assert.ok(page.next);
  assert.ok(inputs[0]!.remaining.toolCalls < 128);
  assert.ok(JSON.stringify(inputs[0]!.responses).length < 100000);
  assert.ok(result.execution!.production.deliveries.length > 0);
});

test('failed first survey retains incidental objects but page-situation still returns prerequisite-not-met', async t => {
  const { agent, inputs } = participant((input, index) => {
    if (input.request.operation === 'functionality') return answer(input, 'prose', { text: 'Local.' });
    if (index) return { kind: 'ended' };
    return { kind: 'submit', intermediate: true, contribution: withFocus({ key: 'tag', qualification: caveat,
      bookObjects: [{ key: 'tag', kind: 'book-tag' }], items: [{ key: 'name', type: 'book-description', body: { name: 'Incidental', description: 'Not survey coverage.' } }],
      declarations: [{ key: 'name', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [local('tag', 'name')] }] }, 'name') };
  });
  const session = await opening(t, agent);
  try {
    const failed = await session.execute({ kind: 'book-survey' });
    assert.equal(failed.kind, 'answer'); if (failed.kind === 'answer') assert.equal(failed.failed, true);
    assert.equal(projection(failed).fulfillment, 'no-designated-answer');
    assert.equal((await session.book.discover({ kind: 'book-objects', objectKind: 'tags' })).total, 1);
    const input = await origin(session), count = inputs.length;
    const blocked = await session.execute({ kind: 'page-situation', page: input.page, answers: input.answers, need: 'Tags' });
    assert.equal(blocked.kind, 'resolution'); if (blocked.kind === 'resolution') assert.equal(blocked.resolution.reason, 'prerequisite-not-met');
    assert.equal(inputs.length, count);
  } finally { await session.close(); }
});

test('failed page-situation preserves its qualified interim answer separately from failed attempt reporting', async t => {
  const { agent } = participant((input, index) => {
    if (input.request.operation === 'functionality') return answer(input, 'prose', { text: 'Local.' });
    if (input.request.operation === 'book-survey') return answer(input, 'book-survey-coverage', coverage);
    return index ? { kind: 'ended' } : { ...answer(input, 'page-situation', { ...situation, status: 'limited', uncertainties: ['Further context remains unexplored.'] }), intermediate: true } as DialogReply;
  });
  const session = await opening(t, agent);
  try {
    await session.execute({ kind: 'book-survey' });
    const input = await origin(session);
    const result = await session.execute({ kind: 'page-situation', page: input.page, answers: input.answers, need: 'Context' });
    assert.equal(projection(result).fulfillment, 'fulfilled');
    assert.equal(result.kind, 'answer'); if (result.kind !== 'answer') return;
    assert.equal(result.failed, true);
    assert.equal(result.reporting!.contribution!.outcome.kind, 'investigation-failure');
    assert.equal(result.reporting!.organizing!.recommendations[0]!.situation.status, 'limited');
    assert.ok(result.reporting!.organizing!.acceptedChanges.length);
  } finally { await session.close(); }
});

test('organizers reuse existing outside-repertoire pages but cannot introduce new destinations outside it', () => {
  const definitions = configured();
  const catalog = captureApplicationCatalog({ ...definitions, operations: { ...definitions.operations, outside: { ...definitions.operations.guide!, id: 'outside' } } });
  const ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
  const guide = ledger.registerPage(request('guide', { perspective: 'responsibilities' }));
  const outside = ledger.registerPage(request('outside', { perspective: 'responsibilities' }));
  const inquiry = ledger.invoke(request('book-survey', {}, surveyContract.id)).invocation;
  const survey = ledger.begin({ producer: agentic(), invocation: inquiry.id });
  const contribution = { investigrams: [{ key: 'relationship', qualification: caveat,
    bookObjects: [{ key: 'relationship', kind: 'book-relationship', endpoints: [guide.id, outside.id] }],
    items: [{ key: 'note', type: 'prose', body: { text: 'Controlled relationship proposal.' } }] }] };
  const position = ledger.position;
  const reused = ledger.registerInquiry(survey, request('outside', { perspective: 'responsibilities' }));
  assert.equal(reused.node!.id, outside.id);
  assert.equal(ledger.position, position);
  assert.throws(() => ledger.registerInquiry(survey, request('outside', { perspective: 'interactions' })), /repertoire/);
  assert.equal(ledger.position, position, 'refused registration creates no inquiry');
  const unplaced = ledger.invoke(request('outside', { perspective: 'interactions' })).result;
  const before = ledger.position;
  assert.throws(() => ledger.registerInquiry(survey, request('outside', { perspective: 'interactions' })), /repertoire/);
  assert.throws(() => ledger.accept([{ production: survey, contribution: { investigrams: [{ key: 'new', qualification: caveat,
    bookObjects: [{ key: 'new', kind: 'page-node', result: unplaced.id }],
    items: [{ key: 'note', type: 'prose', body: { text: 'Attempt to create an outside page.' } }] }] } }]), /repertoire/);
  assert.equal(ledger.position, before, 'an existing inquiry is insufficient authority to create a new page');
  ledger.accept([{ production: survey, contribution: withFocus({ ...contribution.investigrams[0]!,
    bookObjects: [...contribution.investigrams[0]!.bookObjects, { key: 'reused', kind: 'page-node', result: outside.result }],
    items: [{ key: 'assertion', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: guide.id, narrower: outside.id, perspectives: [], grounds: 'Existing pages provide complementary context.' } }],
    declarations: [{ key: 'assert', operation: 'add', target: { kind: 'book-object', object: { local: 'relationship' }, role: 'relationship' },
      members: [local('relationship', 'assertion')], grounds: { text: 'Existing pages provide complementary context.' } }] }, 'assert') }]);
  const producer = ledger.begin({ producer: agentic(), invocation: ledger.result(outside.result).origin });
  const accepted = ledger.accept([{ production: producer, contribution: { investigrams: [{ key: 'answer', qualification: caveat,
    items: [{ key: 'answer', type: 'prose', body: { text: 'An outside-repertoire origin answer.' } }],
    declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: outside.result }, members: [local('answer')] }] }] } }]);
  const input = { need: 'Context', answers: [{ designation: { investigram: accepted.productions[0]!.investigrams.answer!, declaration: 'a' } }] };
  const situationInquiry = ledger.invoke(request('page-situation', input, catalog.operations['page-situation']!.resultContracts![0]!, [{ kind: 'book-object', object: outside.id }])).invocation;
  const handle = ledger.begin({ producer: agentic(), invocation: situationInquiry.id });
  ledger.accept([{ production: handle, contribution }]);
  assert.equal(ledger.bookObjects().filter(object => object.kind === 'book-relationship').length, 2);
  const other = ledger.registerPage(request('outside', { perspective: 'interactions' }));
  const recommend = ledger.begin({ producer: agentic(), invocation: situationInquiry.id });
  const relationship = ledger.bookObjects().find(object => object.kind === 'book-relationship')!;
  ledger.accept([{ production: recommend, contribution: { investigrams: [{ key: 'recommend', qualification: caveat,
    items: [{ key: 'answer', type: 'page-situation', body: { ...situation,
      destinations: [{ page: other.id, grounds: 'Existing perspective.' }], relationships: [{ relationship: relationship.id, grounds: 'Existing connection.' }] } }],
    declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: situationInquiry.result }, members: [local('recommend')] }] }] } }]);
});

test('page-situation refuses its requesting page as a destination regardless of repertoire membership', () => {
  for (const included of [true, false]) {
    const definitions = configured();
    const catalog = captureApplicationCatalog({ ...definitions, repertoire: included ? definitions.repertoire! : [] });
    const ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
    const page = ledger.registerPage(request('guide', { perspective: 'responsibilities' }));
    const source = ledger.begin({ producer: agentic(), invocation: ledger.result(page.result).origin });
    const accepted = ledger.accept([{ production: source, contribution: { investigrams: [{ key: 'source', qualification: caveat,
      items: [{ key: 'answer', type: 'prose', body: { text: 'Local answer.' } }], declarations: [{ key: 'a', operation: 'add',
        target: { kind: 'result', result: page.result }, members: [local('source')] }] }] } }]);
    const inquiry = ledger.invoke(request('page-situation', { need: 'Context', answers: [{ designation: {
      investigram: accepted.productions[0]!.investigrams.source!, declaration: 'a' } }] }, catalog.operations['page-situation']!.resultContracts![0]!,
    [{ kind: 'book-object', object: page.id }])).invocation;
    const handle = ledger.begin({ producer: agentic(), invocation: inquiry.id });
    const position = ledger.position;
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'self', qualification: caveat,
      items: [{ key: 'answer', type: 'page-situation', body: { ...situation, destinations: [{ page: page.id, grounds: 'Self recommendation.' }] } }],
      declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: inquiry.result }, members: [local('self')] }] }] } }]), /cannot recommend the requesting page/);
    assert.equal(ledger.position, position);
    assert.equal(ledger.designations(inquiry.result).length, 0);
    handle.close();
  }
});

test('organizing reports distinguish answer designations, map changes, withdrawals and registrations', async t => {
  const { agent } = participant((input, index) => {
    if (!index) return { kind: 'submit', intermediate: true, contribution: withFocus({ key: 'map', qualification: caveat,
      bookObjects: [{ key: 'tag', kind: 'book-tag' }], items: [{ key: 'name', type: 'book-description', body: { name: 'Temporary', description: 'Controlled vocabulary.' } }],
      declarations: [{ key: 'name', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [local('map', 'name')] }] }, 'name') };
    // The ordinary submission acknowledgement supplies the accepted address.
    const acknowledgement = input.responses.find(response => response.tool === 'accepted-submission');
    assert.ok(acknowledgement?.tool === 'accepted-submission');
    const description = { investigram: acknowledgement.acceptance.productions[0]!.investigrams.map!, declaration: 'name' };
    return { kind: 'submit', contribution: { investigrams: [{ key: 'final', qualification: caveat,
      items: [{ key: 'answer', type: 'book-survey-coverage', body: coverage }], declarations: [
        { key: 'withdraw', operation: 'withdraw', displaces: [description], grounds: { text: 'Remove the temporary description.' } },
        { key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result }, members: [local('final')] }] }] } };
  });
  const session = await opening(t, agent);
  try {
    const result = await session.execute({ kind: 'book-survey' });
    assert.equal(result.kind, 'answer'); if (result.kind !== 'answer') return;
    assert.equal(result.failed, false);
    const report = result.reporting!.organizing!;
    assert.equal(report.registrations.length, 2);
    const subject = report.registrations.find(event => event.subject.kind === 'book-object')!.subject;
    assert.equal(subject.kind, 'book-object'); if (subject.kind !== 'book-object') return;
    const target = { kind: 'book-object', object: subject.object, role: 'description' };
    assert.deepEqual(report.acceptedChanges.map(change => ({ operation: change.operation, targets: change.targets })), [
      { operation: 'add', targets: [target] },
      { operation: 'add', targets: [{ kind: 'result', result: report.registrations.map(event => event.subject).find(subject => subject.kind === 'question')!.result }] },
      { operation: 'withdraw', targets: [target] },
      { operation: 'add', targets: [{ kind: 'result', result: projection(result).question.result }] }]);
  } finally { await session.close(); }
});

test('only surveys revise survey designations while both broad organizers can supply focused answers', () => {
  const catalog = captureApplicationCatalog(configured()), ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
  const page = ledger.registerPage(request('guide', { perspective: 'responsibilities' }));
  const source = ledger.begin({ producer: agentic(), invocation: ledger.result(page.result).origin });
  const accepted = ledger.accept([{ production: source, contribution: { investigrams: [{ key: 'source', qualification: caveat,
    items: [{ key: 'answer', type: 'prose', body: { text: 'Local answer.' } }], declarations: [{ key: 'a', operation: 'add',
      target: { kind: 'result', result: page.result }, members: [local('source')] }] }] } }]);
  const subjects: SubjectRef[] = [{ kind: 'book-object', object: page.id }];
  const rationale = ledger.invoke(request('node-characterization', {}, catalog.operations['node-characterization']!.resultContracts![0]!, subjects)).invocation;
  const situationInquiry = ledger.invoke(request('page-situation', { need: 'Context', answers: [{ designation: {
    investigram: accepted.productions[0]!.investigrams.source!, declaration: 'a' } }] }, catalog.operations['page-situation']!.resultContracts![0]!, subjects)).invocation;
  const survey = ledger.invoke(request('book-survey', {}, surveyContract.id)).invocation;
  const addition = { key: 'answer', operation: 'add', target: { kind: 'result', result: survey.result }, members: [local('coverage')] };
  const contribution = { investigrams: [{ key: 'coverage', qualification: caveat,
    items: [{ key: 'answer', type: 'book-survey-coverage', body: coverage }], declarations: [addition] }] };
  for (const inquiry of [rationale, situationInquiry]) {
    const handle = ledger.begin({ producer: agentic(), invocation: inquiry.id }), position = ledger.position;
    assert.throws(() => ledger.accept([{ production: handle, contribution }]), /Only book-survey productions/);
    assert.equal(ledger.position, position);
    assert.equal(hasQualifyingSurvey(ledger), false);
    handle.close();
  }
  const seed = ledger.begin({ producer: agentic(), invocation: survey.id });
  const seeded = ledger.accept([{ production: seed, contribution }]);
  const designation = { investigram: seeded.productions[0]!.investigrams.coverage!, declaration: 'answer' };
  for (const inquiry of [rationale, situationInquiry]) for (const operation of ['supersede', 'withdraw']) {
    const handle = ledger.begin({ producer: agentic(), invocation: inquiry.id }), position = ledger.position;
    const declaration = { key: 'revision', operation, displaces: [designation], grounds: { text: 'Controlled revision.' },
      ...(operation === 'supersede' ? { target: addition.target, members: addition.members } : {}) };
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ ...contribution.investigrams[0]!, declarations: [declaration] }] } }]), /Only book-survey productions/);
    assert.equal(ledger.position, position);
    assert.equal(ledger.standing(designation).state, 'standing');
    assert.equal(hasQualifyingSurvey(ledger), true);
    handle.close();
  }
  const revise = ledger.begin({ producer: agentic(), invocation: survey.id });
  ledger.accept([{ production: revise, contribution: { investigrams: [{ ...contribution.investigrams[0]!, declarations: [
    { ...addition, operation: 'supersede', displaces: [designation], grounds: { text: 'The survey updates its own coverage.' } }] }] } }]);
  assert.equal(ledger.standing(designation).state, 'displaced');
  assert.equal(hasQualifyingSurvey(ledger), true);

  for (const inquiry of [survey, situationInquiry]) {
    const producer = ledger.begin({ producer: agentic(), invocation: inquiry.id });
    const receipt = ledger.accept([{ production: producer, contribution: { investigrams: [{ key: 'node', qualification: caveat,
      items: [{ key: 'answer', type: 'node-characterization', body: { summary: 'Retain the current placement.',
        grounds: ['The page addresses a distinct perspective.'], uncertainties: ['Only this page was assessed.'] } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: rationale.result }, members: [local('node')] }],
    }] } }]);
    const supplied = { investigram: receipt.productions[0]!.investigrams.node!, declaration: 'answer' };
    assert.deepEqual(ledger.association(supplied).declaration.target, { kind: 'result', result: rationale.result });
    assert.equal(ledger.standing(supplied).state, 'standing');
  }
  assert.equal(ledger.designations(rationale.result).length, 2);
});


test('organizing invalidation after interim acceptance refuses final publication and later gate use', async t => {
  const root = temporaryDirectory(t, 'postcode-organizing-invalidated-');
  cpSync(path.resolve('fixtures/module-investigation-assessment'), root, { recursive: true });
  execFileSync('git', ['init', '--quiet', root]);
  const reports: import('../src/lib/investigation/contracts.js').AttemptReport[] = [];
  let accepted = false;
  const { agent } = participant((input, index) => {
    if (!index) return { ...answer(input, 'book-survey-coverage', coverage, 'interim'), intermediate: true } as DialogReply;
    accepted = input.responses.some(response => response.tool === 'accepted-submission');
    writeFileSync(path.join(root, 'counter.ts'), 'export const changed = 2;');
    return answer(input, 'book-survey-coverage', { ...coverage, coverage: 'Must not be published after invalidation.' }, 'late');
  });
  const opened = await openApplication({ configPath: path.join(root, 'tsconfig.json') }, { investigation: { agent, onReport: report => reports.push(report) } }, configured());
  assert.equal(opened.status, 'opened'); if (opened.status !== 'opened') return;
  try {
    await assert.rejects(opened.session.execute({ kind: 'book-survey' }), SessionInvalidated);
    assert.equal(accepted, true);
    assert.equal(reports.at(-1)?.termination, 'invalidated');
    assert.equal(opened.session.work()?.status, 'invalidated');
    await assert.rejects(opened.session.execute({ kind: 'book-survey' }), SessionInvalidated);
    await assert.rejects(opened.session.book.map(), SessionInvalidated);
  } finally { await opened.session.close(); }
});

test('page-situation acquires both independently qualified answers and distinguishes a single-answer need', async t => {
  let localRun = 0;
  const { agent, inputs } = participant(input => {
    if (input.request.operation === 'functionality') return answer(input, 'prose', { text: ++localRun === 1 ? 'First independent perspective.' : 'Second independent perspective.' });
    return input.request.operation === 'book-survey' ? answer(input, 'book-survey-coverage', coverage) : answer(input, 'page-situation', situation);
  });
  const session = await opening(t, agent);
  try {
    const first = await origin(session);
    const second = projection(await session.execute({ kind: 'lens', lens: 'summarize', designation: { kind: 'name', value: 'counter' }, fresh: true }));
    await session.execute({ kind: 'book-survey' });
    const selections = second.alternatives.map(alternative => ({ designation: alternative.designation }));
    assert.equal(selections.length, 2);
    const both = projection(await session.execute({ kind: 'page-situation', page: first.page, answers: selections, need: 'Context spanning both perspectives' }));
    const input = inputs.at(-1)!;
    const acquired = input.responses.filter(response => response.tool === 'contribution' && response.kind === 'entry');
    const captured = JSON.stringify(acquired);
    for (const text of ['First independent perspective.', 'Second independent perspective.', ...caveat.limitations]) assert.ok(captured.includes(text));
    for (const selection of selections) assert.ok(captured.includes(selection.designation.investigram));
    const one = projection(await session.execute({ kind: 'page-situation', page: first.page, answers: first.answers, need: 'Context spanning both perspectives' }));
    assert.notEqual(one.question.result, both.question.result);
  } finally { await session.close(); }
});

for (const selectedOnly of [true, false]) for (const displaced of [false, true]) test(`page-situation supplies transitive ${selectedOnly ? 'selected content' : 'whole answers'} and exact qualified routes (${displaced ? 'displaced' : 'standing'} outer)`, async t => {
  let outer: AssociationAddress | undefined;
  const { agent, inputs } = participant(input => {
    if (input.request.operation !== 'functionality') return input.request.operation === 'book-survey'
      ? answer(input, 'book-survey-coverage', coverage) : answer(input, 'page-situation', situation);
    if (outer && !displaced) return { kind: 'submit', contribution: { investigrams: [{ key: 'replacement', qualification: caveat,
      items: [{ key: 'new', type: 'prose', body: { text: 'Different answer.' } }],
      declarations: [{ key: 'new', operation: 'supersede', target: { kind: 'result', result: input.request.result },
        displaces: [outer], members: [local('replacement', 'new')], grounds: { text: 'Replace the original grouping.' } }] }] } };
    if (outer) return { kind: 'submit', contribution: { investigrams: [{ key: 'withdrawal', qualification: caveat,
      declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [outer], grounds: { text: 'The outer grouping is no longer endorsed.' } }] }] } };
    const use = (declaration: string) => ({ kind: 'association', association: { investigram: { local: 'source' }, declaration } });
    return { kind: 'submit', contribution: { investigrams: [{ key: 'source', qualification: caveat,
      items: [{ key: 'text', type: 'prose', body: { text: 'Exact nested answer material.' }, qualification: { limitations: ['Selected item limitation.'] } },
        { key: 'other', type: 'prose', body: { text: 'Unselected sibling content.' } }],
      declarations: [
        { key: 'inner', members: [local('source', 'text'), local('source', 'other')] },
        { key: 'middle', members: [use('inner')] },
        { key: 'alternate', members: [use('inner')] },
        { key: 'unrelated', members: [local('source', 'other')] },
        { key: 'outer', members: [use('middle'), use('alternate'), use('unrelated')] },
      ].map(({ key, members }) => ({ key, operation: 'add', target: { kind: 'result', result: input.request.result }, members,
        qualification: { limitations: [`${key} use limitation.`] }, grounds: { text: `${key} selection grounds.` } })) }] } };
  });
  const session = await opening(t, agent);
  try {
    const first = await origin(session);
    const alternative = first.value.alternatives.find(value => value.designation.declaration === 'outer')!;
    outer = alternative.designation;
    const selected = alternative.items.find(value => value.address.item === 'text')!.address;
    if (displaced) await session.execute({ kind: 'lens', lens: 'summarize', designation: { kind: 'name', value: 'counter' }, fresh: true });
    await session.execute({ kind: 'book-survey' });
    const answers = [{ designation: outer, ...(selectedOnly ? { selection: { item: selected, component: null } } : {}) }];
    const result = await session.execute({ kind: 'page-situation', page: first.page, answers, need: 'Context for this exact nested selection' });
    const value = projection(result), startup = inputs.at(-1)!;
    assert.deepEqual(startup.request.parameters.answers, answers);
    assert.deepEqual(value.question.request.parameters.answers, answers, 'request identity retains the outer designation');
    const uses: DeliveredAssociation[] = [], items: DeliveredItem[] = [];
    for (const response of startup.responses) if (response.tool === 'contribution') {
      if (response.kind === 'entry') {
        const use = response.value as DeliveredAssociation;
        uses.push(use); items.push(...use.content);
      }
      if (response.kind === 'member') {
        const member = response.value as { association: DeliveredAssociation; item: DeliveredItem };
        uses.push(member.association); items.push(member.item);
      }
    }
    const selectedItems = items.filter(item => item.address.item === 'text');
    assert.equal(selectedItems.length, 1, 'shared nested membership delivers this body once');
    assert.deepEqual(selectedItems[0]!.item!.body, { text: 'Exact nested answer material.' });
    assert.deepEqual(selectedItems[0]!.qualification?.limitations, ['Selected item limitation.']);
    assert.equal(items.filter(item => item.address.item === 'other').length, selectedOnly ? 0 : 2, 'whole answers retain each direct qualified use of the sibling');
    const routeUses = uses.filter(use => use.address.investigram === outer!.investigram);
    const expectedUses = selectedOnly ? ['alternate', 'inner', 'middle', 'outer'] : ['alternate', 'inner', 'middle', 'outer', 'unrelated'];
    assert.deepEqual(routeUses.map(use => use.address.declaration).sort(), expectedUses);
    for (const use of routeUses) {
      assert.deepEqual(use.declaration.qualification?.limitations, [`${use.address.declaration} use limitation.`]);
      assert.equal(use.declaration.grounds?.text, `${use.address.declaration} selection grounds.`);
      assert.deepEqual(use.owner.qualification?.limitations, caveat.limitations);
    }
    const outerUse = routeUses.find(use => use.address.declaration === 'outer')!;
    assert.equal(outerUse.status.standing.state, displaced ? 'displaced' : 'standing');
    if (displaced) assert.equal(outerUse.displacements[0]!.declaration.grounds?.text, 'The outer grouping is no longer endorsed.');
    assert.equal(JSON.stringify(startup.responses).includes('Unselected sibling content.'), !selectedOnly);
    assert.ok(!JSON.stringify(startup.responses).includes('Item is not a member'));
    assert.equal(result.kind, 'answer'); if (result.kind !== 'answer') return;
    const deliveries = result.usage.attempts.find(attempt => attempt.attempt === result.reporting!.attempt)!.contributionDeliveries!;
    assert.deepEqual(deliveries.filter(delivery => delivery.kind === 'association' && delivery.association.investigram === outer!.investigram)
      .map(delivery => delivery.kind === 'association' && delivery.association.declaration).sort(), expectedUses);
    const deliveredItems = deliveries.filter(delivery => delivery.kind === 'item' && delivery.item.investigram === selected.investigram && delivery.item.item === 'text');
    assert.equal(deliveredItems.length, 1);
    assert.ok(deliveredItems[0]!.kind === 'item');
    assert.deepEqual(deliveredItems[0]!.item, selected);
    assert.deepEqual(deliveredItems[0]!.route, { ...outer, declaration: 'inner' });
    assert.ok(deliveries.filter(d => d.kind === 'association' && d.association.investigram === outer!.investigram
      || d.kind === 'item' && d.item.investigram === selected.investigram).every(d => d.purposes.join() === 'fixed-examination'));
    if (!displaced) {
      const before = structuredClone(value);
      const revised = projection(await session.execute({ kind: 'lens', lens: 'summarize', designation: { kind: 'name', value: 'counter' }, fresh: true }));
      const replacement = revised.alternatives.find(alternative => alternative.designation.declaration === 'new')!;
      const call = { kind: 'page-situation' as const, page: first.page, need: 'Context for this exact nested selection' };
      const previous = projection(await session.execute({ ...call, answers }));
      assert.equal(previous.question.result, value.question.result);
      assert.deepEqual(previous.alternatives[0]!.producing, []);
      const next = projection(await session.execute({ ...call, answers: [{ designation: replacement.designation }] }));
      assert.notEqual(next.question.result, value.question.result);
      assert.deepEqual(previous.question.request.parameters.answers, answers);
      assert.deepEqual(value, before);
    }
  } finally { await session.close(); }
});

test('situation answer designations reject retained self-destinations through direct and nested reuse atomically', () => {
  for (const nested of [false, true]) for (const producerOrigin of ['first', 'second']) {
    const catalog = captureApplicationCatalog(configured()), ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
    const pages = ['responsibilities', 'interactions'].map(perspective => ledger.registerPage(request('guide', { perspective })));
    const inquiries = pages.map(page => {
      const source = ledger.begin({ producer: agentic(), invocation: ledger.result(page.result).origin });
      const accepted = ledger.accept([{ production: source, contribution: { investigrams: [{ key: 'source', qualification: caveat,
        items: [{ key: 'answer', type: 'prose', body: { text: 'Page answer.' } }], declarations: [{ key: 'a', operation: 'add',
          target: { kind: 'result', result: page.result }, members: [local('source')] }] }] } }]);
      return ledger.invoke(request('page-situation', { need: 'Context', answers: [{ designation: {
        investigram: accepted.productions[0]!.investigrams.source!, declaration: 'a' } }] }, catalog.operations['page-situation']!.resultContracts![0]!,
      [{ kind: 'book-object', object: page.id }])).invocation;
    });
    const seed = ledger.begin({ producer: agentic(), invocation: inquiries[0]!.id });
    const accepted = ledger.accept([{ production: seed, contribution: { investigrams: [{ key: 'recommend', qualification: caveat,
      items: [{ key: 'answer', type: 'page-situation', body: { ...situation, destinations: [{ page: pages[1]!.id, grounds: 'Context for the first page.' }] } }],
      declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: inquiries[0]!.result }, members: [local('recommend')] }] }] } }]);
    const owner = accepted.productions[0]!.investigrams.recommend!;
    const member = nested ? { kind: 'association', association: { investigram: owner, declaration: 'a' } }
      : { kind: 'item', item: { investigram: owner, item: 'answer' } };
    const handle = ledger.begin({ producer: agentic(), invocation: inquiries[producerOrigin === 'first' ? 0 : 1]!.id });
    const contribution = (result: typeof inquiries[number]['result']) => ({ investigrams: [{ key: 'reuse', qualification: caveat,
      declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result }, members: [member] }] }] });
    const position = ledger.position;
    assert.throws(() => ledger.accept([{ production: handle, contribution: contribution(inquiries[1]!.result) }]), /cannot recommend the requesting page/);
    assert.equal(ledger.position, position);
    assert.equal(ledger.designations(inquiries[1]!.result).length, 0);
    ledger.accept([{ production: handle, contribution: contribution(inquiries[0]!.result) }]);
    assert.equal(ledger.designations(inquiries[0]!.result).length, 2, 'valid retained reuse remains permitted');
  }
});

test('subject-derived architecture follow-up refuses book context before invocation instead of throwing', async t => {
  let architecture: SubjectRef;
  const { agent, inputs } = participant(input => {
    if (input.request.operation === 'functionality') return answer(input, 'prose', { text: 'Architecture subject.' });
    assert.equal(input.request.operation, 'book-survey');
    return { kind: 'submit', contribution: { investigrams: [{ key: 'offer', qualification: caveat,
      items: [{ key: 'answer', type: 'book-survey-coverage', body: coverage }],
      declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: input.request.result }, members: [local('offer')] }],
      options: [{ key: 'bad-context', meaning: 'Explain an architectural subject with incompatible context.', request: {
        operation: 'explain-selection', subjects: [{ subject: architecture }],
        context: [{ kind: 'content', item: { investigram: { local: 'offer' }, item: 'answer' } }] } }] }] } };
  });
  const definitions = configured();
  const session = await opening(t, agent, { ...definitions, operations: { ...definitions.operations,
    'explain-selection': { id: 'explain-selection', audience: 'human-facing', domain: 'subjects', subject: 'selected-content',
      method: 'test/explain-selection@1', objective: 'Explain the selected content.', resultContracts: [null] } } });
  try {
    const first = await origin(session);
    architecture = { kind: 'content', item: first.value.alternatives[0]!.items[0]!.address, component: null };
    const survey = projection(await session.execute({ kind: 'book-survey' }));
    const count = inputs.length;
    const result = await session.execute({ kind: 'lens', lens: 'follow-up', designation: { kind: 'reference', value: survey.alternatives[0]!.designation.investigram }, parameters: { option: 'bad-context' } });
    assert.equal(result.kind, 'resolution');
    if (result.kind === 'resolution') assert.equal(result.resolution.reason, 'unsupported-subject');
    assert.equal(inputs.length, count, 'unsupported context never starts an investigator');
  } finally { await session.close(); }
});

for (const mode of ['whole', 'selected', 'mixed', 'bounded']) test(`page-situation shares identical startup acquisitions across answers (${mode})`, async t => {
  const body = mode === 'bounded' ? 'Long selected answer. '.repeat(4000) : 'Shared architectural answer.';
  const { agent, inputs } = participant(input => {
    if (input.request.operation !== 'functionality') return input.request.operation === 'book-survey'
      ? answer(input, 'book-survey-coverage', coverage) : answer(input, 'page-situation', situation);
    const use = (declaration: string) => ({ kind: 'association', association: { investigram: { local: 'source' }, declaration } });
    return { kind: 'submit', contribution: { investigrams: [{ key: 'source', qualification: caveat,
      items: [{ key: 'text', type: 'prose', body: { text: body }, qualification: { limitations: ['Shared item limitation.'] } },
        { key: 'other', type: 'prose', body: { text: 'Required only by the whole answer.' } }],
      declarations: [
        { key: 'inner', members: [local('source', 'text'), local('source', 'other')] },
        { key: 'bridge', members: [use('inner')] },
        { key: 'contrast', members: [local('source', 'text')] },
        { key: 'left', members: [use('bridge')] },
        { key: 'right', members: [use('bridge'), use('contrast')] },
      ].map(({ key, members }) => ({ key, operation: 'add', target: { kind: 'result', result: input.request.result }, members,
        qualification: { limitations: [`${key} qualification.`] }, grounds: { text: `${key} grounds.` } })) }] } };
  });
  const session = await opening(t, agent);
  try {
    const first = await origin(session), owner = first.value.alternatives[0]!.designation.investigram;
    const item = { investigram: owner, item: 'text' };
    const whole = ['left', 'right'].map(declaration => ({ designation: { investigram: owner, declaration } }));
    const selected = whole.map(answer => ({ ...answer, selection: { item, component: null } }));
    const answers = mode === 'mixed' ? [...whole, ...selected] : mode === 'selected' ? selected : whole;
    await session.execute({ kind: 'book-survey' });
    const result = await session.execute({ kind: 'page-situation', page: first.page, answers, need: 'Consider both outer answers.' });
    const value = projection(result), startup = inputs.at(-1)!;
    assert.deepEqual(new Set((startup.request.parameters.answers as typeof answers).map(answer => JSON.stringify(answer))), new Set(answers.map(answer => JSON.stringify(answer))));
    assert.deepEqual(value.question.request.parameters.answers, startup.request.parameters.answers);
    const answerWork = result.attribution.evidence.filter(work => work.query.kind === 'contribution'
      && ['entry', 'member'].includes(work.query.request.kind)
      && (work.query.request as { entry: AssociationAddress }).entry.investigram === owner);
    const expected: ContributionTool[] = [];
    for (const declaration of ['left', 'right', 'bridge', 'inner', 'contrast']) {
      const association = { investigram: owner, declaration };
      if (mode !== 'selected') expected.push({ kind: 'entry', entry: association, content: true });
      if (mode === 'selected' || mode === 'mixed') expected.push(['inner', 'contrast'].includes(declaration)
        ? { kind: 'member', entry: association, item } : { kind: 'entry', entry: association });
    }
    const requests = answerWork.map(work => work.query.kind === 'contribution' ? work.query.request : assert.fail());
    assert.equal(requests.length, expected.length, 'identical requests are charged once across all answers');
    for (const request of expected) assert.equal(requests.filter(actual => JSON.stringify(actual) === JSON.stringify(request)).length, 1);
    const uses: DeliveredAssociation[] = [], items: DeliveredItem[] = [];
    for (const response of startup.responses) if (response.tool === 'contribution') {
      if (response.kind === 'entry') {
        const use = response.value as DeliveredAssociation;
        if (use.address.investigram === owner) { uses.push(use); items.push(...use.content); }
      } else if (response.kind === 'member') {
        const member = response.value as { association: DeliveredAssociation; item: DeliveredItem };
        if (member.association.address.investigram === owner) { uses.push(member.association); items.push(member.item); }
      }
    }
    for (const use of uses) {
      assert.deepEqual(use.declaration.qualification?.limitations, [`${use.address.declaration} qualification.`]);
      assert.equal(use.declaration.grounds?.text, `${use.address.declaration} grounds.`);
      assert.deepEqual(use.owner.qualification?.limitations, caveat.limitations);
      assert.equal(use.status.standing.state, 'standing');
      const original = first.value.support.uses.find(entry => entry.address.investigram === owner && entry.address.declaration === use.address.declaration)!;
      assert.deepEqual(use.declaration.members, original.declaration.members, 'each outer and intermediate membership is preserved');
    }
    for (const outer of ['left', 'right']) assert.ok(uses.some(use => use.address.declaration === outer));
    const textItems = items.filter(delivered => delivered.address.item === 'text');
    assert.equal(textItems.length, mode === 'bounded' ? 0 : mode === 'mixed' ? 4 : 2, 'different qualified routes and request options remain distinct');
    for (const delivered of textItems) {
      assert.deepEqual(delivered.item!.body, { text: body });
      assert.deepEqual(delivered.qualification?.limitations, ['Shared item limitation.']);
      assert.deepEqual(delivered.owner.qualification?.limitations, caveat.limitations);
    }
    if (mode !== 'bounded') assert.deepEqual([...new Set(textItems.map(delivered => delivered.route!.declaration))].sort(), ['contrast', 'inner']);
    assert.equal(items.filter(delivered => delivered.address.item === 'other').length, ['whole', 'mixed'].includes(mode) ? 1 : 0);
    assert.equal(result.kind, 'answer'); if (result.kind !== 'answer') return;
    const deliveries = result.usage.attempts.find(attempt => attempt.attempt === result.reporting!.attempt)!.contributionDeliveries!;
    const actual = deliveries.filter(delivery => (delivery.kind === 'association' ? delivery.association.investigram : delivery.kind === 'item' ? delivery.item.investigram : null) === owner);
    assert.ok(actual.every(delivery => delivery.purposes.length === 1 && delivery.purposes[0] === 'fixed-examination'));
    assert.equal(actual.filter(delivery => delivery.kind === 'association').length, uses.length);
    assert.deepEqual(actual.filter(delivery => delivery.kind === 'item').map(delivery => [delivery.item, delivery.route]), items.map(delivered => [delivered.address, delivered.route]));
    for (const work of answerWork) {
      const request = work.query.kind === 'contribution' ? work.query.request as { entry: AssociationAddress } : assert.fail();
      const withheld = mode === 'bounded' && ['inner', 'contrast'].includes(request.entry.declaration);
      assert.equal(work.delivery, withheld ? 'withheld' : 'delivered');
      assert.deepEqual(work.outcome!.purposes, ['fixed-examination']);
      assert.equal(work.outcome!.status, withheld ? 'unavailable' : 'available');
      if (withheld) { assert.deepEqual(work.outcome!.contributions, []); assert.match(work.reason!, /character bound/); }
    }
  } finally { await session.close(); }
});

test('terminal survey shortfalls withhold proposed book identities and preserve earlier qualifying coverage', async () => {
  const catalog = captureApplicationCatalog(configured()), store = new MemoryProgramRecordStore();
  const ledger = sessionLedger(store, sessionId, catalog.operations);
  const surveyRequest = request('book-survey', {}, surveyContract.id);
  let complete = false, replace: AssociationAddress | undefined;
  const { agent, inputs } = participant(input => {
    if (complete) {
      const previous = input.responses.find(response => response.tool === 'prior-partial-content');
      assert.ok(previous?.tool === 'prior-partial-content');
      assert.deepEqual(previous.items.map(address => address.item), ['name']);
      return answer(input, 'book-survey-coverage', coverage);
    }
    const destination = (perspective: string) => ({ key: perspective, request: { operation: 'guide', subjects: [project], parameters: { perspective } } });
    return { kind: 'submit', contribution: { inquiries: [destination('interactions'), destination('responsibilities')], investigrams: [
      { key: 'map', qualification: caveat, bookObjects: [
        { key: 'from', kind: 'page-node', result: { local: 'interactions' } }, { key: 'to', kind: 'page-node', result: { local: 'responsibilities' } },
        { key: 'edge', kind: 'book-relationship', endpoints: [{ local: 'from' }, { local: 'to' }] },
        { key: 'tag', kind: 'book-tag' }],
        items: [{ key: 'name', type: 'book-description', body: { name: 'A tag', description: 'Proposed grouping' } },
          { key: 'link', type: 'book-tag-assignment', body: { tag: { local: 'tag' }, definitions: [{ investigram: { local: 'map' }, declaration: 'name' }] } },
          { key: 'dependent', type: 'prose', body: { text: 'About the assignment' }, support: [{ investigram: { local: 'map' }, item: 'link' }] }],
        declarations: [{ key: 'name', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [local('map', 'name')] },
          { key: 'answer', ...(replace ? { operation: 'supersede', displaces: [replace], grounds: { text: 'Revised survey.' } } : { operation: 'add' }),
            target: { kind: 'result', result: input.request.result }, members: [local('map', 'dependent')] }] }] } };
  });
  const evaluate = () => contributionEvaluation(store, ledger, { lookup: () => undefined, query: () => ({ status: 'available', records: [], selected: [], limitations: ['Fixture.'] }) },
    new InvestigationUsage(), { agent, operations: catalog.operations }, async () => {}, new AbortController().signal);
  const run = (fresh: boolean) => evaluate().evaluate(surveyRequest, catalog.operations['book-survey']!, surveyContract, { fresh, subject: sessionId });
  for (const prior of [false, true]) {
    if (prior) {
      complete = true;
      const accepted = await run(true);
      replace = accepted.attemptResult!.answers[0]!.designation;
      complete = false;
    }
    const short = await run(prior), partial = short.attemptResult!.partial!;
    assert.equal(short.attemptResult?.outcome.kind, 'contract-shortfall');
    assert.deepEqual(partial.retained.map(item => item.item), ['name']);
    assert.deepEqual(partial.excluded.map(item => item.address.item), ['link', 'dependent']);
    assert.deepEqual(ledger.bookObjects(), []);
    assert.deepEqual(ledger.questions('guide'), []);
    assert.equal(hasQualifyingSurvey(ledger), prior);
    if (replace) assert.equal(ledger.standing(replace).state, 'standing');
    const calls = inputs.length, reused = await run(false);
    assert.equal(reused.reused, true);
    assert.deepEqual(reused.attemptResult, short.attemptResult);
    assert.equal(inputs.length, calls);
  }
});

test('a survey publishes focused vocabulary, placed accounts and their characterizations as complete judgments', () => {
  const catalog = captureApplicationCatalog(configured()), ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
  const survey = ledger.invoke(request('book-survey', {}, surveyContract.id)).invocation;
  const page = ledger.registerPage(request('guide', { perspective: 'interactions' }));
  const production = ledger.begin({ producer: agentic(), invocation: survey.id });
  production.inventory({ kind: 'result', result: page.result }, 'current-only');
  const ref = (local: string) => ({ local });
  const placed = (key: string, result: string) => ({ key, kind: 'account-node', result: ref(result) });
  const characterization = (key: string, object: unknown) => ({ key, request: { operation: 'node-characterization', subjects: [{ kind: 'book-object', object }] } });
  const inquiries = [focusRequest, { ...focusRequest, key: 'vocabulary' },
    { key: 'architecture', request: { operation: 'architectural-survey', subjects: [project] } },
    characterization('placement', ref('placed')), characterization('arch-placement', ref('arch-node'))];
  const attribute = (key: string, object: string, role: string, item: string) => ({
    key, operation: 'add', target: { kind: 'book-object', object: ref(object), role }, members: [local('map', item)],
  });
  const tagUses = ['definition', 'tag-label'], nodeUses = ['description', 'node-label', 'assignment'], edgeUses = ['edge-description', 'edge-label', 'edge-assertion'];
  const map = { key: 'map', qualification: caveat, bookObjects: [placed('placed', 'focus'), placed('arch-node', 'architecture'),
    { key: 'tag', kind: 'book-tag' }, { key: 'edge', kind: 'book-relationship', endpoints: [page.id, ref('placed')] }],
    items: [{ key: 'description', type: 'book-description', body: { name: 'Shared state', description: 'Ownership across calls.' } },
      { key: 'label', type: 'prose', body: { text: 'Shared state' } },
      { key: 'assignment', type: 'book-tag-assignment', body: { tag: ref('tag'), definitions: [use('map', 'definition').association] } },
      { key: 'assertion', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: page.id, narrower: ref('placed'), perspectives: [], grounds: 'The overview includes this particular concern.' } }],
    declarations: [attribute('definition', 'tag', 'description', 'description'), attribute('tag-label', 'tag', 'label', 'label'),
      attribute('description', 'placed', 'description', 'description'), attribute('node-label', 'placed', 'label', 'label'),
      attribute('assignment', 'placed', 'tag-assignment', 'assignment'), attribute('arch-label', 'arch-node', 'label', 'label'),
      attribute('edge-description', 'edge', 'description', 'description'), attribute('edge-label', 'edge', 'label', 'label'),
      attribute('edge-assertion', 'edge', 'relationship', 'assertion')] };
  const architecture = { key: 'architecture', qualification: caveat, items: [{ key: 'answer', type: 'architectural-survey',
    acceptanceContract: 'architectural-survey', qualification: caveat,
    body: { summary: 'State persists across calls.', responsibilities: ['Own state.'], interactions: ['Accept calls.'], structuralContext: ['Project scope.'], uncertainties: ['Controlled fixture.'] } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: ref('architecture') },
      acceptanceContract: 'architectural-survey', qualification: caveat, members: [local('architecture')] }] };
  const submit = (omit?: string, wrongEndpoint = false, otherAnswers: unknown[] = []) => {
    const select = (keys: string[]) => keys.filter(key => key !== omit).map(key => use('map', key));
    return ledger.accept([{ production, contribution: { inquiries, investigrams: [map,
      suppliedAssessment('broad', 'organizing-focus', ref('focus'), []),
      suppliedAssessment('tags', 'organizing-focus', ref('vocabulary'), select(tagUses)),
      suppliedAssessment('placement', 'node-characterization', ref('placement'), select(wrongEndpoint ? nodeUses : [...nodeUses, ...edgeUses])),
      suppliedAssessment('arch-placement', 'node-characterization', ref('arch-placement'), select(wrongEndpoint ? ['arch-label', ...edgeUses] : ['arch-label'])),
      ...otherAnswers,
    ] } }], { intermediate: true }).productions[0]!;
  };
  const before = ledger.position;
  assert.throws(() => ledger.accept([{ production, contribution: {
    inquiries: [focusRequest, { key: 'empty', request: { operation: 'architectural-survey', subjects: [] } }],
    investigrams: [suppliedAssessment('broad', 'organizing-focus', ref('focus'), [])],
  } }], { intermediate: true }), /subject cardinality/);
  assert.equal(ledger.position, before);
  assert.deepEqual(ledger.questions('organizing-focus'), []);
  assert.deepEqual(ledger.questions('architectural-survey'), []);
  assert.throws(() => submit(undefined, false, [architecture]), /Output contract/);
  assert.equal(ledger.position, before);
  assert.deepEqual(ledger.questions('architectural-survey'), []);
  for (const key of [...tagUses, ...nodeUses, ...edgeUses, 'arch-label']) {
    assert.throws(() => submit(key), new RegExp('Select the .* declaration "' + key + '"'));
    assert.equal(ledger.position, before);
    assert.equal(ledger.questions('organizing-focus').length, 0);
    assert.equal(ledger.bookObjects().length, 1);
  }
  assert.throws(() => submit(undefined, true), /eligible map entries/);
  const surveyAnswer = { key: 'coverage', qualification: caveat, items: [{ key: 'answer', type: 'book-survey-coverage', body: coverage }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: survey.result },
      members: [local('coverage'), use('map', 'definition')] }] };
  assert.throws(() => submit('definition', false, [surveyAnswer]), /Select the description declaration "definition"/);
  const nodeAssessingTag = suppliedAssessment('other', 'node-characterization', ref('placement'), [use('map', 'definition')]);
  assert.throws(() => submit('definition', false, [nodeAssessingTag]), /eligible map entries/);
  const focusAssessingNode = suppliedAssessment('other', 'organizing-focus', ref('focus'), [use('map', 'assignment')]);
  assert.throws(() => submit('assignment', false, [focusAssessingNode]), /eligible map entries/);
  assert.equal(ledger.position, before);
  const accepted = submit(), previous = { investigram: accepted.investigrams.map!, declaration: 'definition' };
  for (const [key, inquiry] of [['broad', 'focus'], ['tags', 'vocabulary'], ['placement', 'placement'], ['arch-placement', 'arch-placement']] as const) {
    const owner = ledger.investigram(accepted.investigrams[key]!);
    assert.equal(owner.production, production.id);
    assert.deepEqual(ledger.designations(accepted.inquiries![inquiry]!).map(entry => entry.address), [{ investigram: owner.id, declaration: 'answer' }]);
  }
  const registered = accepted.inquiries!.architecture!;
  assert.deepEqual(ledger.designations(registered), []);
  assert.equal(ledger.questions('architectural-survey')[0]!.result, registered);
  const independent = ledger.begin({ producer: agentic(), invocation: ledger.result(registered).origin });
  ledger.accept([{ production: independent, contribution: { investigrams: [{ ...architecture,
    declarations: architecture.declarations.map(declaration => ({ ...declaration, target: { kind: 'result', result: registered } })) }] } }]);
  assert.equal(ledger.designations(registered)[0]!.owner.production, independent.id);
  assert.equal(ledger.bookObjects().filter(object => object.kind === 'account-node' && object.result === registered).length, 1);
  const revised = { key: 'update', qualification: caveat, items: [{ key: 'meaning', type: 'book-description', body: { name: 'State lifetime', description: 'Duration of shared control state.' } }],
    declarations: [{ key: 'meaning', operation: 'supersede', target: { kind: 'book-object', object: accepted.bookObjects.tag, role: 'description' },
      displaces: [previous], grounds: { text: 'Distinguish lifetime from ownership.' }, members: [local('update', 'meaning')] },
    { key: 'retire', operation: 'withdraw', displaces: [{ investigram: accepted.investigrams.map, declaration: 'tag-label' }], grounds: { text: 'The old label is ambiguous.' } }] };
  assert.throws(() => ledger.accept([{ production, contribution: { investigrams: [revised] } }], { intermediate: true }), /Select the description/);
  const stillOld = suppliedAssessment('stale', 'organizing-focus', accepted.inquiries!.vocabulary, [{ kind: 'association', association: previous }]);
  assert.throws(() => ledger.accept([{ production, contribution: { investigrams: [revised, stillOld] } }], { intermediate: true }), /Select the description/);
  assert.equal(ledger.standing(previous).state, 'standing');
  assert.equal(ledger.standing({ investigram: accepted.investigrams.map!, declaration: 'tag-label' }).state, 'standing');
  const updated = ledger.accept([{ production, contribution: { investigrams: [revised,
    suppliedAssessment('assessment', 'organizing-focus', accepted.inquiries!.vocabulary, [use('update', 'meaning')])] } }], { intermediate: true });
  production.close('interrupted');
  assert.equal(ledger.production(production.id).submissions!.length, 2);
  assert.ok(ledger.production(production.id).deliveries.some(entry => entry.kind === 'scope' && entry.scope.kind === 'result' && entry.scope.result === page.result));
  assert.equal(ledger.standing(previous).state, 'displaced');
  assert.equal(ledger.standing({ investigram: updated.productions[0]!.investigrams.assessment!, declaration: 'answer' }).state, 'standing');
  assert.equal(ledger.designations(accepted.inquiries!.placement!).length, 1);
});

test('a book-domain producer outside the organizer contracts can revise an existing node without supplying an assessment', () => {
  const definitions = configured();
  const catalog = captureApplicationCatalog({ ...definitions, operations: { ...definitions.operations,
    'book-observation': { id: 'book-observation', audience: 'agent-facing', domain: 'book', subject: 'project',
      method: 'test/book-observation@1', resultContracts: [null], objective: 'Record an observation of the current map.' },
  } });
  const ledger = sessionLedger(new MemoryProgramRecordStore(), sessionId, catalog.operations);
  const page = ledger.registerPage(request('guide', { perspective: 'interactions' }));
  const inquiry = ledger.invoke(request('book-observation')).invocation;
  const production = ledger.begin({ producer: agentic(), invocation: inquiry.id });
  const result = ledger.accept([{ production, contribution: { investigrams: [{ key: 'existing', qualification: caveat,
    items: [{ key: 'label', type: 'prose', body: { text: 'Interaction overview' } }],
    declarations: [{ key: 'label', operation: 'add', target: { kind: 'book-object', object: page.id, role: 'label' }, members: [local('existing', 'label')] }],
  }] } }]).productions[0]!;
  assert.equal(ledger.standing({ investigram: result.investigrams.existing!, declaration: 'label' }).state, 'standing');
  assert.equal(ledger.questions('node-characterization').length, 0);
});
