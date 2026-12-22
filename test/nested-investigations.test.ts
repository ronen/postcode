import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import type { AttributedWork } from '../src/lib/work-attribution.js';
import { test, type TestContext } from 'node:test';
import { openApplication, CommandInterrupted, SessionInvalidated, SessionBusy } from '../src/lib/application/index.js';
import type { ApplicationResult, ApplicationSession } from '../src/lib/application/index.js';
import { applicationCatalog, captureApplicationCatalog, type ApplicationCatalog } from '../src/lib/application/catalog.js';
import { sharedCeiling, type RequestCeiling } from '../src/lib/investigation/request-budget.js';
import { investigationBounds } from '../src/lib/investigation/bounds.js';
import type { DialogInput, DialogReply } from '../src/lib/contributions/dialog.js';
import type { DeliveredAssociation, DeliveredInventory, DeliveredItem } from '../src/lib/contributions/production.js';
import type { BookNodeId, ItemAddress, QueryResultId, SubjectRef } from '../src/lib/contributions/model.js';
import { ScriptedContributionAgent, caveat, entitySubject, proseContribution } from './contribution-agent.js';
import { temporaryDirectory } from './temporary-directory.js';

const architecture = 'architectural-survey';
const survey = { kind: 'book-survey' } as const;
const summary = { kind: 'lens', lens: 'summarize', designation: { kind: 'name', value: 'counter' } } as const;
const project = { kind: 'scope', scope: 'configured-project' } as const;
const ask = (operation = architecture, subjects: unknown[] = [project], fresh = false) =>
  ({ kind: 'evaluate', request: { operation, subjects }, fresh });
const tools = (...requests: unknown[]): DialogReply => ({ kind: 'tools', requests });
const inventory = (result: QueryResultId) => ({ kind: 'inventory', scope: { kind: 'result', result }, inventory: 'current-only' });
const organizers = { 'book-survey': [architecture], 'page-situation': [architecture] };
const catalog = (evaluationRepertoires: Record<string, string[]> = organizers): ApplicationCatalog =>
  ({ ...applicationCatalog, evaluationRepertoires });
const body = { summary: 'Independent finding', responsibilities: ['Count'], interactions: ['Increment'],
  structuralContext: ['Module'], uncertainties: ['Controlled'] };
const coverage = { coverage: 'Counter', limitations: ['Limited'], unresolvedLeads: [], stoppingReason: 'Covered' };
function answer(input: DialogInput, content: unknown = body, key = 'finding', intermediate = false): DialogReply {
  const type = input.request.operation === 'book-survey' ? 'book-survey-coverage' : input.request.operation;
  const value = type === 'book-survey-coverage' ? coverage
    : type === 'page-situation' ? { status: 'complete', tags: [], destinations: [], relationships: [], changes: [], coverage: 'Counter', uncertainties: [], stoppingReason: 'Covered' }
    : content;
  return { kind: 'submit', intermediate, contribution: { investigrams: [{ key, qualification: caveat, items: [{ key, type, body: value }],
    declarations: [{ key, operation: 'add', target: { kind: 'result', result: input.request.result },
      members: [{ kind: 'item', item: { investigram: { local: key }, item: key } }] }] }] } };
}
function reports(input: DialogInput) {
  return input.responses.flatMap(response => response.tool === 'evaluation' ? [response.report] : []);
}
function data<T>(input: DialogInput, index = 0): T {
  const response = input.responses[index]!;
  assert.equal(response.tool, 'contribution');
  return response.value as T;
}
function result(value: ApplicationResult) {
  assert.equal(value.kind, 'answer');
  assert.equal(value.answer.content.contract, 'contribution');
  return { ...value, projection: value.answer.content.value.projection, reporting: value.reporting! };
}
async function page(session: ApplicationSession) {
  const { projection } = result(await session.execute(summary));
  const node = await session.book.registerPage(projection.question.request);
  return { kind: 'page-situation' as const, page: node.id as BookNodeId, need: 'Context',
    answers: projection.alternatives.map(({ designation }) => ({ designation })) };
}
type Step = (input: DialogInput, index: number, signal: AbortSignal) => DialogReply | Promise<DialogReply>;
async function fixture(t: TestContext, step: Step, definitions = applicationCatalog, ceiling: Partial<RequestCeiling> = {}, bounds = investigationBounds,
  observe?: (entry: AttributedWork) => void) {
  const root = temporaryDirectory(t, 'postcode-nested-');
  const source = path.join(root, 'counter.ts'), configPath = path.join(root, 'tsconfig.json');
  writeFileSync(configPath, JSON.stringify({ compilerOptions: { noLib: true, types: [] }, files: ['counter.ts', 'scheduler.ts'] }));
  writeFileSync(path.join(root, 'scheduler.ts'), 'export const scheduler = 1;');
  writeFileSync(source, 'export const counter = 1;');
  const agent = new ScriptedContributionAgent(Array.from({ length: 12 }, (_, index) => (input, signal) => step(input, index, signal)));
  const opened = await openApplication({ configPath }, { investigation: { agent, bounds, sharedCeiling: { ...sharedCeiling, ...ceiling } },
    onWork: progress => { if (progress.kind === 'work') observe?.(progress.entry); } }, definitions);
  assert.equal(opened.status, 'opened');
  t.after(() => opened.session.close());
  return { session: opened.session, agent, source };
}

test('admission follows captured capabilities including unresolved choices and possible prerequisites', async t => {
  const invalid = [{ missing: [architecture] }, { functionality: ['missing'] }, { functionality: [architecture, architecture] },
    { functionality: ['organizing-focus'] }, { [architecture]: ['book-survey'] }];
  for (const value of invalid) assert.throws(() => captureApplicationCatalog(catalog(value)), /repertoire/);
  const operations = applicationCatalog.operations;
  for (const mode of ['direct', 'prerequisite', 'empty']) {
    const targets = mode === 'empty' ? [] : [architecture];
    const definitions = { ...catalog({ [mode === 'direct' ? 'functionality' : 'clarification']: targets }),
      operations: { ...operations, functionality: { ...operations.functionality!, possiblePrerequisites: mode === 'prerequisite' ? ['clarification'] : [] } } };
    const { session, agent } = await fixture(t, () => ({ kind: 'ended' }), definitions);
    targets.splice(0);
    const missing = await session.execute({ ...summary, designation: { kind: 'name', value: 'absent' } });
    assert.equal(!!missing.context.constraints.wholeRequestBudget, mode !== 'empty');
    assert.equal(!!missing.attribution.budget, mode !== 'empty');
    const unresolved = await session.execute({ kind: 'lens', lens: 'follow-up', designation: { kind: 'reference', value: 'missing' }, parameters: { option: 'x' } });
    assert.equal(!!unresolved.attribution.budget, mode !== 'empty');
    assert.equal((await session.execute({ kind: 'lens', lens: 'modules', designation: { kind: 'configured-project' } })).attribution.budget, undefined);
    assert.equal(agent.inputs.length, 0);
    const actual = result(await session.execute(summary));
    assert.equal(actual.attribution.budget?.spent.calls, mode === 'empty' ? undefined : 1);
    assert.equal(result(await session.execute(summary)).reporting.reused, true);
    assert.equal(agent.inputs.length, 1);
  }
});

for (const family of ['book-survey', 'page-situation']) test(family + ' cannot pass a lead through a proposed Entity', async t => {
  const lead = 'Private page need and hypothesis';
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === 'functionality') return { kind: 'submit', contribution: proseContribution(input) };
    assert.notEqual(input.request.operation, architecture, 'The proposed subject must never reach a child');
    if (input.request.operation !== family) return answer(input);
    assert.equal(input.domain, 'book');
    assert.doesNotMatch(input.instructions, /entityKind|introduced in entities|Introduce a new thing/);
    if (!index) return { kind: 'submit', intermediate: true, contribution: { investigrams: [{
      key: 'proposal', qualification: caveat, entities: [{ key: 'lead', entityKind: lead }],
    }] } };
    if (index === 1) {
      const rejection = input.responses[0]!;
      assert.equal(rejection.tool, 'invalid-submission');
      assert.match(rejection.problem, /Only Architecture-domain producers/);
      // There is no receipt. Neither registration nor evaluation can use the local key.
      const subjects = [{ kind: 'entity', entity: { local: 'lead' } }];
      return tools({ kind: 'register-inquiry', request: { operation: architecture, subjects } }, ask(architecture, subjects));
    }
    assert.equal(input.responses[0]!.tool, 'unavailable');
    assert.deepEqual(reports(input), [{ disposition: 'declined', reason: 'invalid-request' }]);
    return answer(input);
  });
  const request = family === 'book-survey' ? survey : await page(session);
  if (family === 'page-situation') assert.equal(result(await session.execute(survey)).failed, false);
  const completed = result(await session.execute(request));
  assert.equal(completed.failed, false);
  assert.deepEqual(completed.reporting.organizing!.registrations, []);
  assert.equal((await session.book.discover({ kind: 'questions', investigation: architecture })).total, 0);
  assert.ok(!agent.inputs.flat().some(input => JSON.stringify(input).includes(lead)));
});

test('repeated Book Entity introduction leaves no partial content or bundled inquiry after repair', async t => {
  const { session } = await fixture(t, () => ({ kind: 'submit', contribution: {
    inquiries: [{ key: 'account', request: { operation: architecture, subjects: [project] } }],
    investigrams: [{ key: 'proposal', qualification: caveat, entities: [{ key: 'lead', entityKind: 'Book hypothesis' }],
      items: [{ key: 'note', type: 'prose', body: { text: 'Otherwise retainable' } }] }],
  } }));
  const completed = result(await session.execute(survey));
  const attempt = completed.reporting.contribution!;
  assert.equal(attempt.outcome.kind, 'invalid-submission');
  assert.equal(attempt.outcome.category, 'authority');
  assert.equal(attempt.partial, undefined);
  assert.deepEqual(completed.reporting.organizing!.registrations, []);
  assert.equal((await session.book.discover({ kind: 'questions', investigation: architecture })).total, 0);
});

test('both default organizers acquire the same independent account and a later reader discovers it from one Entity', async t => {
  let discovered: ItemAddress[];
  const marker = 'Only the independent assessment says this';
  const { session, agent } = await fixture(t, (input, index) => {
    const operation = input.request.operation;
    if (operation === 'functionality') {
      const module = entitySubject(input);
      if (!input.request.fresh) return { kind: 'submit', contribution: proseContribution(input) };
      assert.equal(input.evaluationRepertoire, undefined);
      if (!index) {
        const catalogue = data<{ catalogue: { entries: { label: string; key: string }[] } }>(input).catalogue;
        const attribute = catalogue.entries.find(entry => entry.label === 'Boundaries')!.key;
        return tools({ kind: 'referents', entity: module },
          { kind: 'inventory', scope: { kind: 'entity', entity: module, attribute }, inventory: 'current-only' });
      }
      if (index === 1) {
        assert.ok(!JSON.stringify(input.responses).includes(marker));
        discovered = data<{ handles: ItemAddress[] }>(input).handles;
        return tools({ kind: 'entry', entry: data<DeliveredInventory>(input, 1).listed[0], content: true });
      }
      const entry = data<DeliveredAssociation>(input);
      assert.equal(entry.owner.origin?.request.operation, architecture);
      assert.equal(entry.owner.origin?.request.subjects.length, 2);
      const address = entry.content[0]!.address;
      assert.deepEqual(discovered.find(handle => handle.investigram === address.investigram && handle.item === address.item), address);
      assert.ok(entry.content[0]!.owner.qualification);
      assert.match(JSON.stringify(entry.content), new RegExp(marker));
      return { kind: 'submit', contribution: proseContribution(input) };
    }
    if (operation === architecture) {
      assert.deepEqual(input.evaluationRepertoire, []);
      assert.equal(input.request.subjects.length, 2);
      assert.equal(input.domain, 'architecture');
      assert.match(input.instructions, /entityKind/);
      assert.match(input.instructions, /Associate the account with relevant Entities/);
      assert.deepEqual(input.request.context, []);
      assert.ok(!JSON.stringify(input).includes('Private page need'));
      const referents = input.request.subjects.map(value => {
        const { subject } = value as { subject: SubjectRef };
        assert.equal(subject.kind, 'entity');
        return subject.entity;
      });
      const members = [{ kind: 'item', item: { investigram: { local: 'account' }, item: 'finding' } }];
      return { kind: 'submit', contribution: { investigrams: [{ key: 'account', qualification: caveat,
        attributes: referents.map((entity, index) => ({ key: 'boundaries-' + index, entity, type: 'concern',
          label: 'Boundaries', meaning: 'Which boundaries matter?' })),
        items: [{ key: 'finding', type: architecture, referents, body: { ...body, summary: marker } }],
        declarations: [...referents.map((entity, index) => ({ key: 'by-entity-' + index, operation: 'add',
          target: { kind: 'entity', entity, attribute: { local: 'boundaries-' + index } }, members })),
          { key: 'designation', operation: 'add', target: { kind: 'result', result: input.request.result }, members }] }] } };
    }
    assert.deepEqual(input.evaluationRepertoire, [architecture]);
    assert.match(input.instructions, /"evaluate"/);
    assert.doesNotMatch(input.instructions, /Supply type "architectural-survey"/);
    if (!index) return tools({ kind: 'modules' });
    if (index === 1) {
      const modules = input.responses[0]!;
      assert.equal(modules.tool, 'evidence');
      const subjects = modules.entities.filter(pair => modules.response.selected.includes(pair.record))
        .map(({ entity }) => ({ kind: 'entity', entity }));
      assert.equal(subjects.length, 2);
      return tools(ask(architecture, operation === 'book-survey' ? [...subjects, subjects[0]] : subjects.reverse()));
    }
    if (index === 2) {
      const [report] = reports(input);
      assert.equal(report!.disposition, operation === 'book-survey' ? 'executed' : 'reused');
      assert.ok(!JSON.stringify(report).includes(marker));
      return tools(inventory(report!.result!));
    }
    if (index === 3) return tools({ kind: 'entry', entry: data<DeliveredInventory>(input).listed[0], content: true });
    assert.match(JSON.stringify(data<DeliveredAssociation>(input).content), new RegExp(marker));
    return answer(input);
  }, applicationCatalog);
  for (const family of ['book-survey', 'page-situation']) {
    const request = family === 'book-survey' ? survey : { ...await page(session), need: 'Private page need' };
    const completed = result(await session.execute(request));
    assert.equal(completed.failed, false);
    assert.equal(completed.attribution.budget!.spent.calls, request === survey ? 6 : 5);
    assert.equal(completed.reporting.organizing!.registrations.length, request === survey ? 1 : 0);
    assert.equal(result(await session.execute(request)).reporting.reused, true);
  }
  assert.equal((await session.book.discover({ kind: 'book-objects', objectKind: 'nodes' })).total, 1);
  assert.equal(result(await session.execute({ ...summary, fresh: true })).failed, false);
  assert.equal(agent.inputs.filter(inputs => inputs[0]!.request.operation === architecture).length, 1);
});

for (const family of ['book-survey', 'page-situation']) test('interrupt a default ' + family + ' while its independent survey is pending', async t => {
  let start!: () => void;
  const started = new Promise<void>(resolve => { start = resolve; });
  const { session, agent } = await fixture(t, (input, _index, signal) => {
    if (input.request.operation === 'functionality') return { kind: 'submit', contribution: proseContribution(input) };
    if (input.request.operation === family) return tools(ask());
    if (input.request.operation !== architecture) return answer(input);
    start();
    return new Promise(resolve => signal.addEventListener('abort', () => resolve(answer(input)), { once: true }));
  }, applicationCatalog);
  const request = family === 'book-survey' ? survey : await page(session);
  if (family === 'page-situation') assert.equal(result(await session.execute(survey)).failed, false);
  const rejected = assert.rejects(session.execute(request), CommandInterrupted);
  await started;
  await session.interrupt();
  await rejected;
  assert.deepEqual(session.usage().attempts.slice(-2).map(attempt => attempt.termination), ['interrupted', 'interrupted']);
  assert.equal(agent.closes, agent.inputs.length);
  assert.equal(session.work()!.status, 'interrupted');
});

test('a non-string subject kind cannot coerce, register a question or abort the batch', async t => {
  const { session, agent } = await fixture(t, (input, index) => {
    if (index) return answer(input);
    return tools(ask(architecture, [{ kind: { toString: null } }]), ask(architecture, [{ kind: ['scope'], scope: 'configured-project' }]),
      { kind: 'discovery', scope: { kind: 'questions', investigation: architecture } });
  });
  const done = result(await session.execute(survey));
  assert.equal(done.failed, false);
  assert.deepEqual(done.reporting.organizing!.registrations, []);
  const reply = agent.inputs[0]![1]!;
  assert.deepEqual(reports(reply), Array(2).fill({ disposition: 'declined', reason: 'invalid-request' }));
  assert.equal(data<{ total: number }>(reply, 2).total, 0);
  assert.equal(agent.inputs.length, 1);
});

test('ordered child publication, exact registration attribution, sibling reuse and separate qualified recovery', async t => {
  let inquiry: QueryResultId;
  const discovery = { kind: 'discovery', scope: { kind: 'questions', investigation: architecture } };
  const { agent, session } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) {
      inquiry = input.request.result;
      return answer(input, { ...body, summary: 'Independent finding'.repeat(5000) });
    }
    if (!index) return tools(discovery, ask(architecture, [project, project]), discovery, ask(), ask('functionality'), { ...ask(), request: { ...ask().request, lead: 'Do not transmit' } });
    if (index === 1) return tools(inventory(inquiry));
    if (index === 2) return tools({ kind: 'entry', entry: data<DeliveredInventory>(input).listed[0], content: true },
      { kind: 'entry', entry: data<DeliveredInventory>(input).listed[0] });
    if (index === 3) {
      const entry = data<DeliveredAssociation>(input, 1);
      const member = entry.declaration.members[0]!;
      assert.equal(member.kind, 'item');
      return tools({ kind: 'member', entry: entry.address, item: member.item, excerptCharacters: 100 });
    }
    return answer(input);
  });
  const first = result(await session.execute(survey));
  assert.equal(first.failed, false);
  const [parent, child] = agent.inputs;
  assert.equal(agent.closes, 2);
  assert.deepEqual(child![0]!.evaluationRepertoire, []);
  assert.equal(child![0]!.request.subjects.length, 1);
  assert.equal(JSON.stringify(child![0]!.request).includes('Do not transmit'), false);
  const ordered = parent![1]!;
  assert.deepEqual(data<{ total: number }>(ordered).total, 0);
  assert.equal(data<{ total: number }>(ordered, 2).total, 1);
  const batch = reports(ordered);
  assert.deepEqual(batch.map(report => report.disposition === 'declined' ? report.reason : report.disposition),
    ['executed', 'reused', 'outside-repertoire', 'invalid-request']);
  assert.deepEqual(batch[1], { ...batch[0], disposition: 'reused' });
  assert.ok(!JSON.stringify(batch).includes('Independent finding'));
  assert.equal(parent![3]!.responses[0]!.tool, 'unavailable');
  assert.match(JSON.stringify(parent![4]!.responses), /Independent finding/);
  assert.equal(first.reporting.organizing!.registrations.length, 1);
  assert.equal(first.usage.calls, 6);
  assert.equal(first.attribution.budget!.spent.calls, 6);
  const [caller, nested] = first.usage.attempts;
  assert.equal(nested!.caller, caller!.attempt);
  assert.ok(caller!.contributionDeliveries!.some(receipt => receipt.kind === 'item' && receipt.coverage === 'excerpt'));
  const scopes = caller!.contributionDeliveries!.filter(receipt => receipt.kind === 'discovery-scope' && receipt.scope.kind === 'questions' && receipt.scope.investigation === architecture);
  assert.ok(scopes[0]!.position < scopes[1]!.position);
  assert.equal(first.attribution.work.filter(event => event.disposition === 'consumed' && event.outcome.nested).length, 4);
  const again = result(await session.execute(survey));
  assert.equal(again.reporting.reused, true);
  assert.equal(again.attribution.budget!.spent.calls, 0);
  assert.ok(again.attribution.budget!.spent.steps > 1);
  assert.deepEqual(again.attribution.parents, [first.context]);
});

test('a fresh active inquiry rejects both kinds of reentry at depth before reuse and permits retained reading', async t => {
  let active: QueryResultId, entity: unknown;
  const definitions = catalog({ functionality: [architecture], [architecture]: ['leaf'], leaf: ['functionality'] });
  const { agent, session } = await fixture(t, (input, index) => {
    if (input.request.operation === 'functionality') {
      active = input.request.result;
      entity = { kind: 'entity', entity: entitySubject(input) };
      if (input.request.fresh && !index) return tools(ask(), ask());
      return { kind: 'submit', contribution: proseContribution(input) };
    }
    if (input.request.operation === architecture) return index ? answer(input) : tools(ask('leaf'));
    return index ? { kind: 'ended' } : tools(ask('functionality', [entity]), ask('functionality', [entity], true), inventory(active));
  }, { ...definitions, operations: { ...definitions.operations, leaf: { ...definitions.operations[architecture]!, id: 'leaf' } } });
  const prior = result(await session.execute(summary));
  const fresh = result(await session.execute({ ...summary, fresh: true }));
  assert.equal(fresh.projection.question.result, prior.projection.question.result);
  const leaf = agent.inputs[3]![1]!;
  const [ordinary, forced] = reports(leaf);
  assert.equal(ordinary!.disposition, 'declined');
  assert.ok(ordinary?.disposition === 'declined' && ordinary.reason === 'active-chain');
  assert.deepEqual(ordinary.path, [active!, agent.inputs[2]![0]!.request.result, leaf.request.result, active!]);
  assert.deepEqual(forced, ordinary);
  assert.equal(data<DeliveredInventory>(leaf, 2).listed.length, 1);
  assert.equal(reports(agent.inputs[1]![1]!)[1]!.disposition, 'reused');
  assert.equal(fresh.usage.calls, 7);
  assert.equal(fresh.attribution.budget!.spent.calls, 6);
  assert.equal(agent.closes, 4);
});

for (const cause of ['interrupt', 'invalidate', 'defect']) test('terminal propagation at depth: ' + cause, async t => {
  let start!: () => void, finish!: (reply: DialogReply) => void;
  const started = new Promise<void>(resolve => { start = resolve; }), late = new Promise<DialogReply>(resolve => { finish = resolve; });
  const definitions = catalog({ ...organizers, [architecture]: ['leaf'] });
  const { agent, session, source } = await fixture(t, async input => {
    if (input.request.operation === 'book-survey') return tools(ask());
    if (input.request.operation === architecture) return tools(ask('leaf'));
    if (cause === 'invalidate') {
      writeFileSync(source, 'export const counter = 2;');
      return answer(input);
    }
    if (cause === 'defect') throw new Error('Controlled participant defect');
    start();
    return late;
  }, { ...definitions, operations: { ...definitions.operations, leaf: { ...definitions.operations[architecture]!, id: 'leaf' } } });
  const running = session.execute(survey);
  const rejected = assert.rejects(running, cause === 'interrupt' ? CommandInterrupted : cause === 'invalidate' ? SessionInvalidated : /Controlled participant defect/);
  if (cause === 'interrupt') {
    await started;
    await assert.rejects(session.execute(survey), SessionBusy);
    await session.interrupt();
    finish(answer(agent.inputs[2]![0]!));
  }
  await rejected;
  const termination = cause === 'defect' ? cause : cause === 'interrupt' ? 'interrupted' : 'invalidated';
  assert.equal(session.work()!.status, termination);
  const stops = session.work()!.work.flatMap(event => event.outcome.nestedStop ?? []);
  assert.deepEqual(stops, session.usage().attempts.slice(1).reverse().map(attempt => ({
    reason: termination, registered: true, attempt: attempt.attempt, invocation: attempt.invocation, result: attempt.inquiry,
  })));
  assert.equal(session.usage().calls, 3);
  assert.deepEqual(session.usage().attempts.map(value => value.termination), [termination, termination, termination]);
  assert.equal(agent.closes, 3);
  assert.equal(session.work()!.work.some(event => event.disposition === 'consumed' && event.outcome.nested), false);
});

for (const family of ['book-survey', 'page-situation']) for (const guard of ['shared', 'individual', 'both']) {
  test(family + ' without children: ' + guard + ' exhaustion and ordinary retries', async t => {
    let succeed = false;
    const { session, agent } = await fixture(t, input => input.request.operation === 'functionality'
      ? { kind: 'submit', contribution: proseContribution(input) }
      : input.request.operation !== family || succeed ? answer(input) : tools(),
    catalog(), { calls: guard === 'individual' ? 4 : 1 }, { ...investigationBounds, calls: guard === 'shared' ? 4 : 1 });
    const request = family === 'book-survey' ? survey : await page(session);
    if (family === 'page-situation') {
      const blocked = await session.execute(request);
      assert.equal(blocked.attribution.budget!.spent.calls, 0);
      assert.equal(result(await session.execute(survey)).failed, false);
    }
    const first = result(await session.execute(request)), next = result(await session.execute(request));
    assert.equal(first.reporting.contribution!.outcome.kind, guard === 'individual' ? 'limit-stop' : 'shared-stop');
    assert.equal(next.reporting.reused, guard === 'individual');
    assert.notEqual(first.context.id, next.context.id);
    assert.equal(next.attribution.budget!.spent.calls, guard === 'individual' ? 0 : 1);
    assert.equal(first.attribution.budget!.stopped, guard === 'individual' ? null : 'calls');
    if (guard === 'individual') return;
    succeed = true;
    const good = result(await session.execute(request));
    assert.equal(good.failed, false);
    succeed = false;
    const failed = result(await session.execute({ ...request, fresh: true }));
    assert.equal(failed.reporting.contribution!.outcome.kind, 'shared-stop');
    const reused = result(await session.execute(request));
    assert.equal(reused.reporting.attempt, good.reporting.attempt);
    assert.equal(reused.reporting.reused, true);
    assert.equal(reused.attribution.budget!.spent.calls, 0);
    assert.equal(agent.inputs.length, agent.closes);
  });
}

for (const published of [false, true]) test('shared stop in child preserves only accepted coverage: ' + published, async t => {
  let retry = false;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === 'functionality') return { kind: 'submit', contribution: proseContribution(input) };
    if (input.request.operation === architecture) return retry ? answer(input) : tools();
    if (input.request.operation === 'page-situation' || retry && index) return answer(input);
    if (published && !index && !retry) return answer(input, body, 'first', true);
    return tools(ask());
  }, catalog(), { calls: published ? 3 : 2 });
  const request = await page(session);
  const first = result(await session.execute(survey));
  assert.equal(first.reporting.contribution!.outcome.kind, 'shared-stop');
  assert.deepEqual(first.usage.attempts.slice(-2).map(item => item.termination), ['shared-stop', 'shared-stop']);
  assert.equal(first.attribution.budget!.spent.calls, published ? 3 : 2);
  const situation = await session.execute(request);
  assert.equal(situation.kind, published ? 'answer' : 'resolution');
  if (situation.kind === 'resolution') assert.equal(situation.resolution.reason, 'prerequisite-not-met');
  retry = true;
  const again = result(await session.execute(survey));
  assert.equal(again.reporting.reused, false);
  assert.equal(agent.inputs.filter(inputs => inputs[0]!.request.operation === architecture).length, 2);
});

test('stop after acceptance discards undelivered reads and reports but keeps the independent outcome', async t => {
  let retry = false;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture || index) return answer(input);
    return retry ? tools(ask()) : tools({ kind: 'discovery', scope: { kind: 'questions', investigation: architecture } }, ask());
  }, catalog(), { calls: 2 });
  const stopped = result(await session.execute(survey));
  assert.equal(stopped.reporting.contribution!.outcome.kind, 'shared-stop');
  assert.equal(stopped.usage.attempts[1]!.termination, 'accepted');
  assert.equal(stopped.usage.attempts[0]!.contributionDeliveries!.some(value => value.kind === 'discovery-scope'
    && value.scope.kind === 'questions' && value.scope.investigation === architecture), false);
  assert.equal(stopped.attribution.work.some(event => event.disposition === 'consumed' && event.outcome.nested), false);
  retry = true;
  const next = result(await session.execute(survey));
  assert.equal(next.failed, false);
  assert.equal(next.reporting.organizing!.registrations.length, 0);
  assert.equal(reports(agent.inputs.at(-1)![1]!)[0]!.disposition, 'reused');
  assert.equal(next.attribution.budget!.spent.calls, 2);
});

test('shared exhaustion during nested repair retains the finding for an ordinary retry without accepting the answer', async t => {
  let retry = false;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) {
      if (retry) return answer(input);
      return index ? tools() : answer(input, { summary: 'Partial assessment' });
    }
    return index ? answer(input) : tools(ask());
  }, catalog(), { calls: 3 });
  const stopped = result(await session.execute(survey));
  assert.equal(stopped.attribution.budget!.stopped, 'calls');
  assert.deepEqual(stopped.usage.attempts.map(attempt => attempt.termination), ['shared-stop', 'shared-stop']);
  const child = stopped.attribution.work.find(entry => entry.outcome.execution)?.outcome.execution;
  assert.equal(child?.outcome.kind, 'shared-stop');
  assert.deepEqual(child.answers, []);
  assert.equal(child.partial?.submission, 1);
  assert.equal(child.partial.retained.length, 1);
  assert.equal(child.partial.unapplied.length, 1);
  assert.equal(stopped.attribution.work.some(entry => entry.disposition === 'consumed' && entry.outcome.nested), false);

  retry = true;
  const next = result(await session.execute(survey));
  assert.equal(next.failed, false);
  assert.equal(next.reporting.reused, false);
  const resumed = agent.inputs[3]![0]!;
  assert.equal(resumed.request.result, agent.inputs[1]![0]!.request.result);
  assert.deepEqual(resumed.responses.find(response => response.tool === 'prior-partial-content'),
    { tool: 'prior-partial-content', items: child.partial.retained, total: 1 });
  assert.equal(reports(agent.inputs[2]![1]!)[0]!.disposition, 'executed');
});

for (const designated of [true, false]) for (const completed of [true, false]) {
  test(`nested interim coverage on execution and reuse, designated ${designated}, completed ${completed}`, async t => {
    const { session, agent } = await fixture(t, (input, index) => {
      if (input.request.operation === 'functionality') return { kind: 'submit', contribution: proseContribution(input) };
      if (input.request.operation === 'book-survey') {
        if (!input.request.fresh) return answer(input);
        if (index) return completed
          ? { kind: 'submit', contribution: { investigrams: [], report: { statement: 'Survey complete.' } } }
          : { kind: 'ended' };
        return { kind: 'submit', intermediate: true, contribution: { investigrams: [{ key: 'interim', qualification: caveat,
          items: [{ key: 'coverage', type: 'book-survey-coverage', body: coverage }],
          declarations: designated ? [{ key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result },
            members: [{ kind: 'item', item: { investigram: { local: 'interim' }, item: 'coverage' } }] }] : [],
        }] } };
      }
      if (!index) return tools(ask('book-survey', [project], true), ask('book-survey'));
      if (index === 1) {
        const run = reports(input)[0]!;
        assert.equal(run.disposition, 'executed');
        return tools(inventory(run.result), { kind: 'partial-items', production: run.production });
      }
      return answer(input);
    }, catalog({ 'page-situation': ['book-survey'] }));
    const prior = result(await session.execute(survey)).reporting.contribution!.answers[0]!.designation;
    const done = result(await session.execute(await page(session)));
    assert.equal(done.failed, false);
    const parent = agent.inputs.find(inputs => inputs[0]!.request.operation === 'page-situation')!;
    const [run, reuse] = reports(parent[1]!);
    assert.ok(run && run.disposition === 'executed');
    assert.deepEqual(reuse, { ...run, disposition: 'reused' });
    assert.equal(run.outcome, completed ? 'accepted' : 'investigation-failure');
    assert.equal(run.fulfillment, completed ? (designated ? 'fulfilled' : 'no-answer-supplied') : null);
    assert.equal(run.partialRetention, !designated);
    const { listed } = data<{ listed: ItemAddress[] }>(parent[2]!, 1);
    assert.equal(listed.length, 1);
    const interim = { investigram: listed[0]!.investigram, declaration: 'answer' };
    assert.notEqual(interim.investigram, prior.investigram);
    const supplied = designated ? [interim] : [];
    assert.deepEqual(data<DeliveredInventory>(parent[2]!).listed, [prior, ...supplied]);
    const executions = done.attribution.work.flatMap(event => event.outcome.execution ?? []);
    assert.deepEqual(executions.map(attempt => attempt.answers.map(answer => answer.designation)), [supplied, supplied]);
  });
}

for (const partial of [true, false]) test('a finding carries its own scope after execution and reuse, partial retention: ' + partial, async t => {
  const claim = 'Every inspected path checked cancellation.';
  const inability = 'Only synchronous paths were inspected. Scheduling remains unexamined.';
  const statement = 'Separate producer statement.';
  let reuse = false;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) {
      const submitted = answer(input, partial ? { summary: claim } : { ...body, summary: claim });
      assert.equal(submitted.kind, 'submit');
      return { ...submitted, contribution: { ...submitted.contribution as object, report: { inability, statement } } };
    }
    if (!index) return tools(ask());
    if (index === 1) {
      const report = reports(input)[0]!;
      assert.ok(report.disposition !== 'declined');
      assert.equal(report.disposition, reuse ? 'reused' : 'executed');
      assert.equal(report.outcome, partial ? 'contract-shortfall' : 'accepted');
      assert.equal(report.partialRetention, partial);
      assert.ok(report.reportedInability && report.statementWithheld);
      for (const text of [claim, inability, statement]) assert.ok(!JSON.stringify(report).includes(text));
      return tools(inventory(report.result), ...(partial ? [{ kind: 'partial-items', production: report.production }] : []));
    }
    if (index === 2) {
      const { listed } = data<DeliveredInventory>(input);
      assert.equal(listed.length, partial ? 0 : 1);
      for (const text of [claim, inability, statement]) assert.ok(!JSON.stringify(input.responses).includes(text));
      if (!partial) return tools({ kind: 'entry', entry: listed[0], content: true });
      const item = data<{ listed: ItemAddress[] }>(input, 1).listed[0]!;
      return tools({ kind: 'item', item }, { kind: 'item', item, excerptCharacters: 10 });
    }
    assert.ok(!JSON.stringify(input.responses).includes(statement));
    if (!partial && index === 3) {
      const entry = data<DeliveredAssociation>(input);
      assert.equal(entry.content[0]!.owner.reportedInability, inability);
      assert.ok(JSON.stringify(entry.content[0]!.item).includes(claim));
      return tools({ kind: 'member', entry: entry.address, item: entry.content[0]!.address, excerptCharacters: 10 });
    }
    if (partial) {
      const complete = data<DeliveredItem>(input);
      assert.equal(complete.owner.reportedInability, inability);
      assert.ok(JSON.stringify(complete.item).includes(claim));
    }
    const excerpt = partial ? data<DeliveredItem>(input, 1) : data<{ item: DeliveredItem }>(input).item;
    assert.equal(excerpt.coverage, 'excerpt');
    assert.equal(excerpt.owner.reportedInability, inability);
    return answer(input);
  });
  const first = result(await session.execute(survey));
  assert.equal(first.failed, false);
  assert.equal(agent.inputs[1]!.length, partial ? 2 : 1);
  assert.equal(first.attribution.work.find(event => event.outcome.execution)?.outcome.execution!.report!.statement, statement);
  assert.ok(first.usage.attempts[0]!.contributionDeliveries!.some(entry => entry.kind === 'item' && entry.coverage === 'excerpt'));
  reuse = true;
  const second = result(await session.execute({ ...survey, fresh: true }));
  assert.equal(second.failed, false);
  assert.equal(agent.inputs.length, 3);
  assert.deepEqual(reports(agent.inputs[2]![1]!), [{ ...reports(agent.inputs[0]![1]!)[0], disposition: 'reused' }]);
});

for (const empty of [false, true]) test('retained addresses belong to the reported run even beside an older answer, empty: ' + empty, async t => {
  const inability = 'The remaining paths could not be traced.';
  const items = Array.from({ length: 33 }, (_, i) => ({ key: 'p' + i, type: 'prose', body: { text: 'Retained path ' + i } }));
  let first = true;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) {
      if (first) { first = false; return answer(input); }
      return { kind: 'submit', contribution: { investigrams: empty ? [] : [{ key: 'notes', qualification: caveat, items }], report: { inability } } };
    }
    if (!index) return tools(ask(), ask(architecture, [project], true), ask());
    if (index === 1) {
      const [prior, run, repeat] = reports(input);
      assert.ok(prior && run && repeat && prior.disposition !== 'declined' && run.disposition === 'executed' && repeat.disposition === 'reused');
      assert.equal(run.result, prior.result);
      assert.notEqual(run.production, prior.production);
      assert.equal(run.outcome, 'accepted');
      assert.equal(run.fulfillment, 'no-answer-supplied');
      assert.deepEqual(repeat, { ...run, disposition: 'reused' });
      assert.equal(run.partialRetention, !empty);
      assert.doesNotMatch(JSON.stringify(input.responses), /Retained path|remaining paths/);
      return tools({ kind: 'partial-items', production: run.production }, { kind: 'partial-items', production: repeat.production },
        inventory(run.result));
    }
    if (index === 2) {
      const { listed, next } = data<{ listed: ItemAddress[]; next: number | null }>(input);
      assert.deepEqual(data(input, 1), data(input));
      assert.equal(listed.length, empty ? 0 : 32);
      assert.equal(next, empty ? null : 32);
      const current = data<DeliveredInventory>(input, 2).listed;
      assert.equal(current.length, 1);
      assert.ok(listed.every(address => address.investigram !== current[0]!.investigram));
      assert.doesNotMatch(JSON.stringify(input.responses), /Retained path|remaining paths/);
      if (empty) return answer(input);
      return tools({ kind: 'item', item: listed[0] });
    }
    if (index === 4) return answer(input);
    const received = data<DeliveredItem>(input);
    assert.equal(received.owner.reportedInability, inability);
    assert.match(JSON.stringify(received.item), /Retained path 0/);
    return tools({ kind: 'partial-items', production: received.owner.production, offset: 32 });
  });
  const done = result(await session.execute(survey));
  assert.equal(done.failed, false);
  assert.equal(agent.inputs.length, 3);
  if (!empty) {
    const page = data<{ listed: ItemAddress[]; next: null }>(agent.inputs[0]![4]!);
    assert.deepEqual(page.listed.map(address => address.item), ['p32']);
    assert.equal(page.next, null);
  }
});

test('a later caller can page an undesignated finding only after receiving the reused report', async t => {
  let production: string;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) return { kind: 'submit', contribution: { investigrams: [{
      key: 'paths', qualification: caveat, items: [
        { key: 'x'.repeat(61_000), type: 'prose', body: { text: 'Large address' } },
        { key: 'small', type: 'prose', body: { text: 'Independent finding' } },
      ],
    }], report: { inability: 'Only two paths were examined.' } } };
    if (!input.request.fresh) {
      if (!index) return tools(ask());
      const report = reports(input)[0]!;
      assert.ok(report.disposition === 'executed' && report.partialRetention);
      production = report.production;
      return answer(input);
    }
    if (!index) return tools(ask(), { kind: 'partial-items', production });
    if (index === 1) {
      assert.equal(reports(input)[0]!.disposition, 'reused');
      // The report is dispatched with this response, after the whole batch has run.
      assert.equal(input.responses[1]!.tool, 'unavailable');
      return tools({ kind: 'partial-items', production });
    }
    if (index === 2) {
      const page = data<{ listed: ItemAddress[]; next: number; omitted: string }>(input);
      assert.deepEqual(page.listed, []);
      assert.match(page.omitted, /exceeds/);
      assert.equal(page.next, 1);
      return tools({ kind: 'partial-items', production, offset: page.next });
    }
    const page = data<{ listed: ItemAddress[]; next: number | null }>(input);
    assert.deepEqual(page.listed.map(address => address.item), ['small']);
    assert.equal(page.next, null);
    return answer(input);
  });
  assert.equal(result(await session.execute(survey)).failed, false);
  const reused = result(await session.execute({ ...survey, fresh: true }));
  assert.equal(reused.failed, false);
  assert.equal(agent.inputs.length, 3);
  const listed = data<{ listed: ItemAddress[] }>(agent.inputs[2]![3]!).listed[0]!;
  const deliveries = reused.usage.attempts.at(-1)!.contributionDeliveries!;
  assert.ok(deliveries.some(receipt => receipt.kind === 'item' && receipt.purposes.includes('historical-review')));
  assert.ok(!deliveries.some(receipt => receipt.kind === 'item' && receipt.item.investigram === listed.investigram));
});

for (const empty of [false, true]) test('only the inventory reader depends on changed answers, initially empty: ' + empty, async t => {
  let read = false, change = false, initial = true;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) {
      if (empty && initial) return { kind: 'ended' };
      return answer(input);
    }
    if (!index) return tools(ask(architecture, [project], change));
    if (index === 1 && read) {
      const report = reports(input)[0]!;
      assert.ok(report.result);
      return tools(inventory(report.result));
    }
    return answer(input);
  });
  const publish = async () => result(await session.execute({ ...survey, fresh: true })).reporting.contribution!.answers[0]!.designation;
  await publish();
  initial = false;
  const without = await publish();
  read = true;
  const withInventory = await publish();
  assert.deepEqual(reports(agent.inputs[2]![1]!), reports(agent.inputs[3]![1]!));
  assert.equal(data<DeliveredInventory>(agent.inputs[3]![2]!).listed.length, empty ? 0 : 1);
  read = false;
  change = true;
  await publish();
  const causes = async (association: typeof without) => (await session.book.acquire({ association })).uses[0]!.status.producing;
  assert.deepEqual(await causes(without), []);
  assert.equal((await causes(withInventory)).length, 1);
});

test('caller catalogue changes while waiting affect the earlier publication, followed by an exact notice', async t => {
  let module: unknown;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === 'functionality') {
      module = entitySubject(input);
      return { kind: 'submit', contribution: proseContribution(input) };
    }
    if (input.request.operation === architecture) {
      const publication = answer(input);
      assert.equal(publication.kind, 'submit');
      const owner = (publication.contribution as { investigrams: object[] }).investigrams[0];
      return { kind: 'submit', contribution: { investigrams: [{ ...owner,
        attributes: [{ key: 'boundary', entity: module, type: 'concern', label: 'Boundary', meaning: 'Which component owns counting?' }] }] } };
    }
    if (!index) return tools({ kind: 'attribute-catalogue', informand: module });
    if (index === 1) return answer(input, body, 'before', true);
    if (index === 2) return tools({ kind: 'attribute-catalogue', informand: module },
      ask(architecture, [{ kind: 'entity', entity: module }]), { kind: 'attribute-catalogue', informand: module });
    return answer(input, body, 'after');
  });
  await session.execute(summary);
  const completed = result(await session.execute(survey));
  const resumed = agent.inputs[1]![3]!;
  assert.equal(reports(resumed)[0]?.disposition, 'executed');
  assert.ok(resumed.notices.some(notice => 'operation' in notice && notice.operation === 'establish'));
  const deliveries = completed.usage.attempts[1]!.contributionDeliveries!.filter(value => value.kind === 'attribute-catalogue');
  assert.equal(deliveries.length, 3);
  assert.ok(deliveries[1]!.position < deliveries[2]!.position);
  const publications = completed.projection.alternatives;
  assert.equal(publications.length, 2);
  for (const { designation } of publications) {
    const use = (await session.book.acquire({ association: designation })).uses[0]!;
    assert.equal(use.status.producing.some(cause => cause.operation === 'establish'), designation.declaration === 'before');
  }
});

test('host steps bound repeated sibling reuse and leave the admitted child available', async t => {
  const { session, agent } = await fixture(t, input => input.request.operation === architecture ? answer(input)
    : tools(...Array.from({ length: 30 }, () => ask())), catalog(), { steps: 20 });
  const first = result(await session.execute(survey));
  assert.equal(first.attribution.budget?.stopped, 'steps');
  assert.equal(first.attribution.budget!.spent.steps, 20);
  assert.equal(first.usage.calls, 2);
  assert.ok(first.attribution.work.filter(event => event.disposition === 'reused' && event.current.role === 'nested-evaluation').length > 1);
  const retry = result(await session.execute(survey));
  assert.equal(retry.attribution.budget!.spent.calls, 1);
  assert.equal(agent.closes, 3);
});

test('a new mandatory input can be refused without registration while another child still fits', async t => {
  const big = { ...applicationCatalog.operations[architecture]!, id: 'big', objective: 'x'.repeat(400_000) };
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture || index) return answer(input);
    return tools(ask('big'), ask());
  }, { ...catalog({ 'book-survey': ['big', architecture] }), operations: { ...applicationCatalog.operations, big } }, { characters: 300_000 });
  const completed = result(await session.execute(survey));
  assert.equal(completed.failed, false);
  assert.equal(agent.inputs.length, 2);
  const [declined, executed] = reports(agent.inputs[0]![1]!);
  assert.deepEqual(declined, { disposition: 'declined', reason: 'mandatory-input' });
  assert.equal(executed!.disposition, 'executed');
  assert.equal((await session.book.discover({ kind: 'questions', investigation: 'big' })).total, 0);
});

test('subject-dependent authority is resolved before nested reuse and before registration', async t => {
  const selected = { ...applicationCatalog.operations.clarification!, domain: 'subjects' as const };
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === 'book-survey') return input.request.fresh && !index ? tools(ask(architecture, [project], true)) : answer(input);
    if (input.request.operation === 'functionality') return { kind: 'submit', contribution: proseContribution(input) };
    if (input.request.operation === architecture && !index) return tools(ask('clarification', [allowed]), ask('clarification', [forbidden]));
    if (input.request.operation === architecture) return answer(input);
    return { kind: 'ended' };
  }, { ...catalog({ ...organizers, [architecture]: ['clarification'] }),
    operations: { ...applicationCatalog.operations, clarification: selected } });
  const allowed = { kind: 'designation', association: result(await session.execute(summary)).projection.alternatives[0]!.designation };
  const forbidden = { kind: 'designation' as const, association: result(await session.execute(survey)).projection.alternatives[0]!.designation };
  // An Architecture caller cannot initiate a Book execution, even after a direct compatible execution.
  const askFromSurvey = async () => {
    await session.execute({ ...survey, fresh: true });
    return reports(agent.inputs.findLast(inputs => inputs[0]!.request.operation === architecture)![1]!);
  };
  assert.deepEqual((await askFromSurvey()).map(report => report.disposition === 'declined' ? report.reason : report.disposition), ['executed', 'domain']);
  const direct = result(await session.execute({ kind: 'lens', lens: 'explain', designation: { kind: 'selection', subject: forbidden } }));
  assert.equal(direct.failed, true);
  const resolved = agent.inputs.map(inputs => inputs[0]!).filter(input => input.request.operation === 'clarification');
  assert.deepEqual(resolved.map(input => input.domain), ['architecture', 'book']);
  assert.deepEqual(resolved.map(input => input.instructions.includes('entityKind')), [true, false]);
  assert.deepEqual((await askFromSurvey()).map(report => report.disposition === 'declined' ? report.reason : report.disposition), ['reused', 'domain']);
});


test('shared time includes suspended work exactly once and resumed guards keep their own remainder', async t => {
  const { session, agent } = await fixture(t, async (input, index) => {
    if (input.request.operation === architecture) {
      await new Promise(resolve => setTimeout(resolve, 60));
      return answer(input);
    }
    return index ? answer(input) : tools(ask());
  });
  const done = result(await session.execute(survey));
  const [parent, child] = done.usage.attempts;
  const [before, after] = agent.inputs[0]!;
  assert.equal(after!.remaining.calls, before!.remaining.calls - 1);
  assert.equal(after!.remaining.shared!.calls, before!.remaining.shared!.calls - 2);
  assert.ok(before!.remaining.shared!.milliseconds - after!.remaining.shared!.milliseconds >= child!.elapsedMilliseconds);
  assert.ok(parent!.elapsedMilliseconds - parent!.spent!.milliseconds >= child!.elapsedMilliseconds);
  assert.ok(done.attribution.budget!.spent.milliseconds >= parent!.elapsedMilliseconds);
  assert.equal(done.attribution.budget!.spent.characters, parent!.spent!.characters + child!.spent!.characters);
  assert.equal(done.attribution.budget!.spent.toolCalls, parent!.spent!.toolCalls + child!.spent!.toolCalls);
  assert.equal(done.usage.missingCalls, 3);
});

test('shared deadline interrupts a pending child, settles the caller and keeps the Session valid', async t => {
  const { session, agent } = await fixture(t, (input, _index, signal) => {
    if (input.request.operation !== architecture) return tools(ask());
    return new Promise(resolve => signal.addEventListener('abort', () => resolve(answer(input)), { once: true }));
  }, catalog(), { milliseconds: 1500 });
  const stopped = result(await session.execute(survey));
  assert.equal(stopped.attribution.budget!.stopped, 'milliseconds');
  assert.deepEqual(stopped.usage.attempts.map(attempt => attempt.termination), ['shared-stop', 'shared-stop']);
  assert.equal(agent.closes, 2);
  await session.check();
});

test('an ordinary retry after the first fresh startup stop spends no tool on empty history', async t => {
  const { session, agent } = await fixture(t, input => answer(input), catalog(), { toolCalls: 4 });
  const stopped = result(await session.execute({ ...survey, fresh: true }));
  assert.equal(stopped.attribution.budget!.stopped, 'toolCalls');
  assert.equal(stopped.usage.calls, 0);
  const retried = result(await session.execute(survey));
  assert.equal(retried.failed, false);
  assert.equal(retried.attribution.budget!.spent.toolCalls, 4);
  assert.equal(agent.inputs.at(-1)![0]!.request.fresh, false);
  const reused = result(await session.execute(survey));
  assert.equal(reused.reporting.reused, true);
  assert.equal(reused.attribution.budget!.spent.calls, 0);
});

test('ordinary retries of a fresh organizer and child use the current mode after a shared stop', async t => {
  let retry = false;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) return retry ? answer(input) : tools(inventory(input.request.result));
    return index ? answer(input) : tools(ask(architecture, [project], !retry));
  }, catalog(), { calls: 3 });
  const stopped = result(await session.execute({ ...survey, fresh: true }));
  assert.deepEqual(stopped.usage.attempts.map(attempt => attempt.termination), ['shared-stop', 'shared-stop']);
  retry = true;
  const retried = result(await session.execute(survey));
  assert.equal(retried.failed, false);
  assert.deepEqual(agent.inputs.map(dialog => dialog[0]!.request.fresh), [true, true, false, false]);
  for (const index of [0, 1]) assert.equal(agent.inputs[index]![0]!.request.invocation, agent.inputs[index + 2]![0]!.request.invocation);
});

test('an ordinary child retry after a fresh communication failure uses ordinary mode in the same batch', async t => {
  let first = true;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation !== architecture) return index ? answer(input) : tools(ask(architecture, [project], true), ask(), ask());
    if (!first) return answer(input);
    first = false;
    return { kind: 'communication-failure', code: 'test', diagnostic: 'Transient failure' };
  });
  assert.equal(result(await session.execute(survey)).failed, false);
  assert.deepEqual(agent.inputs.slice(1).map(dialog => dialog[0]!.request.fresh), [true, false]);
  assert.deepEqual(reports(agent.inputs[0]![1]!).map(report => report.disposition), ['executed', 'executed', 'reused']);
});

test('service failure is optional and transient, completed sibling failure is reusable, fresh is local', async t => {
  let child = 0;
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) {
      child++;
      if (child === 1) return { kind: 'communication-failure', diagnostic: 'Producer claim', code: 'test' };
      if (child === 2) return { kind: 'ended' };
      return answer(input);
    }
    if (index) return answer(input);
    return input.request.fresh ? tools(ask()) : tools(ask(), ask(), ask(), ask(architecture, [project], true));
  });
  const first = result(await session.execute(survey));
  assert.equal(first.failed, false);
  const nested = reports(agent.inputs[0]![1]!);
  assert.deepEqual(nested.map(report => report.disposition === 'declined' ? report.reason : [report.disposition, report.outcome]), [
    ['executed', 'communication-failure'], ['executed', 'investigation-failure'], ['reused', 'investigation-failure'], ['executed', 'accepted'],
  ]);
  assert.ok(!JSON.stringify(nested).includes('Producer claim'));
  const second = result(await session.execute({ ...survey, fresh: true }));
  assert.equal(second.failed, false);
  assert.equal(second.attribution.budget!.spent.calls, 2);
  assert.deepEqual(reports(agent.inputs.at(-1)![1]!), [{ ...nested[3], disposition: 'reused' }]);
  assert.equal(child, 3);
});

test('direct and nested Architectural Survey share compatible history across distinct limits', async () => {
  const { contributionEvaluation } = await import('../src/lib/contributions/evaluation.js');
  const { sessionLedger } = await import('../src/lib/contributions/modules.js');
  const { resultContract } = await import('../src/lib/contributions/operations.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const { InvestigationUsage } = await import('../src/lib/investigation/usage.js');
  const { session } = await import('./contribution-helpers.js');
  for (const prior of [true, false]) {
    const { operations } = captureApplicationCatalog(catalog());
    const store = new MemoryProgramRecordStore(), ledger = sessionLedger(store, session, operations);
    let retrying = false;
    const agent = new ScriptedContributionAgent([
      input => input.request.operation === architecture ? retrying ? answer(input) : tools()
        : tools(...(prior ? [ask()] : []), ask(architecture, [project], true)),
      () => tools(),
    ]);
    const evaluation = contributionEvaluation(store, ledger, { lookup: () => undefined, query: () =>
      ({ status: 'available', records: [], selected: [], limitations: [] }) }, new InvestigationUsage(),
    { agent, operations, bounds: { ...investigationBounds, calls: 2 }, sharedCeiling: { ...sharedCeiling, calls: 2 } },
    async () => {}, new AbortController().signal);
    const run = (name: string) => {
      const operation = operations[name]!, id = operation.resultContracts![0]!;
      return evaluation.evaluate({ operation: name, subjects: [{ role: null, subject: project }], context: [], parameters: {}, resultContract: id },
        operation, resultContract(id)!, { subject: session });
    };
    const earlier = prior ? await run(architecture) : null;
    if (earlier) assert.equal(earlier.execution!.outcome.kind, 'limit-stop');
    const stopped = await run('book-survey');
    assert.equal(stopped.execution!.outcome.kind, 'shared-stop');
    const attempts = ledger.productions().filter(p => p.invocation && ledger.invocation(p.invocation).request.operation === architecture);
    assert.equal(attempts.length, prior ? 2 : 1);
    const last = attempts.at(-1)!.outcome;
    assert.ok(last.kind === 'no-contribution' && last.failure.kind === 'shared-stop');
    retrying = true;
    const retry = await run(architecture);
    assert.equal(retry.reused, prior);
    if (prior) assert.equal(retry.attempt!.id, earlier!.execution!.production.id);
    else assert.equal(retry.execution!.outcome.kind, 'accepted');
  }
});


test('child revision, alternatives, failed fresh work and last withdrawal keep reporting separate from standing', async t => {
  let phase = 0;
  const counts: number[] = [];
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) {
      if (phase === 3) return { kind: 'ended' };
      if (phase === 2 || phase === 4) {
        const previous = input.responses.find(response => response.tool === 'contribution' && response.kind === 'designations');
        assert.ok(previous?.tool === 'contribution');
        const displaces = (previous.value as DeliveredAssociation[]).map(entry => entry.address);
        const grounds = { text: 'Rechecked against the captured basis.' };
        if (phase === 4) return { kind: 'submit', contribution: { investigrams: [{ key: 'revision', qualification: caveat,
          declarations: [{ key: 'remove', operation: 'withdraw', displaces, grounds }] }] } };
        return { kind: 'submit', contribution: { investigrams: [{ key: 'revision', qualification: caveat,
          items: [{ key: 'updated', type: architecture, body }], declarations: [{ key: 'answer', operation: 'supersede',
            target: { kind: 'result', result: input.request.result }, displaces, grounds,
            members: [{ kind: 'item', item: { investigram: { local: 'revision' }, item: 'updated' } }] }] }] } };
      }
      return answer(input);
    }
    if (!index) return tools(ask(architecture, [project], phase < 5));
    if (index === 1) return tools(inventory(reports(input)[0]!.result!));
    counts.push(data<DeliveredInventory>(input).listed.length);
    return answer(input);
  });
  for (; phase < 6; phase++) assert.equal(result(await session.execute({ ...survey, fresh: true })).failed, false);
  assert.deepEqual(counts, [1, 2, 1, 1, 0, 0]);
  const parents = agent.inputs.filter(inputs => inputs[0]!.request.operation === 'book-survey');
  const last = reports(parents[4]![1]!)[0]!;
  assert.ok(last.disposition === 'executed' && last.fulfillment === 'no-answer-supplied');
  assert.deepEqual(reports(parents[5]![1]!), [{ ...last, disposition: 'reused' }]);
});

for (const acquired of [false, true]) test(`first registration affects only independent readers of the question scope (acquired=${acquired})`, async t => {
  let entity: unknown;
  const discovery = { kind: 'discovery', scope: { kind: 'questions', investigation: architecture } };
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === 'functionality') {
      entity = { kind: 'entity', entity: entitySubject(input) };
      return { kind: 'submit', contribution: proseContribution(input) };
    }
    if (input.request.operation === architecture) return !acquired || index ? answer(input) : tools(discovery);
    if (!index) return tools(ask());
    if (index === 1) return tools(ask(architecture, [entity]), ask(architecture, [entity]), inventory(reports(input)[0]!.result!));
    if (index === 2) return tools({ kind: 'entry', entry: data<DeliveredInventory>(input, 2).listed[0], content: true });
    return answer(input);
  });
  await session.execute(summary);
  const completed = result(await session.execute(survey));
  const selected = data<DeliveredAssociation>(agent.inputs[1]![3]!);
  assert.equal(selected.status.producing.length, acquired ? 1 : 0);
  if (acquired) {
    const registration = selected.status.producing[0]!;
    assert.equal(registration.operation, 'register');
    assert.equal(registration.event.production, completed.reporting.attempt);
  }
  assert.equal(completed.reporting.organizing!.registrations.length, 2);
  assert.equal(agent.inputs.length, 4);
});

test('an exhausted allowance stops before nested registration, including on an oversized reply', async t => {
  for (const dimension of ['calls', 'characters', 'toolCalls', 'steps']) {
    const { session, agent } = await fixture(t, input => dimension === 'characters'
      ? tools({ kind: 'evaluate', request: { operation: architecture, subjects: [project], lead: 'x'.repeat(300_000) } })
      : input.request.operation === 'book-survey' ? tools(ask()) : answer(input),
    catalog(), { [dimension]: dimension === 'characters' ? 200_000 : 1 });
    const stopped = await session.execute(survey);
    assert.equal(stopped.attribution.budget!.stopped, dimension);
    assert.equal(stopped.attribution.status, 'failed');
    assert.equal((await session.book.discover({ kind: 'questions', investigation: architecture })).total, 0);
    assert.equal(stopped.usage.calls, dimension === 'calls' || dimension === 'characters' ? 1 : 0);
    assert.equal(agent.closes, agent.inputs.length);
    if (dimension === 'calls') {
      const events = stopped.attribution.work.filter(entry => entry.current.role === 'nested-evaluation');
      assert.deepEqual(events.map(entry => entry.disposition), ['started', 'unavailable']);
      assert.deepEqual(events[1]!.outcome.nestedStop, { reason: 'shared-stop', registered: false });
      assert.equal(events[1]!.outcome.spending!.stopped, dimension);
      assert.equal(stopped.usage.attempts.length, 1);
    }
    if (dimension === 'characters') assert.ok(stopped.attribution.budget!.spent.characters > 300_000);
  }
});

test('final validation retains the completed result and reports elapsed overrun, including on reuse', async t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const { session } = await fixture(t, input => answer(input), catalog(), { milliseconds: 1000 }, investigationBounds, entry => {
    if (entry.boundary === 'interpretation' && entry.current.role === 'requested-answer' && entry.current.attempt) now += 2000;
  });
  for (const reused of [false, true]) {
    const completed = result(await session.execute(survey));
    assert.equal(completed.reporting.reused, reused);
    assert.equal(completed.reporting.contribution!.outcome.kind, 'accepted');
    assert.equal(completed.attribution.status, 'completed');
    assert.equal(completed.attribution.budget!.spent.milliseconds, 2000);
    assert.equal(completed.attribution.budget!.stopped, null);
  }
});

test('a shared stop between child registration and execution records the registration without an attempt', async t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const { session } = await fixture(t, () => tools(ask()), catalog(), { milliseconds: 1000 }, investigationBounds, entry => {
    if (entry.current.role === 'nested-evaluation' && entry.disposition === 'established') now += 2000;
  });
  const stopped = result(await session.execute(survey));
  const events = stopped.attribution.work.filter(entry => entry.current.role === 'nested-evaluation');
  assert.deepEqual(events.map(entry => entry.disposition), ['started', 'established', 'unavailable']);
  const [inquiry, invocation] = events[1]!.outcome.records;
  assert.deepEqual(events[2]!.outcome.nestedStop, { reason: 'shared-stop', registered: true, result: inquiry, invocation });
  assert.equal(events[2]!.outcome.spending!.stopped, 'milliseconds');
  assert.equal(stopped.usage.attempts.length, 1);
  assert.equal(stopped.reporting.organizing!.registrations.length, 1);
});

test('startup spends shared tools without tightening the local Architectural Survey guard', async t => {
  const { session, agent } = await fixture(t, (input, index) => {
    if (input.request.operation === architecture) return index ? answer(input) : tools(inventory(input.request.result));
    return index ? { kind: 'submit', contribution: proseContribution(input) }
      : tools(ask(architecture, [{ kind: 'entity', entity: entitySubject(input) }], true));
  }, catalog({ functionality: [architecture] }), {}, { ...investigationBounds, toolCalls: 1 });
  const completed = result(await session.execute(summary));
  const [caller, child] = completed.usage.attempts;
  assert.equal(child!.termination, 'accepted');
  assert.deepEqual(agent.inputs[1]!.map(input => input.remaining.toolCalls), [1, 0]);
  assert.ok(child!.spent!.toolCalls > 1);
  assert.equal(completed.attribution.budget!.spent.toolCalls, caller!.spent!.toolCalls + child!.spent!.toolCalls);
});

test('a reply received past the deadline counts in full without publication', async t => {
  let now = 0, size = 0;
  t.mock.method(performance, 'now', () => now);
  const { session } = await fixture(t, input => {
    const reply = answer(input);
    size = JSON.stringify(input).length + JSON.stringify(reply).length;
    now += 2000;
    return reply;
  }, catalog(), { milliseconds: 1000 });
  const stopped = result(await session.execute(survey));
  assert.equal(stopped.attribution.budget!.stopped, 'milliseconds');
  assert.equal(stopped.attribution.budget!.spent.characters, size);
  assert.equal(stopped.usage.attempts[0]!.spent!.characters, size);
  assert.equal(stopped.reporting.contribution!.outcome.kind, 'shared-stop');
  assert.deepEqual(stopped.projection.alternatives, []);
});

test('shared stops take precedence at simultaneous tool and exchange limits', async t => {
  for (const boundary of ['tool', 'input', 'reply']) {
    const limits = boundary === 'tool' ? { toolCalls: 1 } : { characters: boundary === 'input' ? 1 : 200_000 };
    const { session } = await fixture(t, () => tools({ padding: 'x'.repeat(300_000) }), catalog(), limits, { ...investigationBounds, ...limits });
    const stopped = result(await session.execute(survey));
    assert.equal(stopped.reporting.contribution!.outcome.kind, 'shared-stop');
    assert.equal(stopped.attribution.budget!.stopped, boundary === 'tool' ? 'toolCalls' : 'characters');
    assert.equal(stopped.attribution.budget!.spent.calls, boundary === 'reply' ? 1 : 0);
    const size = stopped.attribution.budget!.spent.characters;
    if (boundary === 'reply') assert.ok(size > 300_000);
    else assert.equal(size, 0);
  }
});
