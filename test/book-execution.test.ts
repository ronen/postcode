import assert from 'node:assert/strict';
import test from 'node:test';
import { bookAccountOperations, bookAccountResults } from '../src/lib/contributions/book-accounts.js';
import { contributionOperations as operations } from '../src/lib/contributions/operations.js';
import { contributionEvaluation } from '../src/lib/contributions/evaluation.js';
import { sessionLedger } from '../src/lib/contributions/modules.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { InvestigationUsage } from '../src/lib/investigation/usage.js';
import { UnauthorizedContribution } from '../src/lib/contributions/model.js';
import type { InvocationRequest, SubjectRef, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import { agentic, caveat, session } from './contribution-helpers.js';
import { ScriptedContributionAgent } from './contribution-agent.js';
import { assess } from './assessment-helpers.js';

const project: SubjectRef = { kind: 'scope', scope: 'configured-project' };
const question = (operation: string, subjects: readonly SubjectRef[] = [project], parameters = {}): InvocationRequest => ({ operation,
  subjects: subjects.map(subject => ({ role: null, subject })), parameters, context: [], resultContract: operations[operation]!.resultContracts![0]! });
const architecture = { summary: 'A controlled architectural account.', responsibilities: ['A worker owns admission.'], interactions: ['The caller supplies work.'], structuralContext: ['The worker is part of the project.'], uncertainties: ['Controlled fixture; no runtime observation.'] };
const rationale = { title: 'Two perspectives', summary: 'A present assessment of the retained organization.', decisions: ['Separate responsibilities from interactions.'], grounds: ['The two questions have distinct purposes.'], alternatives: ['A single combined page would hide the distinction.'], uncertainties: ['No historical motive is inferred.'] };
const local = (owner: string, item = 'account') => ({ kind: 'item' as const, item: { investigram: { local: owner }, item } });
const account = (key: string, type: string, result: string | { local: string }, explicit = false): SubmittedInvestigram => ({ key, qualification: caveat,
  items: [{ key: 'account', type, body: type === 'architectural-survey' ? architecture : type === 'organizing-focus' ? rationale : { summary: 'Situate this node.', grounds: ['Its question concerns interactions.'], uncertainties: ['Controlled fixture.'] }, ...(explicit ? { acceptanceContract: type, qualification: caveat } : {}) }],
  declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: result as never }, members: [local(key)], ...(explicit ? { acceptanceContract: type, qualification: caveat } : {}) }] });

function setup() {
  const store = new MemoryProgramRecordStore();
  const ledger = sessionLedger(store, session, operations);
  const survey = ledger.begin({ producer: agentic(), invocation: ledger.invoke(question('global-book-survey')).invocation.id });
  const brief = ledger.establishBrief(survey, 'How should readers distinguish responsibilities from interactions?');
  const page = ledger.establishAccountNode(survey, brief.maintainer!);
  const evidence = { lookup: () => undefined, query: () => { throw new Error('No source acquisition expected in this fixture'); } };
  return { store, ledger, survey, brief, page, evidence };
}

for (const operation of Object.values(bookAccountOperations)) test(operation.id + ' publishes independently, reuses, confirms and revises without a completed survey', async () => {
  const { store, ledger, survey, brief, page, evidence } = setup();
  const subjects: SubjectRef[] = operation.domain === 'architecture' ? [project] : operation.identity === 'explicit' ? [] : [{ kind: 'book-object', object: page.id }];
  const selected = operation.identity === 'explicit' ? { result: brief.maintainer! } : {};
  const request = question(operation.id, subjects);
  const contract = bookAccountResults.find(contract => operation.resultContracts!.includes(contract.id))!;
  const agent = new ScriptedContributionAgent([
    input => {
      if (input.request.fresh) {
        const prior = input.review!.assessment!;
        assert.ok(prior);
        if (!prior.previous) return { kind: 'submit', contribution: { investigrams: [], assessment: {
          previous: prior.id, acknowledged: true, values: prior.values.map(value => ({
            target: value.target, confirm: value.entries, reaffirm: 'Rechecked the same controlled question.' })),
        } } };
      }
      return { kind: 'tools', requests: [{ kind: 'book-object', object: page.id }] };
    },
    input => {
      assert.equal(input.responses[0]!.tool, operation.domain === 'architecture' ? 'unavailable' : 'contribution');
      const item = account('answer', operation.id, input.request.result);
      const framing = operation.identity === 'explicit' && !input.request.fresh ? [{
        key: 'framing', qualification: caveat, items: [{ key: 'account', type: 'prose', body: { text: 'Group accounts by question.' } }],
        declarations: [{ key: 'frame', operation: 'add', target: { kind: 'book-object', object: brief.informand, role: brief.key },
          members: [local('framing')] }],
      }] : [];
      return { kind: 'submit', contribution: { investigrams: [item, ...framing] } };
    },
  ], true);
  const evaluation = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), { agent, operations }, async () => {}, new AbortController().signal);
  const run = (fresh = false) => evaluation.evaluate(request, operation, contract, { subject: session, ...selected, fresh });
  const initial = await run();
  assert.equal(initial.attemptResult!.fulfillment!.status, 'fulfilled');
  const result = initial.result;
  const first = ledger.assessment(result)!;
  assert.equal(first.previous, null);
  const designation = ledger.designations(result)[0]!.address;
  const reused = await run();
  assert.equal(reused.reused, true);
  assert.equal(agent.inputs.length, 1);
  assert.equal(reused.result, result);
  const confirmed = await run(true);
  assert.equal(confirmed.execution!.outcome.kind, 'accepted');
  assert.equal(ledger.assessment(result)!.previous, first.id);
  assert.deepEqual(ledger.designations(result).map(entry => entry.address), [designation]);
  const revised = await run(true);
  assert.equal(revised.execution!.outcome.kind, 'accepted');
  assert.equal(ledger.designations(result).length, 1);
  assert.notDeepEqual(ledger.designations(result)[0]!.address, designation);
  assert.equal(ledger.association(designation).declaration.operation, 'add');
  assert.equal(ledger.assessments(result).length, 3);
  assert.equal((await run()).reused, true);
  assert.equal(agent.closes, 3);
  ledger.abandon(survey, 'Independent work completed');
  assert.equal(ledger.assessments(result).length, 3);
});

for (const name of ['global-book-survey', 'local-book-survey']) {
  for (const explicit of [true, false]) test(name + ' cannot supply other judgments, explicit contract ' + explicit, () => {
    const { ledger, brief, survey, page } = setup();
    const organizer = name === 'global-book-survey' ? survey : ledger.begin({ producer: agentic(),
      invocation: ledger.invoke(question(name, [{ kind: 'book-object', object: page.id }])).invocation.id });
    const architecture = ledger.registerInquiry(organizer, question('architectural-survey')).result.id;
    const characterization = ledger.attribute(page.id, 'description').maintainer!;
    for (const result of [brief.maintainer!, characterization, architecture]) {
      const operation = ledger.invocation(ledger.result(result).origin).request.operation;
      const item = account('proposal', operation, result, explicit);
      assert.throws(() => ledger.accept([{ production: organizer, contribution: { investigrams: [item],
        assessment: assess(organizer, [item], 'Review the complete proposal') } }]), UnauthorizedContribution);
      assert.equal(ledger.assessment(result), undefined);
      assert.equal(ledger.designations(result).length, 0);
    }
    assert.throws(() => ledger.accept([{ production: organizer, contribution: { investigrams: [] } }], { intermediate: true }), /final publication/);
    assert.throws(() => ledger.establishRelationship([page.id, page.id]), /unavailable/);
    assert.ok(ledger.result(architecture));
  });
}

test('identically described brief concerns are independent and survive failed publication', () => {
  const { ledger, brief, survey } = setup();
  const second = ledger.establishBrief(survey, brief.meaning);
  assert.notEqual(brief.key, second.key);
  assert.notEqual(brief.maintainer, second.maintainer);
  const focus = ledger.begin({ producer: agentic(), invocation: ledger.result(brief.maintainer!).origin });
  const item = account('attempt', 'organizing-focus', brief.maintainer!);
  assert.throws(() => ledger.accept([{ production: focus, contribution: { investigrams: [item],
    assessment: assess(focus, [item], 'Incomplete framing') } }]), /standing brief/);
  ledger.abandon(focus, 'Failed framing');
  ledger.abandon(survey, 'No coverage');
  assert.equal(ledger.questions('organizing-focus').length, 2);
  for (const definition of [brief, second]) assert.equal(ledger.assessment(definition.maintainer!), undefined);
});
