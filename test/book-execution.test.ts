import assert from 'node:assert/strict';
import test from 'node:test';
import { ContentCatalog, identificationContract, proseContract } from '../src/lib/contributions/catalog.js';
import { bookContentContracts } from '../src/lib/contributions/book-content.js';
import { bookAccountContent, bookAccountOperations, bookAccountResults } from '../src/lib/contributions/book-accounts.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import { operationContracts } from '../src/lib/contributions/operations.js';
import type { ContributionOperationCatalog } from '../src/lib/contributions/operations.js';
import { conductDialog } from '../src/lib/contributions/dialog.js';
import type { DialogAgent, DialogInput, DialogReply } from '../src/lib/contributions/dialog.js';
import { contributionEvaluation } from '../src/lib/contributions/evaluation.js';
import { assessFulfillment } from '../src/lib/contributions/outcomes.js';
import { answerSupport } from '../src/lib/contributions/answer-support.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { InvestigationUsage } from '../src/lib/investigation/usage.js';
import { CommandInterrupted, SessionInvalidated } from '../src/lib/execution-errors.js';
import { UnauthorizedContribution } from '../src/lib/contributions/model.js';
import type { BookObjectId, InvocationRequest, QueryResultId, SubjectRef, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import { agentic, caveat, evidenceRecord, session, submit } from './contribution-helpers.js';

const operations: ContributionOperationCatalog = { ...bookAccountOperations,
  organizer: { id: 'organizer', subject: 'project', audience: 'agent-facing', domain: 'book', authority: 'book-organizer',
    registrations: Object.keys(bookAccountOperations), outputs: ['organizing-focus', 'node-characterization'], resultContracts: [null, 'test/answer'], method: 'test/organizer@1', objective: 'Exercise actual organizing contributions.' },
  destination: { id: 'destination', subject: 'project', audience: 'human-facing', domain: 'architecture', method: 'test/destination@1', objective: 'Explain a prospective question.',
    parameters: { perspective: { meaning: 'The explanatory perspective', choices: ['responsibilities', 'interactions'] } }, resultContracts: [null] },
};
const project: SubjectRef = { kind: 'scope', scope: 'configured-project' };
const question = (operation: string, subjects: readonly SubjectRef[] = [project], parameters = {}): InvocationRequest => ({ operation,
  subjects: subjects.map(subject => ({ role: null, subject })), parameters, context: [], resultContract: operations[operation]!.resultContracts![0]! });
const architecture = { summary: 'A controlled architectural account.', responsibilities: ['A worker owns admission.'], interactions: ['The caller supplies work.'], structuralContext: ['The worker is part of the project.'], uncertainties: ['Controlled fixture; no runtime observation.'] };
const rationale = { title: 'Two perspectives', brief: 'Distinguish responsibilities from interactions.', summary: 'A present assessment of the retained organization.', decisions: ['Separate responsibilities from interactions.'], grounds: ['The two questions have distinct purposes.'], alternatives: ['A single combined page would hide the distinction.'], uncertainties: ['No historical motive is inferred.'] };
const local = (owner: string, item = 'account') => ({ kind: 'item' as const, item: { investigram: { local: owner }, item } });
const account = (key: string, type: string, result: string | { local: string }, explicit = false): SubmittedInvestigram => ({ key, qualification: caveat,
  items: [{ key: 'account', type, body: type === 'architectural-survey' ? architecture : type === 'organizing-focus' ? rationale : { summary: 'Situate this node.', grounds: ['Its question concerns interactions.'], uncertainties: ['Controlled fixture.'] }, ...(explicit ? { acceptanceContract: type, qualification: caveat } : {}) }],
  declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: result as never }, members: [local(key)], ...(explicit ? { acceptanceContract: type, qualification: caveat } : {}) }] });
type Step = (input: DialogInput) => DialogReply | Promise<DialogReply>;
function participant(steps: readonly Step[]) {
  const inputs: DialogInput[] = [];
  const agent: DialogAgent = { identity: { provider: 'postcode-test', model: 'scripted', configuration: {}, origin: 'scripted' },
    open() { let index = 0; return { close() {}, async exchange(input) { inputs.push(input); const step = steps[index++]; assert.ok(step, 'Unexpected exchange'); return step(input); } }; } };
  return { agent, inputs };
}
function setup() {
  const ledger = new ContributionLedger({ session, resultContract: id => id === 'test/answer' ? { id, requirements: [{ kind: 'designated-answer', description: 'An explicit answer.' }] } : bookAccountResults.find(contract => contract.id === id), investigations: operationContracts(operations), catalog: new ContentCatalog([proseContract, identificationContract, ...bookContentContracts, ...bookAccountContent]) });
  const store = new MemoryProgramRecordStore(), evidence = { lookup: () => undefined, query: () => { throw new Error('No source acquisition expected in this fixture'); } };
  const run = (operation: string, subjects: readonly SubjectRef[], steps: readonly Step[], extra: Partial<Parameters<typeof conductDialog>[0]> = {}) => {
    const request = question(operation, subjects);
    const invocation = ledger.invoke({ ...request, resultContract: extra.operation?.contract?.id ?? request.resultContract }, { fresh: true }).invocation;
    const { agent, inputs } = participant(steps);
    return conductDialog({ ledger, store, evidence, operation: { ...operations[operation]!, contract: bookAccountResults.find(contract => contract.id === invocation.request.resultContract) ?? null },
      operations, invocation: invocation.id, agent, check: async () => {}, ...extra }).then(execution => ({ execution, inputs }));
  };
  return { ledger, store, evidence, run };
}

test('organizer registers unanswered architecture and supplies only the focused Book answer before independent execution', async () => {
  const { ledger, run } = setup();
  let architectureResult!: QueryResultId, tag: BookObjectId;
  const { execution } = await run('organizer', [project], [
    () => ({ kind: 'tools', requests: [
      { kind: 'register-inquiry', request: { operation: 'destination', subjects: [project], parameters: { perspective: 'invented' } } },
      { kind: 'register-inquiry', request: { operation: 'destination', subjects: [project], parameters: { perspective: 'responsibilities' } } },
      { kind: 'register-inquiry', request: { operation: 'architectural-survey', subjects: [project, project] } },
    ] }),
    input => {
      assert.equal(input.responses[0]!.tool, 'unavailable');
      const value = (input.responses[2] as { value: { result: { id: QueryResultId } } }).value; architectureResult = value.result.id;
      return { kind: 'submit', intermediate: true, contribution: { investigrams: [{ key: 'vocabulary', qualification: caveat,
        bookObjects: [{ key: 'tag', kind: 'book-tag' }], items: [{ key: 'name', type: 'book-description', body: { name: 'Coordination', description: 'Shared control across calls.' } }],
        declarations: [{ key: 'name', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [local('vocabulary', 'name')] }] }] } };
    },
    input => {
      assert.equal(input.responses[0]!.tool, 'accepted-submission');
      if (input.responses[0]!.tool !== 'accepted-submission') throw new Error('Expected receipt');
      tag = input.responses[0]!.acceptance.productions[0]!.bookObjects.tag!;
      return { kind: 'submit', intermediate: true, contribution: { inquiries: [{ key: 'focus', request: { operation: 'organizing-focus', subjects: [] } }],
        investigrams: [account('rationale', 'organizing-focus', { local: 'focus' }, true)] } };
    },
    () => ({ kind: 'submit', contribution: { investigrams: [], report: { statement: 'Controlled organizing work complete.' } } }),
  ]);
  assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.production.submissions!.length, 3);
  assert.equal(execution.production.investigrams.length, 2);
  assert.equal(ledger.productions().length, 1, 'only the organizer ran');
  const rationaleResult = ledger.questions('organizing-focus')[0]!.result;
  assert.equal(ledger.questions('architectural-survey')[0]!.result, architectureResult);
  assert.deepEqual(ledger.designations(architectureResult), []);
  const independent = await run('architectural-survey', [project], [input => {
    assert.equal(input.request.result, architectureResult);
    return { kind: 'submit', contribution: { investigrams: [account('architecture', 'architectural-survey', input.request.result)] } };
  }]);
  assert.equal(independent.execution.outcome.kind, 'accepted');
  for (const contract of bookAccountResults.slice(0, 2)) {
    const result = contract.id.includes('architectural') ? architectureResult : rationaleResult;
    assert.equal(assessFulfillment(ledger, contract, result).status, 'fulfilled');
  }
  assert.equal(ledger.bookObjects().filter(object => object.kind === 'page-node').length, 1);
  assert.ok(ledger.registrations().filter(event => event.production !== null).every(event => event.production === execution.production.id));
  assert.equal(ledger.investigationsOf({ kind: 'book-object', object: tag! }).length, 0);
});

test('independent account evaluation uses real dialog, contract assessment and normal reuse without a survey gate', async () => {
  const { ledger, store, evidence } = setup();
  const page = ledger.registerPage(question('destination', [project], { perspective: 'interactions' }));
  for (const operation of Object.values(bookAccountOperations)) {
    const subjects: SubjectRef[] = operation.domain === 'architecture' ? [project] : operation.identity === 'explicit' ? [] : [{ kind: 'book-object', object: page.id }];
    const { agent, inputs } = participant([
      () => ({ kind: 'tools', requests: [{ kind: 'book-object', object: page.id }] }),
      input => ({ kind: 'submit', contribution: { investigrams: [account('answer', operation.id, input.request.result)] } }),
    ]);
    const evaluation = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), { agent, operations }, async () => {}, new AbortController().signal);
    const request = question(operation.id, subjects);
    const selected = operation.identity === 'explicit' ? { result: supplyFocus(ledger, 'first').inquiries!.first! } : {};
    const contract = bookAccountResults.find(contract => operation.resultContracts!.includes(contract.id))!;
    const result = await evaluation.evaluate(request, operation, contract, { subject: session, ...selected });
    assert.equal(result.attemptResult!.fulfillment!.status, 'fulfilled');
    assert.equal(inputs[1]!.responses[0]!.tool, operation.domain === 'architecture' ? 'unavailable' : 'contribution');
    const reused = await evaluation.evaluate(question(operation.id, subjects), operation, contract, { subject: session, ...selected });
    assert.equal(reused.reused, true); assert.equal(inputs.length, 2);
    assert.equal(reused.result, result.result);
  }
});

test('an incomplete architectural designation is a shortfall only for an authorized producer', () => {
  const { ledger } = setup();
  const target = ledger.invoke(question('architectural-survey'));
  const organizer = ledger.invoke(question('organizer'));
  for (const invocation of [target.invocation, organizer.invocation]) {
    const value = account('partial', 'architectural-survey', target.result.id, invocation === organizer.invocation);
    assert.throws(() => submit(ledger, agentic(), [{ ...value, items: [{ ...value.items![0]!, body: { summary: 'A useful partial observation.' } }] }], { invocation: invocation.id }), invocation === organizer.invocation ? UnauthorizedContribution : /Missing account aspects/);
    assert.equal(assessFulfillment(ledger, bookAccountResults[0]!, target.result.id).status, 'no-designated-answer');
  }
});

test('continuing submissions retain one actual evolving input history and reject reused keys atomically', () => {
  const { ledger } = setup();
  const invocation = ledger.invoke(question('organizer')).invocation;
  const source = submit(ledger, agentic(), [{ key: 'source', qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: 'A retained organizing assertion.' } }],
    declarations: [{ key: 'use', operation: 'add', target: { kind: 'result', result: invocation.result }, members: [local('source', 'p')] }] }], { invocation: invocation.id });
  const handle = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const contribution = { investigrams: [{ key: 'first', qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: 'First accepted side effect.' } }] }] };
  ledger.accept([{ production: handle, contribution }], { intermediate: true });
  const captured = ledger.production(handle.id), frozen = JSON.stringify(captured);
  assert.deepEqual(ledger.status.production(handle.id), []);
  handle.association(source.use('source', 'use'), { content: true });
  const checkpoint = handle.checkpoint();
  const removed = submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', displaces: [source.use('source', 'use')], grounds: { text: 'Controlled later change.' } }] }], { invocation: invocation.id });
  assert.equal(ledger.status.production(handle.id).length, 1);
  handle.notify(removed.use('withdraw', 'remove'));
  assert.equal(ledger.status.production(handle.id).length, 0, 'current exposure invalidates memoized status');
  handle.discard(checkpoint);
  assert.equal(ledger.status.production(handle.id).length, 1, 'discard also invalidates status');
  const before = JSON.stringify([ledger.position, ledger.investigrams()]);
  assert.throws(() => ledger.accept([{ production: handle, contribution }], { intermediate: true }), /cannot be reused/);
  assert.equal(JSON.stringify([ledger.position, ledger.investigrams()]), before);
  const ended = ledger.abandon(handle, 'controlled-failure');
  assert.equal(ended.outcome.kind, 'incomplete'); assert.equal(ended.investigrams.length, 1);
  const first = ended.investigrams[0]!;
  const inputs = ledger.publicationInputs(first);
  assert.deepEqual([inputs.deliveries, inputs.evidence], [captured.deliveries, captured.evidence]);
  assert.deepEqual(ledger.status.investigram(first).producing, [], 'later acquisition is outside the first publication');
  assert.equal(ledger.status.production(handle.id).length, 1);
  assert.equal(JSON.stringify(captured), frozen, 'earlier captured production remains exact');
  assert.throws(() => ledger.accept([{ production: handle, contribution }]), /not open/);
});

for (const end of ['failure', 'interruption', 'limit'] as const) test(`accepted interim work survives ${end}; a replacement dialog recovers it`, async () => {
  const { ledger, run } = setup(), controller = new AbortController();
  const work = run('organizer', [project], [
    () => ({ kind: 'submit', intermediate: true, contribution: { investigrams: [{ key: 'retained', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'Accepted before termination.' } }] }] } }),
    () => { if (end === 'interruption') { controller.abort(new CommandInterrupted()); return new Promise(() => {}); } return { kind: 'ended' }; },
  ], { signal: controller.signal, ...(end === 'limit' ? { bounds: { milliseconds: 5000, calls: 1, toolCalls: 20, characters: 200000 } } : {}) });
  if (end === 'interruption') await assert.rejects(work, CommandInterrupted);
  else assert.equal((await work).execution.outcome.kind, end === 'limit' ? 'limit-stop' : 'investigation-failure');
  const retained = ledger.investigrams()[0]!;
  assert.equal(ledger.production(retained.production).outcome.kind, end === 'interruption' ? 'terminated' : 'incomplete');
  const recovered = await run('organizer', [project], [
    () => ({ kind: 'tools', requests: [{ kind: 'item', item: { investigram: retained.id, item: 'text' } }] }),
    input => { assert.equal(input.responses[0]!.tool, 'contribution'); return { kind: 'submit', contribution: { investigrams: [], report: { statement: 'Recovered accepted state.' } } }; },
  ]);
  assert.notEqual(recovered.execution.production.id, retained.production);
  assert.equal(ledger.investigrams().length, 1);
});

test('account investigators cannot register destinations or retain interim contributions', async () => {
  const { ledger, run } = setup();
  const { execution, inputs } = await run('architectural-survey', [project], [
    () => ({ kind: 'tools', requests: [{ kind: 'register-inquiry', request: { operation: 'destination', subjects: [project], parameters: { perspective: 'interactions' } } }] }),
    input => ({ kind: 'submit', intermediate: true, contribution: { investigrams: [account('refused', 'architectural-survey', input.request.result)] } }),
    input => ({ kind: 'submit', contribution: { investigrams: [account('answer', 'architectural-survey', input.request.result)] } }),
  ]);
  assert.equal(inputs[1]!.responses[0]!.tool, 'unavailable');
  assert.equal(inputs[2]!.responses[0]!.tool, 'invalid-submission');
  assert.equal(ledger.investigrams().length, 1); assert.equal(ledger.bookObjects().length, 0);
  assert.equal(execution.outcome.kind, 'accepted');
});

function supplyFocus(ledger: ContributionLedger, key: string) {
  const production = ledger.begin({ producer: agentic(), invocation: ledger.invoke(question('organizer')).invocation.id });
  return ledger.accept([{ production, contribution: { inquiries: [{ key, request: { operation: 'organizing-focus', subjects: [] } }],
    investigrams: [account(key, 'organizing-focus', { local: key }, true)] } }]).productions[0]!;
}

test('a revised focus keeps its inquiry and historical brief while another identically titled focus remains independent', () => {
  const { ledger } = setup(), first = supplyFocus(ledger, 'first'), other = supplyFocus(ledger, 'other');
  const result = first.inquiries!.first!, prior = { investigram: first.investigrams.first!, declaration: 'answer' };
  const invocation = ledger.invoke(question('organizing-focus', []), { result, fresh: true }).invocation;
  const revised = account('revision', 'organizing-focus', result);
  submit(ledger, agentic(), [{ ...revised, items: [{ ...revised.items![0]!, body: { ...rationale, brief: 'Distinguish caller and worker responsibilities in their interactions.' } }],
    declarations: [{ key: 'answer', target: { kind: 'result', result }, members: [local('revision')], operation: 'supersede', displaces: [prior], grounds: { text: 'Refine the distinction within the same concern.' } }] }], { invocation: invocation.id });
  assert.equal(ledger.designations(result, 'all').length, 2);
  assert.equal(ledger.standing(prior).state, 'displaced');
  assert.equal(ledger.designations(other.inquiries!.other!, 'current').length, 1);
});

test('interim answer reports survive final report-only completion without claiming independent production', async () => {
  const { ledger, run } = setup();
  const inquiry = ledger.invoke({ ...question('organizer'), resultContract: 'test/answer' });
  const prior = submit(ledger, agentic(), [{ key: 'prior', qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: 'Existing qualified answer.' } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: inquiry.result.id }, members: [local('prior', 'p')] }] }], { invocation: inquiry.invocation.id });
  const { execution } = await run('organizer', [project], [
    () => ({ kind: 'submit', intermediate: true, contribution: { investigrams: [], report: { answer: [prior.use('prior', 'answer')] } } }),
    () => ({ kind: 'submit', contribution: { investigrams: [], report: { statement: 'Earlier answer remains the explicitly returned answer.' } } }),
  ], { operation: { ...operations.organizer!, contract: { id: 'test/answer', requirements: [{ kind: 'designated-answer', description: 'An explicit answer.' }] } } });
  assert.equal(execution.outcome.kind, 'accepted');
  if (execution.outcome.kind === 'accepted') assert.equal(execution.outcome.fulfillment!.status, 'fulfilled');
  assert.equal(execution.production.investigrams.length, 0);
  assert.deepEqual(execution.production.submissions![0]!.report!.answer, [prior.use('prior', 'answer')]);
});

test('rebuilding a failed attempt preserves an explicit answer from its accepted interim report', async () => {
  const { ledger, store, evidence } = setup(), request = question('organizer');
  const { invocation } = ledger.invoke(request);
  const prior = submit(ledger, agentic(), [{ key: 'prior', qualification: caveat,
    items: [{ key: 'p', type: 'prose', body: { text: 'Existing answer.' } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: invocation.result },
      members: [local('prior', 'p')] }] }], { invocation: invocation.id });
  const designation = prior.use('prior', 'answer');
  const { agent, inputs } = participant([
    () => ({ kind: 'submit', intermediate: true, contribution: { investigrams: [], report: { answer: [designation] } } }),
    () => ({ kind: 'ended' }),
  ]);
  const evaluate = () => contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), { agent, operations },
    async () => {}, new AbortController().signal).evaluate(request, operations.organizer!, null, { subject: session });
  const first = await evaluate(), rebuilt = await evaluate();
  assert.equal(first.reused, false);
  assert.equal(rebuilt.reused, true);
  assert.equal(inputs.length, 2);
  for (const value of [first, rebuilt]) {
    assert.equal(value.attemptResult!.outcome.kind, 'investigation-failure');
    assert.equal(value.attemptResult!.fulfillment, null);
    assert.deepEqual(value.attemptResult!.answers.map(answer => answer.designation), [designation]);
  }
});

test('a late reply cannot add work after interruption of a continuing organizer', async () => {
  const { ledger, run } = setup(), controller = new AbortController();
  let late!: (reply: DialogReply) => void;
  await assert.rejects(run('organizer', [project], [
    () => ({ kind: 'submit', intermediate: true, contribution: { investigrams: [{ key: 'retained', qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: 'Accepted first.' } }] }] } }),
    () => new Promise(resolve => { late = resolve; controller.abort(new CommandInterrupted()); }),
  ], { signal: controller.signal }), CommandInterrupted);
  const before = JSON.stringify([ledger.position, ledger.investigrams(), ledger.productions()]);
  late({ kind: 'submit', contribution: { investigrams: [{ key: 'late', qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: 'Must not be retained.' } }] }] } });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(JSON.stringify([ledger.position, ledger.investigrams(), ledger.productions()]), before);
});

for (const termination of ['interrupted', 'invalidated', 'defect'] as const) for (const retained of ['submission', 'registration'] as const)
test(`${termination} after ${retained} preserves truthful termination and ordinary evaluation retries`, async () => {
  const { ledger, store, evidence } = setup(), controller = new AbortController();
  const error = termination === 'interrupted' ? new CommandInterrupted() : termination === 'invalidated' ? new SessionInvalidated() : new Error('Controlled host defect');
  let opens = 0, invalid = false;
  const reports: string[] = [];
  const agent: DialogAgent = { identity: { provider: 'postcode-test', model: 'scripted', configuration: {}, origin: 'scripted' }, open() {
    const first = ++opens === 1; let calls = 0;
    return { close() {}, async exchange() {
      if (!first) return { kind: 'submit', contribution: { investigrams: [], report: { statement: 'Replacement execution completed.' } } };
      if (++calls === 1) return retained === 'registration'
        ? { kind: 'tools', requests: [{ kind: 'register-inquiry', request: { operation: 'destination', subjects: [project], parameters: { perspective: 'interactions' } } }] }
        : { kind: 'submit', intermediate: true, contribution: { investigrams: [{ key: 'retained', qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: 'Accepted before termination.' } }] }] } };
      if (termination === 'interrupted') { controller.abort(error); return new Promise<DialogReply>(() => {}); }
      if (termination === 'invalidated') { invalid = true; return { kind: 'tools', requests: [{ kind: 'discovery', scope: { kind: 'questions', investigation: 'destination' } }] }; }
      throw error;
    } };
  } };
  const evaluate = (signal: AbortSignal) => contributionEvaluation(store, ledger, evidence, new InvestigationUsage(),
    { agent, operations, onReport: report => reports.push(report.termination) }, async () => { if (invalid) throw error; }, signal)
    .evaluate(question('organizer'), operations.organizer!, null, { subject: session });
  await assert.rejects(evaluate(controller.signal), caught => termination === 'interrupted' ? caught instanceof CommandInterrupted : caught === error);
  const stopped = ledger.productions()[0]!;
  assert.equal(stopped.outcome.kind, 'terminated');
  if (stopped.outcome.kind !== 'terminated') throw new Error('Expected exceptional termination');
  assert.equal(stopped.outcome.termination, termination);
  assert.match(stopped.outcome.reason, retained === 'submission' ? /accepted submissions remain retained/ : /without an accepted submission/);
  assert.equal(stopped.investigrams.length, retained === 'submission' ? 1 : 0);
  assert.equal(ledger.bookObjects().length, retained === 'registration' ? 1 : 0);
  const snapshot = JSON.stringify(stopped);
  invalid = false;
  // Internal retry uses a new execution signal; terminal public Sessions still cannot resume.
  const retry = await evaluate(new AbortController().signal);
  assert.equal(retry.reused, false); assert.equal(retry.execution!.outcome.kind, 'accepted'); assert.equal(opens, 2);
  assert.notEqual(retry.execution!.production.id, stopped.id);
  assert.deepEqual(reports, [termination, 'accepted']); assert.equal(JSON.stringify(stopped), snapshot);
});

for (const ending of ['accepted', 'abandoned'] as const) test(`later notices cannot clear earlier submission concerns through ${ending} completion`, () => {
  const { ledger, store } = setup(), invocation = ledger.invoke(question('organizer')).invocation;
  const value = (key: string): SubmittedInvestigram => ({ key, qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: key } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: invocation.result }, members: [local(key, 'p')] }] });
  // Use a distinct input concern so successive answers do not change the input population.
  const page = ledger.registerPage(question('destination', [project], { perspective: 'responsibilities' }));
  const source = submit(ledger, agentic(), [{ ...value('source'), declarations: [{ key: 'answer', operation: 'add',
    target: { kind: 'book-object', object: page.id, role: 'label' }, members: [local('source', 'p')] }] }], { invocation: invocation.id });
  const handle = ledger.begin({ producer: agentic(), invocation: invocation.id });
  handle.association(source.use('source', 'answer'), { content: true });
  const first = ledger.accept([{ production: handle, contribution: { investigrams: [value('first')] } }], { intermediate: true }).productions[0]!.investigrams.first!;
  // A consumer acquires the earlier output before the source changes: later knowledge in its
  // producer must not clear this consumer's inherited concern either.
  const consumer = submit(ledger, agentic(), reader => {
    reader.association({ investigram: first, declaration: 'answer' });
    const child = value('consumer');
    return [{ ...child, declarations: [{ ...child.declarations![0]!,
      members: [local('consumer', 'p'), { kind: 'item', item: { investigram: first, item: 'p' } }] }] }];
  }, { invocation: invocation.id });
  const removed = submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw',
    displaces: [source.use('source', 'answer')], grounds: { text: 'Controlled later change.' } }] }], { invocation: invocation.id });
  const change = removed.use('withdraw', 'remove');
  const second = ledger.accept([{ production: handle, contribution: { investigrams: [value('second')] } }], { intermediate: true }).productions[0]!.investigrams.second!;
  const snapshot = ledger.status.investigram(first), frozen = JSON.stringify(snapshot);
  assert.equal(snapshot.producing.length, 1);
  const checkpoint = handle.checkpoint(); handle.notify(change);
  assert.equal(handle.deliveries.at(-1)!.position, ledger.investigram(second).position, 'a ledger position alone cannot bound knowledge');
  assert.equal(ledger.status.production(handle.id).length, 0);
  for (const id of [first, second]) assert.deepEqual(ledger.status.investigram(id).producing.map(cause => cause.change), [change]);
  handle.discard(checkpoint);
  assert.equal(ledger.status.production(handle.id).length, 1);
  handle.notify(change);
  if (ending === 'accepted') {
    const last = ledger.accept([{ production: handle, contribution: { investigrams: [value('last')] } }]).productions[0]!.investigrams.last!;
    assert.equal(ledger.status.investigram(last).producing.length, 0, 'the final submission did receive the notice');
  } else ledger.abandon(handle, 'controlled-failure');
  assert.equal(ledger.status.production(handle.id).length, 0);
  assert.deepEqual(ledger.status.association({ investigram: first, declaration: 'answer' }).producing.map(cause => cause.change), [change]);
  const received = ledger.status.investigram(consumer.investigram('consumer')).producing;
  assert.deepEqual(received[0]!.change, change);
  assert.deepEqual(received[0]!.routes, [{ kind: 'through-entry', association: { investigram: first, declaration: 'answer' } }]);
  const additions = ledger.designations(invocation.result).filter(entry => entry.owner.position > ledger.investigram(consumer.investigram('consumer')).position);
  assert.deepEqual(received.slice(1).map(cause => cause.change), additions.map(entry => entry.address));
  assert.deepEqual(ledger.status.association(consumer.use('consumer', 'answer')).membership, []);
  const support = answerSupport(store, ledger); support.use({ investigram: first, declaration: 'answer' });
  assert.deepEqual(support.finish().owners.find(owner => owner.investigram === first)!.producing.map(cause => cause.change), [change]);
  assert.equal(JSON.stringify(snapshot), frozen);
});

test('each item keeps the inability from its own submission through later publications', () => {
  const { ledger, store } = setup(), invocation = ledger.invoke(question('organizer')).invocation;
  const production = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const publish = (key: string, inability?: string, intermediate = true) => {
    const contribution = { investigrams: [{ key, qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: key } }] }],
      ...(inability ? { report: { inability } } : {}) };
    const owner = ledger.accept([{ production, contribution }], { intermediate }).productions[0]!.investigrams[key]!;
    return { investigram: owner, item: 'p' };
  };
  const reader = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const first = publish('first', 'Only the opening chapter.');
  assert.equal(reader.item(first).owner.reportedInability, 'Only the opening chapter.');
  const middle = publish('middle'), last = publish('last', 'Only the appendix.', false);
  const support = answerSupport(store, ledger);
  for (const address of [first, middle, last]) support.item(address);
  const expected = ['Only the opening chapter.', null, 'Only the appendix.'];
  assert.deepEqual([first, middle, last].map(address => reader.item(address).owner.reportedInability), expected);
  assert.deepEqual(support.finish().owners.map(owner => owner.report?.inability ?? null), expected);
});

test('rollback cannot remove accepted exposure or shift later knowledge into a submission boundary', () => {
  const { ledger } = setup(), invocation = ledger.invoke(question('organizer')).invocation;
  const source = submit(ledger, agentic(), [{ key: 'source', qualification: caveat,
    items: [{ key: 'p', type: 'prose', body: { text: 'Controlled source.' } }], declarations: [{ key: 'use', operation: 'add',
      target: { kind: 'result', result: invocation.result }, members: [local('source', 'p')] }] }], { invocation: invocation.id });
  const handle = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const beforeDelivery = handle.checkpoint();
  handle.association(source.use('source', 'use'), { content: true });
  const beforeEvidence = handle.checkpoint();
  handle.supplied([evidenceRecord]);
  const acceptedInputs = handle.checkpoint();
  const first = ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'first', qualification: caveat,
    items: [{ key: 'p', type: 'prose', body: { text: 'Accepted from these inputs.' } }] }] } }], { intermediate: true }).productions[0]!.investigrams.first!;
  const snapshot = JSON.stringify(ledger.production(handle.id));
  for (const checkpoint of [beforeDelivery, beforeEvidence]) {
    assert.throws(() => handle.discard(checkpoint), /accepted submission/);
    assert.equal(JSON.stringify(ledger.production(handle.id)), snapshot, 'refusal must not mutate delivery or evidence history');
  }
  const removed = submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw',
    displaces: [source.use('source', 'use')], grounds: { text: 'Controlled later change.' } }] }], { invocation: invocation.id });
  handle.notify(removed.use('withdraw', 'remove'));
  assert.equal(ledger.status.production(handle.id).length, 0);
  assert.equal(ledger.status.investigram(first).producing.length, 1, 'later notice stays outside the earlier knowledge prefix');
  handle.discard(acceptedInputs);
  assert.deepEqual(handle.checkpoint(), acceptedInputs, 'rollback to the accepted boundary remains valid');
  assert.equal(ledger.status.production(handle.id).length, 1);
  handle.notify(removed.use('withdraw', 'remove'));
  ledger.accept([{ production: handle, contribution: { investigrams: [], report: { statement: 'Later notice accepted as context.' } } }], { intermediate: true });
  assert.throws(() => handle.discard(acceptedInputs), /accepted submission/, 'report-only acceptance also advances the protected boundary');
  ledger.abandon(handle, 'controlled-stop');
  assert.equal(ledger.status.investigram(first).producing.length, 1);
  assert.deepEqual(ledger.production(handle.id).evidence, [evidenceRecord]);
});

test('a revised characterization may omit a still-standing tag assignment', () => {
  const { ledger } = setup(), organizer = ledger.invoke(question('organizer')).invocation;
  const page = ledger.registerPage(question('destination', [project], { perspective: 'interactions' }));
  const node = ledger.invoke(question('node-characterization', [{ kind: 'book-object', object: page.id }])).invocation;
  const assignments = ['Calls', 'State'].map(name => {
    const placement = submit(ledger, agentic(), [{ key: 'map', qualification: caveat,
      bookObjects: [{ key: 'tag', kind: 'book-tag' }],
      items: [{ key: 'definition', type: 'book-description', body: { name, description: name + ' perspective.' } },
        { key: 'placement', type: 'book-tag-assignment', body: { tag: { local: 'tag' }, definitions: [{ investigram: { local: 'map' }, declaration: 'definition' }] } }],
      declarations: [{ key: 'definition', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [local('map', 'definition')] },
        { key: 'placement', operation: 'add', target: { kind: 'book-object', object: page.id, role: 'tag-assignment' }, members: [local('map', 'placement')] }] }], { invocation: organizer.id });
    return { kind: 'association' as const, association: placement.use('map', 'placement') };
  });
  const assessment = account('review', 'node-characterization', node.result);
  const designation = { key: 'answer', target: { kind: 'result' as const, result: node.result } };
  const prior = submit(ledger, agentic(), [{ ...assessment, declarations: [{ ...designation, operation: 'add',
    members: [local('review'), ...assignments] }] }], { invocation: organizer.id }).use('review', 'answer');
  const current = submit(ledger, agentic(), [{ ...assessment, declarations: [{ ...designation, operation: 'supersede',
    displaces: [prior], grounds: { text: 'Assess the integrator route. The independent maintenance index remains useful.' },
    members: [local('review'), assignments[0]!] }] }], { invocation: node.id });
  const [standing] = ledger.designations(node.result);
  assert.deepEqual(standing!.address, current.use('review', 'answer'));
  assert.deepEqual(standing!.declaration.members.filter(m => m.kind === 'association'), [assignments[0]]);
  assert.equal(ledger.standing(prior).state, 'displaced');
  for (const member of assignments) assert.equal(ledger.standing(member.association).state, 'standing');
});

test('focused permissions apply to each new and displaced use and to every answer’s exact membership', () => {
  const { ledger } = setup();
  const focusId = supplyFocus(ledger, 'placed').inquiries!.placed!;
  const focus = ledger.invoke(question('organizing-focus', []), { result: focusId }).invocation;
  const organizer = ledger.invoke(question('organizer')).invocation;
  const one = ledger.registerPage(question('destination', [project], { perspective: 'responsibilities' }));
  const two = ledger.registerPage(question('destination', [project], { perspective: 'interactions' }));
  const seed = submit(ledger, agentic(), [{ key: 'objects', qualification: caveat,
    bookObjects: [{ key: 'tag', kind: 'book-tag' }, { key: 'placed', kind: 'account-node', result: focusId }],
    items: [{ key: 'definition', type: 'book-description', body: { name: 'Responsibilities', description: 'What a participant owns.' } }],
    declarations: [{ key: 'definition', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [local('objects', 'definition')] }] }], { invocation: organizer.id });
  const { tag, placed } = seed.acceptance.productions[0]!.bookObjects;
  const placedNode = ledger.bookObject(placed!);
  assert.ok(placedNode.kind === 'account-node');
  const node = ledger.invoke(question('node-characterization', [{ kind: 'book-object', object: placedNode.id }])).invocation;
  assert.throws(() => ledger.invoke(question('node-characterization', [{ kind: 'book-object', object: tag! }])), /map node/);
  const incident = ledger.establishRelationship([one.id, placedNode.id]), remote = ledger.establishRelationship([one.id, two.id]);
  const grounds = { text: 'An explicit qualified revision.' };
  const propose = (invocation: typeof organizer, contribution: unknown, intermediate = false) => {
    const production = ledger.begin({ producer: agentic(), invocation: invocation.id });
    try { return ledger.accept([{ production, contribution }], { intermediate }); }
    catch (error) { production.close(); throw error; }
  };
  const label = { key: 'label', type: 'prose', body: { text: 'Investigate ownership.' } };
  for (const [key, object, focusAllowed, nodeAllowed] of [
    ['tag', tag!, true, false], ['account', placedNode.id, false, true], ['other', one.id, false, false],
    ['incident', incident.id, true, true], ['remote', remote.id, true, false],
  ] as const) {
    const target = { kind: 'book-object' as const, object, role: 'label' as const };
    const earlier = submit(ledger, agentic(), [{ key, qualification: caveat, items: [label],
      declarations: [{ key: 'label', operation: 'add', target, members: [local(key, 'label')] }] }], { invocation: organizer.id });
    const old = earlier.use(key, 'label'), members = [{ kind: 'item', item: earlier.item(key, 'label') }];
    for (const [inquiry, allowed] of [[focus, focusAllowed], [node, nodeAllowed]] as const) {
      const assessment = account('assessment', inquiry.request.operation, inquiry.result);
      const designate = assessment.declarations![0]!;
      assert.equal(designate.operation, 'add');
      if (designate.operation !== 'add') throw new Error('Expected assessment designation');
      const covered = { ...designate, members: [...designate.members, { kind: 'association', association: old }] };
      const supply = { investigrams: [{ ...assessment, declarations: [covered] }] };
      if (allowed) propose(organizer, supply);
      else assert.throws(() => propose(organizer, supply), /eligible map entries/);
      for (const change of [{ operation: 'add', target, members }, { operation: 'supersede', target, members, displaces: [old], grounds },
        { operation: 'withdraw', displaces: [old], grounds }]) {
        const contribution = { investigrams: [{ ...assessment, declarations: [designate, { ...change, key: 'label' }] }] };
        if (allowed) propose(inquiry, contribution);
        else assert.throws(() => propose(inquiry, contribution), /outside the focused/);
      }
    }
  }
  const create = (kind: string, details = {}) => ({ investigrams: [{ key: 'new', qualification: caveat, items: [label], bookObjects: [{ key: 'new', kind, ...details }] }] });
  for (const inquiry of [focus, node]) {
    assert.throws(() => propose(inquiry, create('page-node', { result: one.result })), /may create/);
    assert.throws(() => propose(inquiry, create('account-node', { result: focusId })), /may create/);
    assert.throws(() => propose(inquiry, { inquiries: [{ key: 'other', request: { operation: 'organizing-focus', subjects: [] } }], investigrams: [] }), /authority/);
    assert.throws(() => propose(inquiry, { investigrams: [account('a', inquiry.request.operation, inquiry.result)] }, true), /intermediate/);
    // Selecting another inquiry's permitted answer cannot expand the producer's capability.
    const supplied = inquiry === focus ? node : focus;
    assert.throws(() => propose(inquiry, { investigrams: [{
      key: 'outside', qualification: caveat, items: [label], declarations: [{ key: 'label', operation: 'add',
        target: { kind: 'book-object', object: inquiry === focus ? one.id : tag, role: 'label' }, members: [local('outside', 'label')] }] }, account('a', supplied.request.operation, supplied.result)] }), /outside the focused/);
  }
  assert.throws(() => propose(organizer, create('account-node', { result: node.result })), /incompatible/);
  assert.throws(() => propose(node, create('book-tag')), /may create/);
  assert.throws(() => propose(node, create('book-relationship', { endpoints: [one.id, two.id] })), /subject node/);
  assert.throws(() => propose(node, create('book-relationship', { endpoints: [one.id, placedNode.id] })), /same final submission/);
  for (const inquiry of [focus, node]) propose(inquiry, { investigrams: [{ ...account('assessment', inquiry.request.operation, inquiry.result),
    bookObjects: [{ key: 'new', kind: 'book-relationship', endpoints: [one.id, placedNode.id] }] }] });
});

test('direct focused executions change only their identified inquiry’s designations, including withdrawals', () => {
  const { ledger } = setup();
  const organizer = ledger.invoke(question('organizer')).invocation;
  const focuses = ['one', 'two'].map(key => ledger.invoke(question('organizing-focus', []), { result: supplyFocus(ledger, key).inquiries![key]! }).invocation);
  const nodes = ['responsibilities', 'interactions'].map(perspective => {
    const page = ledger.registerPage(question('destination', [project], { perspective }));
    const node = ledger.invoke(question('node-characterization', [{ kind: 'book-object', object: page.id }])).invocation;
    submit(ledger, agentic(), [account('supplied', node.request.operation, node.result, true)], { invocation: organizer.id });
    return node;
  });
  const grounds = { text: 'A qualified revision of the prior answer.' };
  for (const source of [focuses[0]!, nodes[0]!]) {
    const own = ledger.designations(source.result)[0]!.address;
    const production = ledger.begin({ producer: agentic(), invocation: source.id });
    for (const target of [...focuses, ...nodes].filter(target => target.result !== source.result)) {
      const previous = ledger.designations(target.result)[0]!.address;
      const proposed = account('proposed', target.request.operation, target.result, target.request.operation === source.request.operation);
      const designation = proposed.declarations![0]!;
      assert.ok(designation.operation === 'add');
      for (const change of [designation, { ...designation, operation: 'supersede', displaces: [previous], grounds },
        { key: 'withdraw', operation: 'withdraw', displaces: [previous], grounds },
        { key: 'withdraw', operation: 'withdraw', displaces: [own, previous], grounds }]) {
        const before = ledger.investigrams().length;
        assert.throws(() => ledger.accept([{ production, contribution: { investigrams: [
          account('own', source.request.operation, source.result), { ...proposed, declarations: [change] },
        ] } }]), (err: unknown) => err instanceof UnauthorizedContribution && /own inquiry/.test(err.message));
        assert.equal(ledger.investigrams().length, before);
        assert.deepEqual(ledger.designations(source.result).map(use => use.address), [own]);
        assert.deepEqual(ledger.designations(target.result).map(use => use.address), [previous]);
      }
    }
    production.close();
    const alternative = submit(ledger, agentic(), [account('alternate', source.request.operation, source.result)], { invocation: source.id });
    const revision = account('revised', source.request.operation, source.result);
    const accepted = submit(ledger, agentic(), [{ ...revision, declarations: [
      { key: 'answer', operation: 'supersede', target: { kind: 'result', result: source.result }, members: [local('revised')], displaces: [own], grounds },
      { key: 'withdraw', operation: 'withdraw', displaces: [alternative.use('alternate', 'answer')], grounds },
    ] }], { invocation: source.id });
    assert.deepEqual(ledger.designations(source.result).map(use => use.address), [accepted.use('revised', 'answer')]);
  }
});

for (const timing of ['before', 'after'] as const)
test(`interruption ${timing} final acceptance of a repaired node assessment preserves its publication boundary`, async () => {
  const { ledger, store, evidence } = setup(), controller = new AbortController();
  const subject = ledger.registerPage(question('destination', [project], { perspective: 'responsibilities' }));
  const other = ledger.registerPage(question('destination', [project], { perspective: 'interactions' }));
  const request = question('node-characterization', [{ kind: 'book-object', object: subject.id }]);
  const result = ledger.invoke(request).result.id;
  const assessment = account('assessment', request.operation, result);
  const proposal = (object: BookObjectId): DialogReply => ({ kind: 'submit', contribution: { investigrams: [{ ...assessment,
    items: [...assessment.items!, { key: 'text', type: 'prose', body: { text: 'Responsibilities' } }],
    declarations: [{ key: 'label', operation: 'add', target: { kind: 'book-object', object, role: 'label' }, members: [local('assessment', 'text')] },
      { key: 'answer', operation: 'add', target: { kind: 'result', result }, members: [local('assessment'),
        { kind: 'association', association: { investigram: { local: 'assessment' }, declaration: 'label' } }] }] }] } });
  const labels = (object: BookObjectId) => ledger.associations({ kind: 'book-object', object, role: 'label' }, 'current');
  const { agent, inputs } = participant([() => proposal(other.id), input => {
    assert.equal(input.responses[0]?.tool, 'invalid-submission');
    assert.equal(ledger.designations(result).length, 0);
    assert.equal(labels(other.id).length, 0);
    if (timing === 'before') controller.abort(new CommandInterrupted());
    return proposal(subject.id);
  }]);
  const evaluation = (signal: AbortSignal) => contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), {
    agent, operations, onReport: () => { if (timing === 'after') controller.abort(new CommandInterrupted()); },
  }, async () => {}, signal).evaluate(request, operations[request.operation]!, bookAccountResults[2]!, { subject: session });
  await assert.rejects(evaluation(controller.signal), CommandInterrupted);
  assert.equal(inputs.length, 2);
  assert.equal(labels(other.id).length, 0);
  assert.equal(labels(subject.id).length, timing === 'after' ? 1 : 0);
  assert.equal(ledger.designations(result).length, timing === 'after' ? 1 : 0);
  if (timing === 'after') {
    const recovered = await evaluation(new AbortController().signal);
    assert.equal(recovered.reused, true);
    assert.equal(recovered.attemptResult?.fulfillment?.status, 'fulfilled');
    assert.deepEqual(ledger.memberAssociations(ledger.designations(result)[0]!.address), [labels(subject.id)[0]!.address]);
  }
});

test('a fresh focus receives competing standing briefs and can recover a withdrawn brief without treating it as current', async () => {
  const { ledger, store, evidence } = setup();
  const first = supplyFocus(ledger, 'first'), result = first.inquiries!.first!;
  const organizer = ledger.invoke(question('organizer')).invocation;
  const alternative = account('alternative', 'organizing-focus', result);
  const second = submit(ledger, agentic(), [{ ...alternative, items: [{ ...alternative.items![0]!, body: { ...rationale, brief: 'Emphasize interaction boundaries.' } }] }], { invocation: organizer.id });
  const one = { investigram: first.investigrams.first!, declaration: 'answer' }, two = second.use('alternative', 'answer');
  const request = question('organizing-focus', []), operation = operations['organizing-focus']!, contract = bookAccountResults[1]!;
  for (const withdrawn of [false, true]) {
    if (withdrawn) submit(ledger, agentic(), [{ key: 'retire', qualification: caveat, declarations: [{ key: 'retire', operation: 'withdraw', displaces: [one, two], grounds: { text: 'Both interpretations require another look.' } }] }], { invocation: organizer.id });
    const { agent } = participant([input => {
      assert.match(JSON.stringify(input.responses), /Distinguish responsibilities from interactions/);
      assert.match(JSON.stringify(input.responses), /Emphasize interaction boundaries/);
      return { kind: 'submit', contribution: { investigrams: [], report: { inability: 'The evidence does not resolve these interpretations.' } } };
    }]);
    const evaluation = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), { agent, operations }, async () => {}, new AbortController().signal);
    const tested = await evaluation.evaluate(request, operation, contract, { fresh: true, result, subject: session });
    assert.equal(tested.execution!.production.deliveries.filter(d => d.kind === 'association').length, 2);
    assert.equal(ledger.designations(result, 'current').length, withdrawn ? 0 : 2);
  }
});

test('startup supplies the original and recent briefs after every focus answer was displaced', async () => {
  const { ledger, store, evidence } = setup(), result = supplyFocus(ledger, 'first').inquiries!.first!;
  const organizer = ledger.invoke(question('organizer')).invocation;
  const revisions = [ledger.designations(result)[0]!.address];
  for (let version = 2; version <= 6; version++) {
    const revision = account('revision', 'organizing-focus', result);
    const accepted = submit(ledger, agentic(), [{ ...revision, items: [{ ...revision.items![0]!, body: { ...rationale, brief: `Refinement ${version}` } }],
      declarations: [{ key: 'answer', operation: 'supersede', target: { kind: 'result', result }, members: [local('revision')],
        displaces: [revisions.at(-1)!], grounds: { text: 'Refine the continuing brief.' } }] }], { invocation: organizer.id });
    revisions.push(accepted.use('revision', 'answer'));
  }
  submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'last', operation: 'withdraw',
    displaces: [revisions.at(-1)!], grounds: { text: 'Reconsider the last refinement.' } }] }], { invocation: organizer.id });
  const { agent } = participant([input => {
    assert.match(JSON.stringify(input.responses), /More prior answers/);
    return { kind: 'submit', contribution: { investigrams: [], report: { inability: 'The concern needs clarification.' } } };
  }]);
  const evaluation = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), { agent, operations }, async () => {}, new AbortController().signal);
  const tested = await evaluation.evaluate(question('organizing-focus', []), operations['organizing-focus']!, bookAccountResults[1]!, { fresh: true, result, subject: session });
  assert.deepEqual(tested.execution!.production.deliveries.filter(d => d.kind === 'association').map(d => d.association),
    [revisions[0], ...revisions.slice(-3)]);
  assert.deepEqual(ledger.designations(result), []);
});

test('focused startup reports omitted map members and node attributes without acquiring them', async () => {
  const { ledger, store, evidence } = setup(), result = supplyFocus(ledger, 'first').inquiries!.first!;
  const organizer = ledger.invoke(question('organizer')).invocation;
  const page = ledger.registerPage(question('destination', [project], { perspective: 'interactions' }));
  const keys = ['one', 'two', 'three', 'four'];
  const assessment = account('arrangement', 'organizing-focus', result);
  const retained = submit(ledger, agentic(), [{ ...assessment, bookObjects: [{ key: 'tag', kind: 'book-tag' }],
    items: [...assessment.items!, { key: 'description', type: 'book-description', body: { name: 'Interactions', description: 'Cooperation between participants.' } }],
    declarations: [
      ...keys.map(key => ({ key, operation: 'add' as const, target: { kind: 'book-object' as const, object: { local: 'tag' }, role: 'description' as const }, members: [local('arrangement', 'description')] })),
      ...keys.map(key => ({ key: 'node-' + key, operation: 'add' as const, target: { kind: 'book-object' as const, object: page.id, role: 'description' as const }, members: [local('arrangement', 'description')] })),
      { key: 'answer', operation: 'add', target: { kind: 'result', result }, members: [local('arrangement'),
        ...keys.map(declaration => ({ kind: 'association' as const, association: { investigram: { local: 'arrangement' }, declaration } }))] },
    ] }], { invocation: organizer.id });
  for (const [operation, request, contract, prefix, notice] of [
    ['organizing-focus', question('organizing-focus', []), bookAccountResults[1]!, '', /three distinct map entries/],
    ['node-characterization', question('node-characterization', [{ kind: 'book-object', object: page.id }]), bookAccountResults[2]!, 'node-', /three current node attributes/],
  ] as const) {
    const { agent } = participant([input => {
      assert.match(JSON.stringify(input.responses), notice);
      return { kind: 'submit', contribution: { investigrams: [], report: { inability: 'The supplied sample is incomplete.' } } };
    }]);
    const evaluation = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), { agent, operations }, async () => {}, new AbortController().signal);
    const tested = await evaluation.evaluate(request, operations[operation]!, contract, { fresh: true, subject: session, ...(operation === 'organizing-focus' ? { result } : {}) });
    const acquisitions = tested.execution!.production.deliveries.filter(d => d.kind === 'association').map(d => d.association);
    assert.deepEqual(acquisitions.filter(address => keys.some(key => address.declaration === prefix + key)), keys.slice(0, 3).map(key => retained.use('arrangement', prefix + key)));
  }
});

test('a withheld historical brief leaves an explicit limitation and no recorded content delivery', async () => {
  const { ledger, store, evidence } = setup(), result = supplyFocus(ledger, 'first').inquiries!.first!;
  const request = question('organizing-focus', []), operation = operations['organizing-focus']!;
  const replacement = account('large', 'organizing-focus', result);
  submit(ledger, agentic(), [{ ...replacement, items: [{ ...replacement.items![0]!, body: { ...rationale, brief: 'Long historical brief. '.repeat(3500) } }],
    declarations: [{ key: 'answer', operation: 'supersede', target: { kind: 'result', result }, members: [local('large')],
      displaces: [ledger.designations(result, 'current')[0]!.address], grounds: { text: 'The provisional account was extended.' } }] }], { invocation: ledger.invoke(question('organizer')).invocation.id });
  const { agent } = participant([input => {
    assert.ok(input.responses.some(response => response.tool === 'unavailable'));
    assert.match(input.instructions, /required history is unavailable/);
    return { kind: 'submit', contribution: { investigrams: [], report: { inability: 'The complete historical brief could not be established.' } } };
  }]);
  const evaluation = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), { agent, operations }, async () => {}, new AbortController().signal);
  const tested = await evaluation.evaluate(request, operation, bookAccountResults[1]!, { fresh: true, result, subject: session });
  assert.equal(tested.execution!.production.deliveries.some(delivery => delivery.kind === 'item'), false);
  assert.equal(ledger.designations(result, 'all').length, 2);
});

test('one focus can assess disjoint relationships and new tags, then explicitly withdraw its arrangement', () => {
  const { ledger } = setup(), first = supplyFocus(ledger, 'first'), second = supplyFocus(ledger, 'second');
  const result = first.inquiries!.first!, organizer = ledger.invoke(question('organizer')).invocation;
  const pages = ['responsibilities', 'interactions'].map(perspective => ledger.registerPage(question('destination', [project], { perspective })));
  const placement = submit(ledger, agentic(), [{ key: 'place', qualification: caveat, items: [{ key: 'note', type: 'prose', body: { text: 'Two distinct concerns placed.' } }],
    bookObjects: [{ key: 'first', kind: 'account-node', result }, { key: 'second', kind: 'account-node', result: second.inquiries!.second! }] }], { invocation: organizer.id });
  const nodes = placement.acceptance.productions[0]!.bookObjects;
  const inquiry = ledger.invoke(question('organizing-focus', []), { result, fresh: true }).invocation;
  const objects = ['one', 'two'] as const;
  const targets = ['tag-one', 'tag-two', 'edge-one', 'edge-two'];
  const assessment = account('whole', 'organizing-focus', result);
  const whole = submit(ledger, agentic(), [{ ...assessment, bookObjects: [
    ...objects.map(key => ({ key: 'tag-' + key, kind: 'book-tag' as const })),
    ...objects.map((key, i) => ({ key: 'edge-' + key, kind: 'book-relationship' as const, endpoints: [pages[i]!.id, nodes[i ? 'second' : 'first']!] as const }))],
    items: [...assessment.items!, ...targets.map(key => ({ key, type: 'book-description', body: { name: key, description: 'A complementary facet of the same concern.' } }))],
    declarations: [...targets.map(key => ({ key, operation: 'add' as const, target: { kind: 'book-object' as const, object: { local: key }, role: 'description' as const }, members: [local('whole', key)] })),
      { key: 'answer', operation: 'supersede', target: { kind: 'result', result }, displaces: [{ investigram: first.investigrams.first!, declaration: 'answer' }],
        grounds: { text: 'Express the existing brief through two complementary relationships.' }, members: [local('whole'),
          ...targets.map(declaration => ({ kind: 'association' as const, association: { investigram: { local: 'whole' }, declaration } }))] }] }], { invocation: inquiry.id });
  assert.equal(ledger.memberAssociations(whole.use('whole', 'answer')).length, 4);
  const empty = account('empty', 'organizing-focus', result);
  submit(ledger, agentic(), [{ ...empty, declarations: [{ key: 'answer', operation: 'supersede', displaces: [whole.use('whole', 'answer')],
    grounds: { text: 'The distinction remains useful as rationale only.' }, target: { kind: 'result', result }, members: [local('empty')] },
    { key: 'withdraw-map', operation: 'withdraw', displaces: targets.map(key => whole.use('whole', key)), grounds: { text: 'These particular groupings no longer serve the brief.' } }] }], { invocation: inquiry.id });
  assert.equal(assessFulfillment(ledger, bookAccountResults[1]!, result).status, 'fulfilled');
  for (const key of targets) assert.equal(ledger.standing(whole.use('whole', key)).state, 'displaced');
});

test('a missing focus brief is a fulfillment shortfall and cannot establish the inquiry', () => {
  const { ledger } = setup();
  const production = ledger.begin({ producer: agentic(), invocation: ledger.invoke(question('organizer')).invocation.id });
  const incomplete = account('missing', 'organizing-focus', { local: 'missing' });
  const { brief: _brief, ...withoutBrief } = rationale;
  assert.throws(() => ledger.accept([{ production, contribution: {
    inquiries: [{ key: 'missing', request: { operation: 'organizing-focus', subjects: [] } }],
    investigrams: [{ ...incomplete, items: [{ ...incomplete.items![0]!, body: withoutBrief }] }],
  } }]), /Missing account aspects: brief/);
  assert.deepEqual(ledger.questions('organizing-focus'), []);
  production.close();
});

test('a selected label cannot supply the missing brief of the designated focus account', () => {
  const { ledger } = setup(), first = supplyFocus(ledger, 'first'), result = first.inquiries!.first!;
  const organizer = ledger.invoke(question('organizer')).invocation;
  const assessment = account('incomplete', 'organizing-focus', result);
  const { brief: _brief, ...partial } = rationale;
  assert.throws(() => submit(ledger, agentic(), [{ ...assessment, bookObjects: [{ key: 'tag', kind: 'book-tag' }],
    items: [{ ...assessment.items![0]!, body: partial }, { key: 'description', type: 'book-description', body: { name: 'Ownership', description: 'Who holds shared state.' } }],
    declarations: [{ key: 'meaning', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [local('incomplete', 'description')] },
      { key: 'label', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'label' },
        members: [{ kind: 'item', item: { investigram: first.investigrams.first!, item: 'account' } }] },
      { key: 'answer', operation: 'add', target: { kind: 'result', result }, members: [local('incomplete'),
        { kind: 'association', association: { investigram: { local: 'incomplete' }, declaration: 'label' } }] }] }], { invocation: organizer.id }), /Missing account aspects: brief/);
  assert.equal(ledger.designations(result).length, 1);
  assert.equal(ledger.bookObjects().length, 0);
});

for (const route of ['direct', 'supplied with catalogue', 'supplied by identity'] as const) {
  test('Architectural Survey retains only the actual producer catalogue receipts, ' + route, async () => {
    const { organizingContent, organizingOperations, organizingResults, surveyContract } = await import('../src/lib/contributions/book-organizing.js');
    const catalog = { ...operations, ...organizingOperations([]) };
    const ledger = new ContributionLedger({ session, investigations: operationContracts(catalog),
      resultContract: id => [...bookAccountResults, ...organizingResults].find(contract => contract.id === id),
      catalog: new ContentCatalog([proseContract, identificationContract, ...bookContentContracts, ...bookAccountContent, ...organizingContent]) });
    const entity = submit(ledger, agentic(), [{ key: 'seed', qualification: caveat, entities: [{ key: 'module', entityKind: 'module' }] }]).entity('module');
    const target = ledger.invoke(question('architectural-survey', [{ kind: 'entity', entity }]));
    const survey = ledger.invoke({ ...question('organizer'), operation: 'book-survey', resultContract: surveyContract.id });
    const direct = route === 'direct', invocation = direct ? target.invocation : survey.invocation;
    const { agent } = participant([
      ...(route === 'supplied with catalogue' ? [(): DialogReply => ({ kind: 'tools', requests: [{ kind: 'attribute-catalogue', informand: entity }] })] : []),
      () => ({ kind: 'submit', contribution: { investigrams: [account('architecture', 'architectural-survey', target.result.id, !direct),
        ...(direct ? [] : [{ key: 'survey', qualification: caveat, items: [{ key: 'coverage', type: 'book-survey-coverage',
          body: { coverage: 'One module', limitations: ['Controlled'], unresolvedLeads: [], stoppingReason: 'Receipt comparison' } }],
          declarations: [{ key: 'survey', operation: 'add', target: { kind: 'result', result: survey.result.id }, members: [local('survey', 'coverage')] }] }])] } }),
    ]);
    const operation = { ...catalog[invocation.request.operation]!, contract: direct ? bookAccountResults[0]! : surveyContract };
    const execution = await conductDialog({ ledger, invocation: invocation.id, agent, operation, operations: catalog, repairs: 0, check: async () => {},
      store: new MemoryProgramRecordStore(), evidence: { lookup: () => undefined, query: () => ({ status: 'available', records: [], selected: [], limitations: [] }) } });
    if (!direct) {
      assert.equal(execution.outcome.kind, 'invalid-submission');
      assert.equal(execution.outcome.category, 'authority');
      assert.equal(execution.production.partial, undefined);
      assert.deepEqual(ledger.designations(target.result.id), []);
      assert.deepEqual(ledger.designations(survey.result.id), []);
      return;
    }
    assert.equal(execution.outcome.kind, 'accepted');
    const owner = execution.outcome.acceptance.productions[0]!.investigrams.architecture!;
    const inputs = ledger.publicationInputs(owner);
    assert.equal(inputs.production, execution.production.id);
    const catalogues = inputs.deliveries.filter(value => value.kind === 'attribute-catalogue');
    assert.deepEqual(catalogues.map(value => [value.informand, value.domain, value.purposes, value.listed]),
      [[entity, 'architecture', ['support'], []]]);
    for (const receipt of catalogues) assert.ok(receipt.position < inputs.position);
    const changes = [target, survey].map(({ invocation }) => {
      const value = submit(ledger, agentic(), [{ key: 'add', attributes: [{ key: 'q', label: 'Empty', type: 'collection', entity, meaning: 'New information' }] }],
        { invocation: invocation.id });
      return { informand: entity, attribute: value.acceptance.productions[0]!.attributes!.q! };
    });
    const expected = changes.slice(0, 1);
    assert.deepEqual(ledger.status.investigram(owner).producing.map(value => value.change), expected);
    const reader = ledger.begin({ producer: agentic(), invocation: target.invocation.id });
    const delivered = reader.association({ investigram: owner, declaration: 'answer' });
    assert.ok(!JSON.stringify(delivered).includes(changes[1]!.attribute));
    assert.equal(delivered.owner.withheld.some(value => value.includes('cause details withheld')), false);
  });
}

for (const indirect of [false, true]) test('continuing organizer revises an earlier input ' + (indirect ? 'with' : 'without') + ' a second judgment', () => {
  const { ledger } = setup(), invocation = ledger.invoke(question('organizer')).invocation;
  const page = ledger.registerPage(question('destination', [project], { perspective: 'responsibilities' }));
  const target = { kind: 'book-object' as const, object: page.id, role: 'label' as const };
  const value = (key: string) => ({ key, qualification: caveat, items: [{ key: 'p', type: 'prose', body: { text: key } }] });
  const e = submit(ledger, agentic(), [{ ...value('e'), declarations: [
    { key: 'label', operation: 'add', target, members: [local('e', 'p')] }] }], { invocation: invocation.id }).use('e', 'label');
  const c = submit(ledger, agentic(), reader => {
    reader.association(e);
    return [{ ...value('c'), declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: invocation.result }, members: [local('c', 'p')] }] }];
  }, { invocation: invocation.id }).use('c', 'answer');
  const producer = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const publish = (owner: SubmittedInvestigram, intermediate = true) =>
    ledger.accept([{ production: producer, contribution: { investigrams: [owner] } }], { intermediate }).productions[0]!.investigrams[owner.key]!;
  producer.association(e);
  const a = publish(value('a'));
  if (indirect) producer.association(c);
  const f = publish({ ...value('f'), declarations: [{ key: 'revision', operation: 'supersede', target, displaces: [e],
    grounds: { text: 'Update the label.' }, members: [local('f', 'p')] }] });
  const change = { investigram: f, declaration: 'revision' };
  const n = publish(value('n'), false);
  assert.deepEqual(ledger.status.investigram(a).producing.map(value => value.change), [change]);
  for (const id of [f, n]) {
    assert.deepEqual(ledger.status.investigram(id).producing.map(value => [value.change, value.routes]),
      indirect ? [[change, [{ kind: 'through-entry', association: c }]]] : []);
    assert.deepEqual(ledger.publicationInputs(id).deliveries.map(d => d.kind === 'association' && d.association), indirect ? [e, c] : [e]);
  }
  assert.deepEqual(ledger.publicationInputs(a).deliveries.map(d => d.kind === 'association' && d.association), [e]);
  const fresh = ledger.begin({ producer: agentic(), invocation: ledger.invoke(question('organizer'), { fresh: true }).invocation.id });
  assert.deepEqual(fresh.association(e).status.standing.displacedBy, [change]);
  assert.deepEqual(fresh.pending(), []);
});

for (const mode of ['selected', 'collection', 'direct'] as const) test('later assignment after ' + mode + ' node assessment', async () => {
  const { organizingContent, organizingOperations, organizingResults, surveyContract } = await import('../src/lib/contributions/book-organizing.js');
  const catalog = { ...operations, ...organizingOperations([]) };
  const ledger = new ContributionLedger({ session, investigations: operationContracts(catalog),
    resultContract: id => [...bookAccountResults, ...organizingResults].find(contract => contract.id === id),
    catalog: new ContentCatalog([proseContract, identificationContract, ...bookContentContracts, ...bookAccountContent, ...organizingContent]) });
  const seed = ledger.invoke(question('organizer')).invocation;
  const survey = ledger.invoke({ ...question('organizer'), operation: 'book-survey', resultContract: surveyContract.id }).invocation;
  const page = (perspective: string) => ledger.registerPage(question('destination', [project], { perspective }));
  const one = page('responsibilities'), two = page('interactions');
  const inquiry = (object: BookObjectId) => ledger.invoke(question('node-characterization', [{ kind: 'book-object', object }])).invocation;
  const first = inquiry(one.id), other = inquiry(two.id);
  const target = { kind: 'book-object' as const, object: one.id, role: 'tag-assignment' as const };
  const assignments = ['A', 'B', 'C'].map(key => {
    const tag = submit(ledger, agentic(), [{ key, qualification: caveat, bookObjects: [{ key, kind: 'book-tag' }],
      items: [{ key, type: 'book-description', body: { name: key, description: 'Reader perspective ' + key } }],
      declarations: [{ key, operation: 'add', target: { kind: 'book-object', object: { local: key }, role: 'description' }, members: [local(key, key)] }] }],
    { invocation: seed.id });
    return { key, qualification: caveat, items: [{ key, type: 'book-tag-assignment', body: {
      tag: tag.acceptance.productions[0]!.bookObjects[key]!, definitions: [tag.use(key, key)] } }],
      declarations: [{ key, operation: 'add' as const, target, members: [local(key, key)] }] };
  });
  const initial = submit(ledger, agentic(), [assignments[0]!, assignments[1]!, ...['L1', 'L2'].map(key => ({
    key, qualification: caveat, items: [{ key, type: 'prose', body: { text: key } }],
    declarations: [{ key, operation: 'add' as const, target: { ...target, role: 'label' as const }, members: [local(key, key)] }],
  }))], { invocation: seed.id });
  const members = ['A', 'B'].map(key => ({ kind: 'association' as const, association: initial.use(key, key) }));
  const assessment = (key: string, withC = false): SubmittedInvestigram => {
    const value = account(key, 'node-characterization', first.result);
    return { ...value, declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: first.result },
      members: [local(key), ...members, ...(withC ? [{ kind: 'association' as const, association: { investigram: { local: 'C' }, declaration: 'C' } }] : [])] }] };
  };
  const before = ledger.position;
  let earlier, peer;
  if (mode === 'direct') {
    const prior = submit(ledger, agentic(), [assessment('prior')], { invocation: seed.id });
    const { agent } = participant([input => {
      assert.match(JSON.stringify(input.responses), /three current node attributes/);
      return { kind: 'submit', contribution: { investigrams: [assessment('earlier')] } };
    }]);
    const execution = await conductDialog({ ledger, invocation: first.id, agent, operations: catalog,
      operation: { ...catalog['node-characterization']!, contract: bookAccountResults[2]! },
      store: new MemoryProgramRecordStore(), evidence: { lookup: () => undefined, query: () => assert.fail() }, check: async () => {} });
    assert.equal(execution.outcome.kind, 'accepted');
    earlier = execution.outcome.acceptance.productions[0]!.investigrams.earlier!;
    const { deliveries } = ledger.publicationInputs(earlier);
    const listing = deliveries.find(d => d.kind === 'scope' && d.scope.kind === 'book-object');
    assert.ok(listing?.kind === 'scope');
    assert.deepEqual([listing.scope, listing.purposes, listing.coverage?.capturedAt, listing.position],
      [{ ...target, role: 'any' }, ['support'], before + 1, before + 1]);
    assert.deepEqual(listing.listed.map(a => a.declaration), ['A', 'B', 'L1', 'L2']);
    assert.deepEqual(deliveries.flatMap(d => d.kind === 'item' && d.purposes.includes('support') ? [d.item.item] : []), ['A', 'B', 'L1']);
    assert.ok(deliveries.some(d => d.kind === 'association' && d.association.investigram === prior.investigram('prior') && d.purposes.includes('historical-review')));
  } else {
    const producer = ledger.begin({ producer: agentic(), invocation: survey.id });
    for (const member of members) producer.association(member.association);
    if (mode === 'collection') producer.inventory(target, 'current-only', {});
    const ids = ledger.accept([{ production: producer, contribution: { investigrams: [
      assessment('earlier'), account('peer', 'node-characterization', other.result)] } }], { intermediate: true }).productions[0]!.investigrams;
    earlier = ids.earlier!;
    peer = ids.peer!;
    producer.close('interrupted');
  }
  const address = { investigram: earlier, declaration: 'answer' };
  const reader = ledger.begin({ producer: agentic(), invocation: survey.id });
  reader.association(address);
  const later = ledger.begin({ producer: agentic(), invocation: ledger.invoke(survey.request, { fresh: true }).invocation.id });
  assert.throws(() => ledger.accept([{ production: later, contribution: { investigrams: [assignments[2]] } }], { intermediate: true }), /Select the tag-assignment/);
  const ids = ledger.accept([{ production: later, contribution: { investigrams: [assignments[2], assessment('later', true)] } }],
    { intermediate: true }).productions[0]!.investigrams;
  later.close('interrupted');
  const change = { investigram: ids.C!, declaration: 'C' };
  const expected = mode === 'selected' ? [] : [change];
  const status = ledger.status.association(address);
  assert.deepEqual(status.membership, []);
  assert.deepEqual(status.producing.map(c => c.change), expected);
  assert.ok(status.producing.every(c => c.routes.length === 1 && c.routes[0]!.kind === 'scope'));
  if (peer) assert.deepEqual(ledger.status.investigram(peer).producing.map(c => c.change), expected);
  assert.deepEqual(ledger.association(address).declaration.members.slice(1), members);
  assert.deepEqual(reader.pending().map(c => c.change), [...expected, { investigram: ids.later!, declaration: 'answer' }]);
});

test('an organizer learns its own establishment prospectively without clearing the earlier empty catalogue', () => {
  const { ledger } = setup(), invocation = ledger.invoke(question('organizer')).invocation;
  const entity = submit(ledger, agentic(), [{ key: 'seed', qualification: caveat, entities: [{ key: 'queue', entityKind: 'queue' }] }]).entity('queue');
  const producer = ledger.begin({ producer: agentic(), invocation: invocation.id });
  assert.equal(producer.catalogue(entity).total, 0);
  const publish = (key: string, intermediate: boolean) => ledger.accept([{ production: producer, contribution: { investigrams: [
    { key, qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: key } }] }] } }], { intermediate }).productions[0]!.investigrams[key]!;
  const before = publish('before', true);
  const established = ledger.accept([{ production: producer, contribution: { investigrams: [{ key: 'define', attributes: [
    { key: 'threading', entity, type: 'concern', label: 'Threading assumptions', meaning: 'How threads share access.' }] }] } }],
  { intermediate: true }).productions[0]!;
  const change = { informand: entity, attribute: established.attributes!.threading! };
  const after = publish('after', false);
  assert.deepEqual(ledger.status.investigram(before).producing.map(cause => cause.change), [change]);
  for (const id of [established.investigrams.define!, after]) {
    assert.deepEqual(ledger.status.investigram(id).producing, []);
    assert.deepEqual(ledger.publicationInputs(id).deliveries.map(d => d.kind), ['attribute-catalogue']);
  }
});
