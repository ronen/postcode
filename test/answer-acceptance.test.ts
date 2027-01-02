import { InvalidContribution } from '../src/lib/contributions/model.js';
import assert from 'node:assert/strict';
import test from 'node:test';
import { performance } from 'node:perf_hooks';
import { conductDialog } from '../src/lib/contributions/dialog.js';
import { RequestBudget, sharedCeiling } from '../src/lib/investigation/request-budget.js';
import { ContentCatalog, identificationContract, proseContract } from '../src/lib/contributions/catalog.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import { SubmissionRepairs, SubmissionShortfall } from '../src/lib/contributions/partial-retention.js';
import { contributionEvaluation } from '../src/lib/contributions/evaluation.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { InvestigationUsage } from '../src/lib/investigation/usage.js';
import { ScriptedContributionAgent } from './contribution-agent.js';
import { produceAssessment as produce, observation as scope } from './contribution-helpers.js';
import { CommandInterrupted, SessionInvalidated } from '../src/lib/execution-errors.js';
import type { ResultContract } from '../src/lib/contributions/outcomes.js';
import type { QueryResultId, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import { agentic, caveat, derived, evidenceRecord, mechanical, session, submit, tableContract } from './contribution-helpers.js';

const contract: ResultContract = { id: 'table-answer', requirements: [{ kind: 'content', type: 'test-table', description: 'A table.' }] };
const investigations = (id: string) => Object.fromEntries(['assess', 'controlled'].map(name => [name, { ...scope, id: name, resultContracts: [id] }]));
const subjects = [{ role: null, subject: { kind: 'scope' as const, scope: 'configured-project' } }];
const fixture = () => {
  const ledger = new ContributionLedger({ session, investigations: investigations(contract.id), resultContract: id => id === contract.id ? contract : undefined,
    resolvesRecord: id => id === evidenceRecord, catalog: new ContentCatalog([proseContract, tableContract, identificationContract, {
      type: 'citation', method: 'test/citation@1', meaning: 'An exact association.',
      accept: (body, resolve) => ({ body: { use: resolve.association(body) }, content: [], entities: [], components: [] }),
    }]) });
  const { invocation, result } = ledger.invoke({ operation: 'assess', subjects, context: [], parameters: {}, resultContract: contract.id });
  return { ledger, result: result.id, request: { producer: agentic(), invocation: invocation.id, contract } };
};
const local = (owner: string, item: string) => ({ investigram: { local: owner }, item });
const observation = (key: string, result: QueryResultId, good = false): SubmittedInvestigram => ({ key, qualification: caveat,
  items: [{ key: 'finding', type: good ? 'test-table' : 'prose', body: good ? { rows: [] } : { text: key } }],
  declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result }, members: [{ kind: 'item', item: local(key, 'finding') }] }] });

test('submission repair publishes only the corrected submission and rejects all changes in a bad replacement', async () => {
  const { ledger, result, request } = fixture();
  const fixed = await produce(ledger, { ...request, repairs: 1 }, (_h, repair) => {
    assert.equal(ledger.investigrams().length, 0);
    return { investigrams: [observation(repair ? 'fixed' : 'first', result, !!repair)] };
  });
  assert.equal(fixed.kind, 'accepted');
  const [prior] = ledger.designations(result);
  const incomplete = observation('replace', result);
  const failed = await produce(ledger, request, () => ({ investigrams: [
    { ...observation('valid', result, true), declarations: [] },
    { ...incomplete, declarations: [{ ...incomplete.declarations![0], operation: 'supersede',
      displaces: [prior!.address], grounds: { text: 'Replacement attempted.' } }] },
  ] }));
  assert.equal(failed.kind, 'contract-shortfall');
  assert.deepEqual(ledger.designations(result, 'all').map(entry => entry.address), [prior!.address]);
  assert.equal(ledger.standing(prior!.address).state, 'standing');
  assert.deepEqual(failed.production.partial!.unapplied.map(use => use.declaration), ['answer']);
  assert.equal(failed.production.partial!.retained.length, 2);
});

test('an invalid or unauthorized last repair retains the most recent eligible submission and its knowledge boundary', async () => {
  for (const unauthorized of [false, true]) {
    const { ledger, result, request } = fixture();
    const seed = submit(ledger, mechanical(), [{ ...observation('seed', result, true), qualification: derived, declarations: [] }]);
    let turn = 0;
    const failed = await produce(ledger, { ...request, repairs: 2 }, handle => {
      assert.equal(ledger.investigrams().length, 1);
      if (++turn === 3) {
        handle.item(seed.item('seed', 'finding'));
        handle.supplied([evidenceRecord]);
        const owner = observation('last', result);
        return { investigrams: [unauthorized ? { ...owner, items: [{ ...owner.items![0], acceptanceContract: 'foreign' }] } : { ...owner, unexpected: true }] };
      }
      return { investigrams: [observation('eligible-' + turn, result)] };
    });
    assert.equal(failed.kind, 'invalid-submission');
    if (failed.kind === 'invalid-submission') assert.equal(failed.category, unauthorized ? 'authority' : undefined);
    const partial = failed.production.partial!;
    assert.deepEqual([partial.submission, partial.deliveries, partial.evidence, partial.retained.length], [2, 2, [], 1]);
    assert.ok(failed.production.deliveries.length > 0);
    assert.deepEqual(failed.production.evidence, [evidenceRecord]);
    const retained = partial.retained[0]!.investigram;
    const inputs = ledger.publicationInputs(retained);
    assert.deepEqual([inputs.deliveries.filter(d => !d.purposes.includes('historical-review')), inputs.evidence, ledger.status.investigram(retained).producing], [[], [], []]);
    assert.deepEqual(ledger.investigrams().map(owner => owner.key), ['seed', 'eligible-2']);
    assert.deepEqual(ledger.item(partial.retained[0]!).body, { text: 'eligible-2' });
  }
});

test('a mixed pool retains reference-closed content across producers and withholds proposed identities and declarations', () => {
  const { ledger, result, request } = fixture();
  const prior = submit(ledger, agentic(), [observation('standing', result, true)], { invocation: request.invocation }).use('standing', 'answer');
  const a = ledger.begin({ producer: agentic(), invocation: request.invocation });
  const b = ledger.begin({ producer: agentic(), invocation: ledger.invoke({ ...ledger.invocation(request.invocation).request, operation: 'controlled' }).invocation.id });
  const initial = ledger.establishments();
  const replacement = observation('a', result).declarations![0]!;
  assert.equal(replacement.operation, 'add');
  const first: SubmittedInvestigram = { ...observation('a', result),
    attributes: [{ key: 'naming', type: 'concern', label: 'name', meaning: 'Candidate name', entity: { local: 'new' } }], providerKey: 'stable-provider', entities: [{ key: 'new', entityKind: 'concept' }],
    items: [...observation('a', result).items!, { key: 'name', type: 'identification', referents: [{ local: 'new' }],
      body: { name: 'New', nameOrigin: 'assigned', designation: 'Candidate identity' } }],
    declarations: [{ ...replacement, operation: 'supersede', displaces: [prior], grounds: { text: 'Revision' } }, { key: 'identity', operation: 'add', target: { kind: 'entity', entity: { local: 'new' }, attribute: { local: 'naming' } },
      members: [{ kind: 'item', item: local('a', 'name') }] }] };
  const other = { key: 'b', qualification: caveat, items: [
    { key: 'supported', type: 'prose', body: { text: 'Independent.' }, support: [local('a', 'finding')] },
    { key: 'blocked', type: 'citation', body: { investigram: { local: 'a' }, declaration: 'identity' } },
    { key: 'transitive', type: 'prose', body: { text: 'Depends on the use.' }, support: [local('b', 'blocked')] },
    { key: 'prior', type: 'citation', body: prior },
  ] };
  assert.throws(() => ledger.accept([{ production: a, contribution: { investigrams: [first] } }, { production: b, contribution: { investigrams: [other] } }]), error => {
    assert.ok(error instanceof SubmissionShortfall);
    assert.equal(ledger.investigrams().length, 1);
    const repairs = new SubmissionRepairs(1);
    repairs.reject(error);
    assert.throws(() => ledger.accept([{ production: b, contribution: { investigrams: [{
      key: 'invalid', attributes: [{ key: 'wrong' }],
    }] } }]), invalid => {
      assert.ok(invalid instanceof InvalidContribution);
      const failure = repairs.reject(invalid);
      assert.equal(failure.kind, 'invalid-submission');
      repairs.finish(ledger, b, failure);
      return true;
    });
    assert.deepEqual(ledger.establishments(), initial);
    const two = ledger.production(b.id), one = ledger.production(a.id);
    assert.equal(two.id, b.id);
    assert.deepEqual(one!.partial!.excluded.map(e => e.address.item), ['name']);
    assert.deepEqual(two!.partial!.excluded.map(e => e.address.item), ['supported', 'blocked', 'transitive']);
    assert.deepEqual(two!.partial!.retained.map(e => e.item), ['prior']);
    assert.match(two.partial!.excluded[0]!.reason, /eligible evidence/);
    assert.deepEqual(ledger.item(two.partial!.retained[0]!).body, { use: prior });
    assert.equal(ledger.investigram(two.investigrams[0]!).production, b.id);
    assert.equal(ledger.established('stable-provider'), undefined);
    assert.deepEqual(ledger.entities(), []);
    return true;
  });
  const retried = submit(ledger, mechanical(), [{ ...observation('a', result, true), qualification: derived, declarations: [], providerKey: 'stable-provider' }]);
  assert.equal(ledger.established('stable-provider'), retried.investigram('a'));
});

test('invalidity and cancellation during repair forbid fallback retention', async () => {
  for (const stop of [new SessionInvalidated(), new CommandInterrupted()]) {
    const { ledger, result, request } = fixture(), controller = new AbortController();
    let invalidated = false;
    await assert.rejects(produce(ledger, { ...request, repairs: 1, signal: controller.signal,
      check: async () => { if (invalidated) throw stop; } }, (_handle, repair) => {
      if (repair) {
        if (stop instanceof SessionInvalidated) invalidated = true; else controller.abort(stop);
      }
      return { investigrams: [observation('proposal', result)] };
    }), error => error === stop);
    assert.deepEqual(ledger.investigrams(), []);
  }
});

for (const cause of ['deadline', 'invalidate', 'interrupt']) test('shared stop and repair fallback validation: ' + cause, async t => {
  const { ledger, result, request } = fixture(), controller = new AbortController();
  let now = 0, ended = false;
  t.mock.method(performance, 'now', () => now);
  const budget = new RequestBudget({ ...sharedCeiling, calls: cause === 'deadline' ? 2 : 1, milliseconds: 1000 });
  const agent = new ScriptedContributionAgent([
    () => ({ kind: 'submit', contribution: { investigrams: [{ ...observation('finding', result), qualification: caveat }] } }),
    () => { ended = true; return { kind: 'ended' }; },
  ]);
  const execution = conductDialog({ ledger, invocation: request.invocation, agent, budget, signal: controller.signal,
    operation: { id: 'assess', method: 'test/assess@1', objective: 'Assess the table.', contract },
    store: new MemoryProgramRecordStore(), evidence: { lookup: () => undefined, query: () => assert.fail('Unexpected evidence') },
    check: async () => {
      if (ended) now += 2000; // The deadline passes during validation of the fallback.
      if (budget.snapshot().stopped === 'calls') {
        if (cause === 'invalidate') throw new SessionInvalidated();
        controller.abort(new CommandInterrupted());
      }
    } });
  if (cause === 'deadline') {
    const { outcome, production } = await execution;
    assert.equal(budget.snapshot().stopped, 'milliseconds');
    assert.equal(outcome.kind, 'shared-stop');
    assert.equal(production.outcome.kind, 'incomplete');
    assert.equal(production.outcome.failure.kind, 'shared-stop');
    assert.equal(production.partial?.submission, 1);
    assert.deepEqual(ledger.item(production.partial.retained[0]!).body, { text: 'finding' });
  } else {
    await assert.rejects(execution, cause === 'invalidate' ? SessionInvalidated : CommandInterrupted);
    assert.deepEqual(ledger.investigrams(), []);
  }
  assert.deepEqual(ledger.designations(result, 'all'), []);
});

test('coverage alone withholds declarations and coverage plus authority never permits retention', async () => {
  const ledger = new ContributionLedger({ session, investigations: investigations(contract.id), catalog: new ContentCatalog([proseContract, tableContract]),
    resultContract: id => id === contract.id ? contract : undefined,
    coverage: (_owners, inquiries) => inquiries.map(inquiry => ({ result: inquiry.result, reason: 'Missing required assessment' })) });
  const { result, invocation } = ledger.invoke({ operation: 'controlled', subjects, parameters: {}, context: [], resultContract: contract.id });
  const request = { producer: agentic(), invocation: invocation.id };
  for (const good of [false, true]) {
    const owner = { ...observation('limited', result.id, good), qualification: caveat };
    const rejected = await produce(ledger, request, () => ({ investigrams: [owner, { ...owner, key: 'forbidden', qualification: derived }] }));
    assert.equal(rejected.kind, 'invalid-submission');
    assert.equal(rejected.production.partial, undefined);
    const short = await produce(ledger, request, () => ({ investigrams: [owner] }));
    assert.deepEqual(short.production.partial!.problems.map(p => p.kind), good ? ['coverage'] : ['fulfillment', 'coverage']);
    assert.deepEqual(ledger.designations(result.id, 'all'), []);
  }
});

function withheldOwner(result: QueryResultId): SubmittedInvestigram {
  const owner: SubmittedInvestigram = { key: 'new', qualification: caveat, entities: [{ key: 'e', entityKind: 'concept' }],
    items: [{ key: 'id', type: 'identification', referents: [{ local: 'e' }], body: { name: 'X', nameOrigin: 'assigned', designation: 'Candidate' } }],
    attributes: [{ key: 'name', entity: { local: 'e' }, type: 'concern', label: 'name', meaning: 'Identifying description', itemType: 'identification' }],
    declarations: [{ key: 'identifies', operation: 'add', target: { kind: 'entity', entity: { local: 'e' }, attribute: { local: 'name' } },
      members: [{ kind: 'item', item: local('new', 'id') }] }, { key: 'answer', operation: 'add', target: { kind: 'result', result },
      members: [{ kind: 'association', association: { investigram: { local: 'new' }, declaration: 'identifies' } }] }] };
  return owner;
}

test('an empty reference closure still records the terminal shortfall', async () => {
  const { ledger, result, request } = fixture();
  const failed = await produce(ledger, request, () => ({ investigrams: [withheldOwner(result)] }));
  assert.equal(failed.kind, 'contract-shortfall');
  assert.deepEqual(failed.production.partial!.retained, []);
  assert.equal(failed.production.partial!.excluded.length, 1);
  assert.deepEqual([ledger.investigrams(), ledger.entities(), ledger.designations(result, 'all')], [[], [], []]);
});

test('rebuilt evaluation reuses an empty shortfall and fresh work can supply a conforming answer', async () => {
  const { ledger, request } = fixture();
  const operation = { id: 'assess', maintenance: { answers: 'required' as const, dynamic: true }, audience: 'human-facing' as const, domain: 'architecture' as const, subject: 'project' as const,
    method: 'test/assess@1', objective: 'Assess the table.' };
  const invocation = ledger.invocation(request.invocation), usage = new InvestigationUsage();
  let complete = false;
  const step = () => ({ kind: 'submit' as const, contribution: { investigrams: [
    { ...(complete ? observation('done', invocation.result, true) : withheldOwner(invocation.result)), qualification: caveat }] } });
  const agent = new ScriptedContributionAgent([step, step], true);
  const run = (fresh: boolean) => contributionEvaluation(new MemoryProgramRecordStore(), ledger,
    { lookup: () => undefined, query: () => { throw new Error('Unexpected evidence request'); } }, usage, { agent },
    async () => {}, new AbortController().signal).evaluate(invocation.request, operation, contract, { subject: session, fresh });
  const first = await run(false), replay = await run(false);
  assert.equal(first.attemptResult!.outcome.kind, 'contract-shortfall');
  assert.deepEqual(first.attemptResult!.partial!.retained, []);
  assert.equal(replay.reused, true);
  assert.deepEqual(replay.attemptResult, first.attemptResult);
  assert.equal(agent.inputs.length, 1);
  complete = true;
  const fresh = await run(true);
  assert.equal(fresh.attemptResult!.fulfillment!.status, 'fulfilled');
  assert.equal(agent.inputs.length, 2);
  assert.deepEqual((await run(false)).attemptResult, fresh.attemptResult);
});

test('permitted limited, inconclusive, unable-to-answer and empty forms remain designatable', async () => {
  const forms: ResultContract = { id: 'bounded-assessment', requirements: [{ kind: 'content', type: 'test-table', description: 'A bounded assessment.',
    unmet: body => {
      const { rows } = body as { rows: string[] };
      return !rows.length || ['partial', 'inconclusive', 'unable-to-answer'].includes(rows[0]!) && rows.length > 1 ? null : 'Explain the limitation.';
    } }] };
  const ledger = new ContributionLedger({ session, investigations: investigations(forms.id), catalog: new ContentCatalog([tableContract]), resultContract: id => id === forms.id ? forms : undefined });
  const { result, invocation } = ledger.invoke({ operation: 'assess', subjects, parameters: {}, context: [], resultContract: forms.id });
  for (const rows of [[], ['partial', 'One scenario observed'], ['inconclusive', 'Conflicting observations'], ['unable-to-answer', 'Evidence unavailable']]) {
    const previous = ledger.designations(result.id);
    const original = observation('audit', result.id, true);
    const owner = previous.length ? { ...original, declarations: [{ ...original.declarations![0]!, operation: 'supersede' as const,
      displaces: [previous[0]!.address], grounds: { text: 'New evaluation' } }] } : original;
    const report = rows[0] === 'unable-to-answer' ? { inability: 'Evidence unavailable' } : null;
    const attempt = await produce(ledger, { producer: agentic(), invocation: invocation.id, contract: forms }, () => ({
      investigrams: [{ ...owner, items: [{ ...owner.items![0], body: { rows } }] }], report }));
    assert.equal(attempt.kind, 'accepted');
    if (attempt.kind !== 'accepted') assert.fail();
    assert.equal(attempt.fulfillment?.status, 'fulfilled');
    assert.equal(attempt.reportedInability, report?.inability ?? null);
  }
});

test('a service failure may preserve earlier eligible content and still permits an ordinary retry', async () => {
  const { ledger, request } = fixture(), invocation = ledger.invocation(request.invocation);
  const operation = { id: 'assess', maintenance: { answers: 'required' as const, dynamic: true }, audience: 'human-facing' as const, domain: 'architecture' as const, subject: 'project' as const,
    method: 'test/assess@1', objective: 'Assess the table.' };
  let recovered = false;
  const agent = new ScriptedContributionAgent([() => ({ kind: 'submit', contribution: { investigrams: [
    { ...observation('finding', invocation.result, recovered), qualification: caveat }] } }),
    () => ({ kind: 'communication-failure', code: 'service', diagnostic: 'Repair transport unavailable.' })], true);
  const evaluate = contributionEvaluation(new MemoryProgramRecordStore(), ledger, { lookup: () => undefined, query: () => { throw new Error('Unexpected evidence'); } },
    new InvestigationUsage(), { agent }, async () => {}, new AbortController().signal);
  const run = (fresh = false) => evaluate.evaluate(invocation.request, operation, contract, { subject: session, fresh });
  const failure = await run();
  assert.equal(failure.attemptResult!.outcome.kind, 'communication-failure');
  assert.equal(failure.attemptResult!.partial!.submission, 1);
  assert.equal(failure.attemptResult!.partial!.retained.length, 1);
  recovered = true;
  const success = await run();
  assert.equal(success.reused, false);
  assert.equal(success.attemptResult!.outcome.kind, 'accepted');
  const previous = agent.inputs[1]![0]!.responses.find(response => response.tool === 'prior-partial-content');
  assert.deepEqual(previous, { tool: 'prior-partial-content', items: failure.attemptResult!.partial!.retained, total: 1 });
  assert.equal(ledger.investigrams().length, 2);
  await run(true);
  assert.equal(agent.inputs[2]![0]!.responses.some(response => response.tool === 'prior-partial-content'), false);
});

test('transient failures before submission preserve the last partial listing until a reusable completion', async () => {
  const { ledger, request } = fixture(), invocation = ledger.invocation(request.invocation);
  const operation = { id: 'assess', maintenance: { answers: 'required' as const, dynamic: true }, audience: 'human-facing' as const, domain: 'architecture' as const, subject: 'project' as const,
    method: 'test/assess@1', objective: 'Assess the table.' };
  let phase: 'shortfall' | 'communication-failure' | 'configuration-unavailable' | 'invalid' = 'shortfall';
  const step = () => {
    if (phase === 'communication-failure' || phase === 'configuration-unavailable') return { kind: phase, code: 'offline', diagnostic: 'No submission.' };
    return { kind: 'submit' as const, contribution: { investigrams: phase === 'invalid' ? [{ key: 'empty' }] : [
      { ...observation('partial', invocation.result), qualification: caveat }] } };
  };
  const agent = new ScriptedContributionAgent([step, step], true);
  const evaluation = contributionEvaluation(new MemoryProgramRecordStore(), ledger, { lookup: () => undefined, query: () => { throw new Error('Unexpected evidence'); } },
    new InvestigationUsage(), { agent }, async () => {}, new AbortController().signal);
  const run = (fresh: boolean) => evaluation.evaluate(invocation.request, operation, contract, { subject: session, fresh });
  const listing = () => agent.inputs.at(-1)![0]!.responses.find(response => response.tool === 'prior-partial-content');
  const first = await run(false);
  assert.equal(first.attemptResult!.outcome.kind, 'contract-shortfall');
  const retained = first.attemptResult!.partial!.retained;
  assert.equal(retained.length, 1);
  for (const failure of ['communication-failure', 'configuration-unavailable'] as const) {
    phase = failure;
    const retry = await run(true);
    assert.equal(retry.attemptResult!.outcome.kind, failure);
    assert.equal(retry.attemptResult!.partial, undefined);
    assert.deepEqual(listing(), { tool: 'prior-partial-content', items: retained, total: 1 });
  }
  phase = 'invalid';
  assert.equal((await run(true)).attemptResult!.outcome.kind, 'invalid-submission');
  assert.deepEqual(listing(), { tool: 'prior-partial-content', items: retained, total: 1 });
  await run(true);
  assert.equal(listing(), undefined);
});
