import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { investigationBounds, operationBounds, organizingBounds } from '../src/lib/investigation/bounds.js';
import { selectContributionAnswer } from '../src/lib/contributions/answers.js';
import { bookAccess } from '../src/lib/application/book.js';
import { openApplication } from '../src/lib/application/index.js';
import { surveyContract } from '../src/lib/contributions/book-organizing.js';
import { bookAccountResults } from '../src/lib/contributions/book-accounts.js';
import type { Attribute } from '../src/lib/contributions/attributes.js';
import { binding } from '../src/lib/contributions/assessment.js';
import { conductDialog } from '../src/lib/contributions/dialog.js';
import type { DialogAgent, DialogInput, DialogReply } from '../src/lib/contributions/dialog.js';
import { operations, project, request } from './maintained-contracts.js';
import type { SubmittedInvestigram, BookRole } from '../src/lib/contributions/model.js';
import { UnauthorizedContribution, InvalidAcquisition } from '../src/lib/contributions/model.js';
import { sessionLedger, moduleEntity } from '../src/lib/contributions/modules.js';
import { assess } from './assessment-helpers.js';
import { agentic, caveat } from './contribution-helpers.js';
import { discover } from './helpers.js';
import { temporaryDirectory } from './temporary-directory.js';

const source = path.resolve('fixtures/module-investigation-assessment');
const member = (item: string) => ({ kind: 'item' as const, item: { investigram: { local: 'work' }, item } });
const grounds = { text: 'This assessment covers the controlled counter fixture.' };

test('application survey recovers progress after interruption and repairs missing review obligations without interim publication', async t => {
  const root = temporaryDirectory(t, 'postcode-maintenance-');
  cpSync(source, root, { recursive: true });
  execFileSync('git', ['init', '--quiet', root]);
  const inputs: DialogInput[] = [];
  let run = 0;
  const agent: DialogAgent = { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' },
    open() {
      const attempt = ++run;
      let turn = 0;
      let definitions: readonly Attribute[] = [];
      return { close() {}, async exchange(input): Promise<DialogReply> {
        inputs.push(input);
        if (input.review) definitions = input.review.definitions;
        if (input.request.operation === 'organizing-focus') {
          if (!turn++) return { kind: 'tools', requests: [{ kind: 'evaluate', fresh: true,
            request: { operation: 'organizing-focus', result: input.request.result, subjects: [] } }] };
          return { kind: 'ended' };
        }
        if (attempt === 1) {
          if (turn === 1) {
            turn++;
            const established = input.responses.find(response => response.tool === 'contribution' && response.kind === 'establish-brief');
            if (established?.tool !== 'contribution') return { kind: 'ended' };
            const focus = (established.value as Attribute).maintainer;
            return { kind: 'tools', requests: [
              { kind: 'evaluate', advice: { target: binding(established.value as Attribute), grounds: 'Check lifetime as well as ownership.' },
                request: { operation: 'organizing-focus', result: focus, subjects: [] } }] };
          }
          if (turn++) return { kind: 'ended' };
          const orientation = input.responses.find(value => value.tool === 'evidence');
          const acquisition = orientation?.acquisitions?.find(value => value.kind === 'program-evidence')?.index;
          assert.ok(acquisition !== undefined);
          return { kind: 'tools', requests: [
            { kind: 'establish-brief', description: 'Isolation of mutable state in the counter' },
            { kind: 'establish-brief', description: 'Ownership of counter initialization' },
            { kind: 'execution-report', report: { kind: 'work-note', text: 'Start with the counter.' } },
            { kind: 'execution-report', report: { kind: 'source-relevance', acquisition, explanation: 'Project orientation identifies candidate modules.' } },
            { kind: 'execution-report', report: { kind: 'book-survey', territory: 'Project modules', perspectives: ['Isolation'],
              limitations: ['No runtime traces.'], acquisitions: [acquisition] } },
            { kind: 'register-inquiry', request: { operation: 'guide', subjects: [project] } },
          ] };
        }
        const assessment = { previous: null, acknowledged: true, values: turn++ ? definitions.map(definition => ({
          target: binding(definition), scope: 'Project', grounds: 'Only the module inventory was examined.', limitations: ['No runtime traces.'], confirm: [],
        })) : [] };
        return { kind: 'submit', contribution: { assessment, investigrams: [{ key: 'work', qualification: caveat,
          items: [{ key: 'coverage', type: 'book-survey-coverage', body: { coverage: 'Examined module inventory.',
            limitations: ['No runtime traces.'], unresolvedLeads: ['State isolation'], stoppingReason: 'Limited orientation trial.' } }],
          declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result }, members: [member('coverage')], grounds }] }] } };
      } };
    } };
  const opened = await openApplication({ configPath: path.join(root, 'tsconfig.json') }, { investigation: { agent } },
    { lenses: {}, operations, evaluationRepertoires: { 'global-book-survey': ['organizing-focus'], 'organizing-focus': ['organizing-focus'] },
      repertoire: [{ operation: 'guide', implementation: 'dialog' }] });
  assert.equal(opened.status, 'opened');
  const { session } = opened;
  try {
    await session.execute({ kind: 'global-book-survey' });
    assert.ok(inputs.length >= 2);
    const registered = inputs[1]!.responses;
    assert.deepEqual(registered.map(entry => entry.tool === 'contribution' ? entry.kind : entry.tool),
      ['establish-brief', 'establish-brief', 'execution-report', 'execution-report', 'execution-report', 'register-inquiry']);
    const briefs = registered.slice(0, 2).map(response => {
      assert.equal(response.tool, 'contribution');
      assert.equal(response.acquisitions![0]!.kind, 'definition');
      return { inquiry: (response.value as Attribute).maintainer, index: response.acquisitions![0]!.index };
    });
    assert.notEqual(briefs[0]!.inquiry, briefs[1]!.inquiry);
    assert.notEqual(briefs[0]!.index, briefs[1]!.index);
    const nested = inputs.filter(input => input.request.operation === 'organizing-focus');
    assert.equal(nested.length, 2, JSON.stringify(inputs.at(-1)?.responses).slice(0, 600));
    assert.equal(nested[0]!.review!.definitions.length, 2);
    assert.equal(nested[0]!.review!.advisories[0]!.grounds, 'Check lifetime as well as ownership.');
    assert.equal(nested[1]!.review, undefined);
    const refusal = nested[1]!.responses[0]!;
    assert.equal(refusal.tool, 'evaluation');
    assert.equal(refusal.report.disposition, 'declined');
    assert.equal(refusal.report.reason, 'active-chain');
    const start = inputs.length;
    const result = await session.execute({ kind: 'global-book-survey', fresh: true });
    const startup = inputs[start]!;
    assert.equal(startup.review!.assessment, null);
    const reports = startup.responses.find(value => value.tool === 'contribution' && value.kind === 'reports');
    assert.ok(reports?.tool === 'contribution');
    assert.deepEqual((reports.value as { entries: { kind: string }[] }).entries.map(report => report.kind),
      ['book-survey']);
    const orientation = inputs[0]!.responses.find(value => value.tool === 'evidence')!.acquisitions![0]!;
    const history = (reports.value as { entries: { acquisition?: number; acquisitions?: number[] }[] }).entries;
    assert.deepEqual(history[0]!.acquisitions, [orientation.index]);
    assert.equal(inputs[start + 1]!.review, undefined);
    assert.equal(inputs[start + 1]!.responses[0]!.tool, 'invalid-submission');
    assert.equal(result.kind, 'answer');
    assert.equal(run, 3);
    const costs = session.usage(), work = session.work();
    const inspected = await session.book.inquiry(startup.request.result);
    assert.equal(inspected.settlement.status, 'settled');
    assert.equal(inspected.assessments.length, 1);
    assert.deepEqual(inspected.reports.entries.map(report => report.kind), ['work-note', 'source-relevance', 'book-survey']);
    assert.equal(inspected.attempts.length, 2);
    assert.deepEqual(inspected.assessments[0]!.values[0]!.entries, inspected.settlement.basis[0]!.assessment!.values[0]!.entries);
    const pending = await session.book.inquiry(nested[0]!.request.result);
    assert.equal(pending.advice.entries[0]!.disposition, null);
    assert.deepEqual(pending.settlement.routes[0]!.path, [pending.settlement.inquiry]);
    assert.deepEqual(session.usage(), costs);
    assert.deepEqual(session.work(), work);
  } finally { await session.close(); }
});

for (const branch of ['reciprocal-change', 'reciprocal-reject', 'logging', 'recovery', 'definition', 'direct', 'advice', 'bundled-tag', 'placement', 'preview', 'excerpt']) test('survey chain renews eligible selections after ' + branch, async () => {
  const contracts = branch === 'placement' ? { ...operations, guide: { ...operations.guide!, domain: 'book' as const, placementAdvice: true as const } } : operations;
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, contracts));
  const ledger = sessionLedger(store, evaluation.session);
  const entity = moduleEntity(store, evaluation.modules[0]!)!;
  const survey = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('global-book-survey')).invocation.id });
  const brief = ledger.establishBrief(survey, 'How should readers find isolation boundaries?');
  const focus = brief.maintainer!;
  const page = ledger.registerInquiry(survey, request('guide')).node!;
  const node = ledger.attribute(page.id, 'tag-assignment').maintainer!;
  const author = ledger.registerInquiry(survey, request('architectural-survey')).result.id;
  const begin = (result: typeof focus) => ledger.begin({ producer: agentic(), invocation: ledger.result(result).origin });
  const answer = (result: typeof focus) => ({ key: 'answer', operation: 'add' as const,
    target: { kind: 'result' as const, result }, members: [member('answer')], grounds });
  for (const target of [focus, node]) {
    assert.equal(ledger.assessment(target), undefined);
    assert.throws(() => ledger.accept([{ production: survey, contribution: { investigrams: [{ key: 'work', qualification: caveat,
      items: [{ key: 'answer', type: 'prose', body: { text: 'Premature judgment' } }], declarations: [answer(target)] }] } }]), UnauthorizedContribution);
  }
  const a = begin(author);
  const catalogue = a.catalogue(entity);
  assert.ok(catalogue);
  const account: SubmittedInvestigram = { key: 'work', qualification: caveat,
    attributes: [{ key: 'account', entity, type: 'concern', label: 'Isolation', meaning: 'What state is shared?' }],
    items: [{ key: 'answer', type: 'architectural-survey', body: { summary: 'No recovery policy attribute is visible.',
      responsibilities: ['Counter state'], interactions: ['Increment'], structuralContext: ['Project modules'], uncertainties: ['Runtime recovery'] } }],
    declarations: [{ key: 'a0', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'account' } }, members: [member('answer')], grounds }, answer(author)] };
  const publish = (production: typeof a, work: SubmittedInvestigram) => ledger.accept([{ production, contribution: {
    investigrams: [work], assessment: assess(production, [work], grounds.text) } }]).productions[0]!.investigrams.work!;
  const a0 = { investigram: publish(a, account), declaration: 'a0' };
  const f = begin(focus);
  f.forPurposes([branch === 'direct' ? 'support' : 'guidance'], () => f.catalogue(entity));
  const acquired = ledger.acquireAssessment(f, a0, 'support');
  const citation = acquired.entries[0]!.content[0]!.address;
  const family: SubmittedInvestigram = { key: 'work', qualification: caveat, bookObjects: [{ key: 'isolation', kind: 'book-tag' }],
    referents: [{ kind: 'book-object', object: { local: 'isolation' } }],
    items: [{ key: 'brief', type: 'prose', body: { text: 'Group accounts of isolated state.' } },
      { key: 'answer', type: 'organizing-focus', body: { title: 'Isolation', summary: 'Guide readers to state boundaries.',
        decisions: ['Identify isolation'], grounds: ['The project separates state.'], alternatives: ['Group by file.'], uncertainties: ['Runtime isolation'] } },
      { key: 'definition', type: 'book-description', body: { name: 'Isolation', description: 'State kept private to a component.' } }],
    declarations: [{ key: 'brief', operation: 'add', target: { kind: 'book-object', object: brief.informand as typeof page.id, role: brief.key as BookRole },
      members: [member('brief')], grounds }, { key: 'definition', operation: 'add', target: { kind: 'book-object', object: { local: 'isolation' }, role: 'description' },
      members: [member('definition')], grounds: { text: 'The account identifies the relevant boundary.', support: [citation] } },
      { ...answer(focus), ...(branch === 'direct' ? { interpretations: ['ownership', 'lifetime'].map(key =>
        ({ key, members: [member('answer')], grounds: 'Explain ' + key, limitations: [] })) } : {}) }] };
  const definition = { investigram: publish(f, family), declaration: 'definition' };
  const target = ledger.association(definition).declaration.target;
  assert.equal(target.kind, 'book-object');
  assert.deepEqual(ledger.investigram(definition.investigram).referents, [{ kind: 'book-object', object: target.object }]);
  assert.equal(ledger.designations(focus)[0]!.declaration.members.length, 2);
  if (branch === 'direct') {
    const { address, declaration } = ledger.designations(focus)[0]!;
    const link = { investigram: definition.investigram, declaration: 'brief' };
    for (const interpretation of ['ownership', 'lifetime']) {
      const selected = survey.forPurposes(['guidance'], () => survey.association(address, { interpretation }));
      assert.deepEqual(selected.undeliveredMembers, [link]);
      assert.deepEqual(selected.declaration.members, declaration.members);
      assert.deepEqual(selected.declaration.interpretations![0]!.members, declaration.members);
    }
  }
  assert.throws(() => ledger.acquireAssessment(survey, definition, 'support'), InvalidAcquisition);
  if (branch === 'advice') {
    const prior = ledger.assessment(focus)!;
    const lookup = await conductDialog({ ledger, store, invocation: ledger.result(focus).origin, check: async () => {},
      operation: { ...operations['organizing-focus']!, contract: bookAccountResults[1]! },
      evidence: { lookup: id => store.lookup(id), query() { throw new Error('Unexpected query'); } },
      agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
        open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
          if (input.review) return { kind: 'tools', requests: [
            { kind: 'support-discovery', scope: { kind: 'nodes-by-tag', tag: target.object } },
            { kind: 'support-discovery', scope: { kind: 'relationships', endpoint: page.id } },
            { kind: 'assessment', target: a0 },
          ] };
          for (const response of input.responses.slice(0, 2)) {
            assert.equal(response.tool, 'contribution');
            assert.deepEqual(response.purposes, ['guidance']);
          }
          return { kind: 'submit', contribution: { investigrams: [], assessment: { previous: prior.id, acknowledged: true,
            values: prior.values.map(value => ({ target: value.target, confirm: value.entries, reaffirm: grounds.text })) } } };
        } }) } });
    assert.equal(lookup.outcome.kind, 'accepted');
    assert.deepEqual(lookup.production.deliveries.flatMap(value => value.kind === 'discovery-scope' ? value.purposes : []),
      ['guidance', 'guidance']);
  }
  const n = begin(node);
  n.forPurposes(['guidance'], () => n.catalogue(entity));
  if (branch === 'definition') assert.equal(n.discoverScope({ kind: 'family-tags', focus }).total, 1);
  ledger.acquireAssessment(n, definition, 'support');
  const firstPlacement = publish(n, { key: 'work', qualification: caveat, items: [
    { key: 'placement', type: 'book-tag-assignment', body: { tag: target.object, definitions: [definition] } },
    { key: 'answer', type: 'node-characterization', body: { summary: 'The page explains isolation.' + (branch === 'excerpt' ? 'x'.repeat(71_600) : ''), grounds: ['Selected the isolation definition.'], uncertainties: ['Prospective page.'] } }],
    declarations: [{ key: 'place', operation: 'add', target: { kind: 'book-object', object: page.id, role: 'tag-assignment' },
      members: [member('placement')], grounds }, branch === 'placement' ? answer(node) : { ...answer(node), members: [member('answer'),
        { kind: 'association', association: { investigram: { local: 'work' }, declaration: 'place' } }] }] });
  assert.equal(ledger.entries(entity, ledger.entryAttribute(a0).key).length, 1);
  assert.equal(ledger.associations({ kind: 'book-object', object: page.id, role: 'tag-assignment' }, 'current').length, 1);
  assert.equal(ledger.designations(page.result).length, 0);
  assert.equal(new Set([author, focus, node].map(id => ledger.assessment(id)!.production)).size, 3);
  const inspect = () => ledger.settlement(node);
  const select = () => selectContributionAnswer(store, ledger, { lens: 'trial', subject: node, result: node,
    contract: bookAccountResults[2]!, parameters: {} });
  const captured = select();
  const original = inspect();
  assert.equal(original.status, 'settled');
  if (branch === 'preview' || branch === 'excerpt') {
    const local = ledger.invoke({ ...request('local-book-survey'),
      subjects: [{ role: null, subject: { kind: 'book-object', object: page.id } }] }).invocation;
    const entry = ledger.designations(node)[0]!.address;
    let turn = 0;
    const execution = await conductDialog({ ledger, store, invocation: local.id, check: async () => {},
      operation: { ...operations['local-book-survey']!, contract: surveyContract },
      evidence: { lookup: id => store.lookup(id), query() { throw new Error('Unexpected query'); } },
      agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
        open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
          if (branch === 'excerpt') {
            turn++;
            if (turn === 1) return { kind: 'tools', requests: [{ kind: 'assessment', target: entry }] };
            const response = input.responses[0]!;
            if (turn === 2) {
              assert.equal(response.tool, 'unavailable');
              return { kind: 'tools', requests: [{ kind: 'entry', entry },
                { kind: 'member', entry, item: { investigram: firstPlacement, item: 'answer' }, excerptCharacters: 3500 }] };
            }
            if (turn === 3) {
              assert.equal(input.responses.length, 2);
              for (const read of input.responses) {
                assert.equal(read.tool, 'contribution');
                assert.deepEqual(read.purposes, ['guidance']);
              }
              return { kind: 'tools', requests: [{ kind: 'advise', advice: { target: entry, grounds: 'Qualify the opening claim.' } }] };
            }
            assert.equal(response.tool, 'contribution');
            assert.equal(response.kind, 'advise');
            return { kind: 'ended' };
          }
          if (input.review) {
            const preview = input.responses.find(value => value.tool === 'contribution' && value.kind === 'assessment');
            assert.ok(preview?.tool === 'contribution');
            assert.deepEqual(preview.purposes, ['guidance']);
            const { entries } = preview.value as ReturnType<typeof ledger.acquireAssessment>;
            assert.deepEqual(entries[0]!.address, entry);
            return { kind: 'tools', requests: [{ kind: 'advise', advice: { target: entries[0]!.address, grounds: 'Check placement.' } }] };
          }
          assert.equal(input.responses[0]!.tool, 'contribution');
          return { kind: 'ended' };
        } }) } });
    const { advisory } = ledger.advisoryHistory(node, 'book').entries[0]!;
    assert.equal(advisory.production, execution.production.id);
    assert.equal(advisory.assessment, ledger.assessment(node)!.id);
    if (branch === 'excerpt') assert.equal(advisory.receipt!.excerpts[0]!.text.length, 3500);
    assert.deepEqual(advisory.receipt!.omittedMembers, [{ entry, member: { kind: 'association',
      association: { investigram: firstPlacement, declaration: 'place' } } }]);
    ledger.abandon(survey, 'Preview checked');
    return;
  }
  if (branch === 'placement') {
    const notices = () => ledger.advisoryHistory(page.result, 'book').entries;
    const first = { investigram: firstPlacement, declaration: 'place' };
    const tag = ledger.bookObject(target.object);
    assert.equal(tag.kind, 'book-tag');
    const lookup = { kind: 'nodes-by-tag', tag: tag.id } as const;
    const found = survey.discoverScope(lookup);
    assert.equal(found.complete, true);
    assert.equal(found.total, 1);
    assert.deepEqual(found.placementCoverage!.unassessed, []);
    const placement = found.entries[0]!.assignmentDetails![0]!;
    assert.deepEqual(placement.address, first);
    assert.equal(placement.maintainer, node);
    assert.equal(placement.assessment, ledger.assessment(node)!.id);
    assert.equal(placement.production, n.id);
    assert.equal(placement.status, 'settled');
    assert.deepEqual(placement.qualification, ledger.investigram(firstPlacement).qualification);
    assert.deepEqual(placement.entryQualification, ledger.association(first).declaration.qualification);
    assert.deepEqual(placement.itemQualification, ledger.item({ investigram: firstPlacement, item: 'placement' }).qualification);
    assert.deepEqual(notices().map(entry => entry.advisory.event!.change), [first]);
    const composer = begin(page.result);
    const reply: SubmittedInvestigram = { key: 'work', qualification: caveat, items: [
      { key: 'answer', type: 'prose', body: { text: 'Explain the counter and its state.' } }], declarations: [answer(page.result)] };
    const assessment = assess(composer, [reply], grounds.text);
    ledger.accept([{ production: composer, contribution: { investigrams: [reply], assessment: { ...assessment,
      responses: [{ advisory: notices()[0]!.advisory.id, outcome: 'accept', reason: 'Explain counter isolation.' }] } } }]);
    const prior = ledger.assessment(page.result)!;
    const repeat = begin(node);
    assert.equal(survey.discoverScope(lookup).entries[0]!.assignmentDetails![0]!.status, 'unsettled');
    assert.equal(placement.status, 'settled');
    ledger.acquireAssessment(repeat, definition, 'support');
    const second = { investigram: publish(repeat, { key: 'work', qualification: caveat,
      items: [{ key: 'placement', type: 'book-tag-assignment', body: { tag: target.object, definitions: [definition] } }],
      declarations: [{ key: 'place', operation: 'supersede', target: { kind: 'book-object', object: page.id, role: 'tag-assignment' },
        displaces: [first], members: [member('placement')], grounds: { text: 'Limit the assignment to counter initialization.' } }] }), declaration: 'place' };
    const remove = begin(node);
    const last = { investigram: publish(remove, { key: 'work', qualification: caveat,
      declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [second], grounds }] }), declaration: 'withdraw' };
    assert.deepEqual(notices().map(entry => entry.advisory.event!.change), [first, second, last]);
    const empty = survey.discoverScope(lookup);
    assert.equal(empty.total, 0);
    assert.equal(empty.complete, true);
    assert.deepEqual(empty.placementCoverage!.unassessed, []);
    assert.deepEqual(notices().map(entry => entry.advisory.assessment), [null, prior.id, prior.id]);
    assert.deepEqual(notices().map(entry => entry.disposition?.outcome ?? null), ['accept', null, null]);
    assert.deepEqual(ledger.settlement(page.result).local, notices().slice(1).map(entry => ({ kind: 'advisory', advisory: entry.advisory.id })));
    ledger.abandon(survey, 'Finished placement checks.');
    return;
  }
  assert.equal(ledger.advisoryHistory(page.result, 'book').entries.length, 0);
  if (branch.startsWith('reciprocal-')) {
    const changing = branch === 'reciprocal-change';
    const sender = begin(node);
    ledger.acquireAssessment(sender, definition, 'support');
    ledger.acquireAssessment(sender, a0, 'support');
    const { advisory } = ledger.advise(sender, { target: definition,
      grounds: changing ? 'A caller can use private state through the counter. Distinguish direct ownership from access.'
        : 'Should any caller using the counter count as the owner of its private state?' });
    assert.throws(() => ledger.checkSupport(sender), InvalidAcquisition);
    ledger.abandon(sender, 'The definition requires review');
    assert.deepEqual(inspect().routes, [{ origin: focus, path: [node, focus] }]);
    assert.equal(ledger.settlement(author).status, 'settled');
    const reviewer = begin(focus);
    ledger.acquireAssessment(reviewer, a0, 'support');
    const revision: SubmittedInvestigram[] = changing ? [{ key: 'work', qualification: caveat,
      items: [{ key: 'new', type: 'book-description', body: { name: 'Isolation',
        description: 'Locally owned private state. A caller using the counter does not thereby own its state.' } }],
      declarations: [{ key: 'revision', operation: 'supersede', displaces: [definition], target,
        members: [member('new')], grounds: { ...grounds, support: [citation] } }] }] : [];
    const responses = [{ advisory: advisory.id, outcome: changing ? 'accept' : 'reject',
      reason: changing ? 'Explicitly exclude callers.' : 'The definition already requires private state in the component itself.' }];
    const reviewed = ledger.accept([{ production: reviewer, contribution: { investigrams: revision, assessment: {
      ...assess(reviewer, revision, grounds.text), responses } } }]).productions[0]!;
    const current = changing ? { investigram: reviewed.investigrams.work!, declaration: 'revision' } : definition;
    assert.equal(inspect().status, changing ? 'unsettled' : 'settled');
    assert.equal(ledger.assessments(node).length, 1);
    assert.equal(ledger.assessment(focus)!.support[0]!.inquiry, author);
    const back = begin(node);
    ledger.acquireAssessment(back, current, 'support');
    const replacements: SubmittedInvestigram[] = changing ? [{ key: 'work', qualification: caveat,
      items: [{ key: 'placement', type: 'book-tag-assignment', body: { tag: target.object, definitions: [current] } },
        { key: 'answer', type: 'node-characterization', body: { summary: 'The counter owns the private state.',
          grounds: ['The distinction now explicitly excludes callers.'], uncertainties: ['Prospective page.'] } }],
      declarations: [{ key: 'place', operation: 'supersede', displaces: [{ investigram: firstPlacement, declaration: 'place' }],
        target: { kind: 'book-object', object: page.id, role: 'tag-assignment' }, members: [member('placement')], grounds },
        { ...answer(node), operation: 'supersede', displaces: [{ investigram: firstPlacement, declaration: 'answer' }] }] }] : [];
    ledger.accept([{ production: back, contribution: { investigrams: replacements,
      assessment: assess(back, replacements, 'The counter itself owns private state.') } }]);
    assert.equal(inspect().status, 'settled');
    assert.equal(ledger.standing({ investigram: firstPlacement, declaration: 'place' }).state, changing ? 'displaced' : 'standing');
    assert.equal(ledger.advisoryHistory(focus, 'book').entries[0]!.disposition!.outcome, responses[0]!.outcome);
    ledger.abandon(survey, 'Returned to the node explicitly');
    return;
  }
  if (branch === 'bundled-tag') {
    const revision = begin(focus);
    ledger.acquireAssessment(revision, a0, 'support');
    const assignment = binding(ledger.attribute(page.id, 'tag-assignment'));
    const tag: SubmittedInvestigram = { key: 'work', qualification: caveat, bookObjects: [{ key: 'shared', kind: 'book-tag' }],
      items: [{ key: 'definition', type: 'book-description', body: { name: 'Sharing', description: 'State visible across components.' } }],
      declarations: [{ key: 'definition', operation: 'add', target: { kind: 'book-object', object: { local: 'shared' }, role: 'description' },
        members: [member('definition')], grounds }] };
    const advice = [{ target: assignment, tag: { local: 'shared' }, grounds: 'Consider how visible state affects the isolation guide.' }];
    const revise = (investigrams: SubmittedInvestigram[], incomplete = false) => {
      const assessment = assess(revision, investigrams, grounds.text);
      return ledger.accept([{ production: revision, contribution: { investigrams, advice,
        assessment: incomplete ? { ...assessment, values: [] } : assessment } }]);
    };
    assert.throws(() => revise([tag]), /Acquire the advisory target/);
    ledger.acquireAssessment(revision, assignment, 'guidance');
    assert.throws(() => revise([tag], true));
    assert.throws(() => revise([]), /Unknown local book-object/);
    assert.equal(ledger.advisoryHistory(node, 'book').entries.length, 0);
    assert.equal(ledger.bookObjects().filter(value => value.kind === 'book-tag').length, 1);
    const result = revise([tag]).productions[0]!;
    const history = ledger.advisoryHistory(node, 'book').entries;
    assert.equal(history.length, 1);
    assert.equal(history[0]!.advisory.tag, result.bookObjects.shared);
    assert.equal(history[0]!.advisory.origin, 'publication');
    assert.equal(history[0]!.advisory.production, revision.id);
    assert.equal(history[0]!.advisory.inquiry, focus);
    assert.deepEqual(inspect().local, [{ kind: 'advisory', advisory: history[0]!.advisory.id }]);
    ledger.abandon(survey, 'Joint publication checked');
    return;
  }
  if (branch === 'advice') {
    const y = binding(brief);
    ledger.acquireAssessment(survey, y, 'guidance');
    const objection = ledger.advise(survey, { target: y, grounds: 'Does the brief include recovery?' }).advisory;
    assert.deepEqual(inspect().routes, [{ origin: focus, path: [node, focus] }]);
    const placement = binding(ledger.attribute(page.id, 'tag-assignment'));
    ledger.acquireAssessment(survey, placement, 'guidance');
    const other = ledger.advise(survey, { target: placement, grounds: 'Check whether the guide covers lifetime.' }).advisory;
    const next = begin(focus);
    ledger.acquireAssessment(next, a0, 'support');
    const responses = [{ advisory: objection.id, outcome: 'reject', reason: 'The brief covers isolation alone.' }];
    ledger.accept([{ production: next, contribution: { investigrams: [], assessment: { ...assess(next, [], grounds.text), responses } } }]);
    assert.equal(ledger.settlement(focus).status, 'settled');
    assert.deepEqual(inspect().local, [{ kind: 'advisory', advisory: other.id }]);
    assert.deepEqual(inspect().routes, [{ origin: node, path: [node] }]);
    assert.equal(inspect().basis[0]!.inputs[0]!.applicable, ledger.assessment(focus)!.id);
    ledger.abandon(survey, 'Disclosed both concerns');
    return;
  }
  const producer = ledger.invoke({ ...request('architectural-survey'),
    subjects: [{ role: null, subject: { kind: 'entity', entity } }] }).result.id;
  assert.notEqual(producer, author);
  const independent = begin(producer);
  independent.catalogue(entity);
  assert.throws(() => publish(independent, account), UnauthorizedContribution);
  const k = publish(independent, { key: 'work', qualification: caveat,
    declarations: [{ key: 'policy', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'account' } },
      members: [member('answer')], grounds }, answer(producer)],
    items: [{ key: 'answer', type: 'architectural-survey', body: { summary: 'Counter recovery remains unspecified.',
      responsibilities: ['State restoration'], interactions: ['Failed increment'], structuralContext: ['Counter module'],
      uncertainties: ['Whether a retry resets state'] } }], attributes: [{ key: 'account', entity, type: 'concern',
    ...(branch === 'logging' || branch === 'direct' ? { label: 'Logging', meaning: 'What activity is logged?' }
      : { label: 'Recovery policy', meaning: 'Which state is restored after a failed increment?' }) }] });
  assert.ok(ledger.definedBy(k).some(value => value.maintainer === producer));
  assert.ok(ledger.production(a.id).deliveries.some(value => value.kind === 'attribute-catalogue'
    && value.purposes.includes('support') && !value.listed.includes(ledger.definedBy(k)[0]!.key)));
  assert.equal(ledger.assessment(node)!.support[0]!.inquiry, focus);
  assert.equal(ledger.assessment(focus)!.support[0]!.inquiry, author);
  ledger.abandon(survey, 'Independent work survives.');

  const warning = inspect();
  assert.deepEqual(warning.routes, [...(branch === 'direct' ? [{ origin: focus, path: [node, focus] }] : []),
    { origin: author, path: [node, focus, author] }]);
  assert.deepEqual(warning.local, []);
  assert.equal(warning.basis.at(-1)!.local[0]!.kind, 'inventory-changed');
  assert.equal(original.status, 'settled');
  const early = begin(focus);
  assert.throws(() => ledger.acquireAssessment(early, a0, 'support'), InvalidAcquisition);
  assert.throws(() => ledger.accept([{ production: early, contribution: {
    investigrams: [], assessment: assess(early, [], grounds.text) } }]), /Acquire cited material/);
  ledger.abandon(early, 'Blocked prerequisite');
  assert.equal(ledger.assessments(focus).length, 1);
  const before = ledger.assessment(focus)!;
  const revised = begin(author);
  revised.catalogue(entity);
  if (branch === 'logging' || branch === 'direct') {
    const previous = ledger.review(revised).assessment!;
    const values = previous.values.map(({ target, entries }) => ({ target, confirm: entries,
      reaffirm: 'Logging is outside the recovery concern. The updated catalogue still contains no recovery policy.' }));
    ledger.accept([{ production: revised, contribution: { investigrams: [], assessment: {
      previous: previous.id, acknowledged: true, values } } }]);
    const current = inspect();
    assert.equal(current.status, branch === 'direct' ? 'unsettled' : 'settled');
    if (branch === 'direct') assert.deepEqual(current.routes, [{ origin: focus, path: [node, focus] }]);
    assert.equal(current.basis[1]!.inputs[0]!.assessment, previous.id);
    assert.equal(current.basis[1]!.inputs[0]!.applicable, ledger.assessment(author)!.id);
    assert.equal(ledger.assessment(focus), before);
    assert.equal(ledger.assessments(node).length, 1);
    assert.equal(warning.status, 'unsettled');
    return;
  }
  const successor = publish(revised, { key: 'work', qualification: caveat,
    items: [{ key: 'answer', type: 'architectural-survey', body: { summary: 'Recovery policy remains unknown despite an explicit concern.',
      responsibilities: ['Counter state'], interactions: ['Increment'], structuralContext: ['Project modules'], uncertainties: ['Runtime recovery'] } }],
    declarations: [{ key: 'a1', operation: 'supersede', target: { kind: 'entity', entity, attribute: ledger.entryAttribute(a0).key },
      displaces: [a0], members: [member('answer')], grounds }] });
  assert.deepEqual(inspect().routes, [{ origin: focus, path: [node, focus] }]);
  const fresh = begin(focus);
  if (branch === 'definition') {
    ledger.acquireAssessment(fresh, { investigram: successor, declaration: 'a1' }, 'support');
    publish(fresh, { key: 'work', qualification: caveat,
      items: [{ key: 'new', type: 'book-description', body: { name: 'Isolation', description: 'State private to a recovery unit.' } }],
      declarations: [{ key: 'replacement', operation: 'supersede', displaces: [definition], target, members: [member('new')], grounds }] });
    assert.deepEqual(inspect().local.map(value => value.kind), ['support-changed']);
    assert.equal(ledger.assessments(node).length, 1);
    assert.equal(ledger.standing(definition).state, 'displaced');
    return;
  }
  const proposal = assess(fresh, [], grounds.text);
  const replacement = { investigram: successor, item: 'answer' };
  const citations = [{ target: definition, support: [replacement], evidence: [] }];
  const confirm = (changes: typeof citations) => ledger.accept([{ production: fresh,
    contribution: { investigrams: [], assessment: { ...proposal, citations: changes } } }]);
  assert.throws(() => confirm(citations), /Acquire cited material/);
  ledger.acquireAssessment(fresh, { investigram: successor, declaration: 'a1' }, 'support');
  assert.throws(() => confirm([]), /Acquire cited material/);
  assert.equal(ledger.assessment(focus), before);
  confirm(citations);
  assert.equal(inspect().status, 'settled');
  assert.equal(inspect().basis[0]!.inputs[0]!.applicable, ledger.assessment(focus)!.id);
  assert.equal(ledger.assessments(node).length, 1);
  const after = ledger.assessment(focus)!;
  assert.deepEqual(before.citations.find(value => 'declaration' in value.target && value.target.declaration === 'definition')!.support, [citation]);
  assert.deepEqual(after.citations.find(value => 'declaration' in value.target && value.target.declaration === 'definition'), citations[0]);
  assert.deepEqual(ledger.association(definition).declaration.grounds!.support, [citation]);
  assert.equal(after.support[0]!.assessment, ledger.assessment(author)!.id);
  const latest = select();
  const credit = (answer: typeof captured) => answer.support.uses.find(use =>
    use.address.investigram === definition.investigram && use.address.declaration === definition.declaration)!.attribution!
    .citations.find(citation => 'declaration' in citation.target)!.support;
  assert.notEqual(latest.id, captured.id);
  assert.deepEqual(credit(captured), [citation]);
  assert.deepEqual(credit(latest), [replacement]);
  assert.ok(latest.support.items.some(item => item.address.investigram === successor));
  assert.ok(!captured.support.items.some(item => item.address.investigram === successor));
  assert.equal(ledger.standing(definition).state, 'standing');
  const reader = begin(node);
  assert.ok(reader.association(definition).assessment!.citations.some(value => value.support[0]?.investigram === successor));
  ledger.abandon(reader, 'Checked attribution');

  const inputs: DialogInput[] = [];
  const result = await conductDialog({ ledger, store, evidence: { lookup: id => store.lookup(id),
    query: () => ({ status: 'available', selected: [], records: [], limitations: [] }) },
    operation: { ...operations['global-book-survey']!, contract: surveyContract },
    invocation: ledger.invoke(request('global-book-survey'), { fresh: true }).invocation.id, check: async () => {},
    agent: { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' },
      open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
        inputs.push(input);
        if (inputs.length === 1) return { kind: 'tools', requests: [{ kind: 'assessment', target: binding(brief) }] };
        if (inputs.length === 2) return { kind: 'tools', requests: [{ kind: 'advise',
          advice: { target: binding(brief), grounds: 'Explain the limits of isolation.' } }] };
        return { kind: 'ended' };
      } }) } });
  const read = inputs[1]!.responses[0]!;
  assert.equal(read.tool, 'contribution');
  assert.deepEqual(read.purposes, ['guidance']);
  assert.equal(ledger.advisoryHistory(focus, 'book').entries[0]!.advisory.assessment, ledger.assessment(focus)!.id);
  assert.equal(inputs.length, 3);
  assert.deepEqual(inspect().routes, [{ origin: focus, path: [node, focus] }]);
  assert.ok(result.production.deliveries.some(value => value.kind === 'program-evidence' && value.query.kind === 'orientation'));
});

test('interrupting a controlled survey preserves reports and independent registration without an assessment', async () => {
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, operations));
  const ledger = sessionLedger(store, evaluation.session);
  const { invocation, result } = ledger.invoke(request('global-book-survey'));
  const handle = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const brief = ledger.establishBrief(handle, 'Which state is shared?');
  ledger.acquireAssessment(handle, binding(brief), 'guidance');
  const before = ledger.reports('book', { inquiry: result.id });
  const note = ledger.report(handle, { kind: 'work-note', text: 'Resolve the scope of the focus.' });
  const relevance = ledger.report(handle, { kind: 'source-relevance', acquisition: 0, explanation: 'The brief has no assessment yet.' });
  const progress = ledger.report(handle, { kind: 'book-survey', territory: 'Project vocabulary', perspectives: ['State sharing'],
    limitations: ['No definitions inspected.'], acquisitions: [0] });
  const notice = ledger.advise(handle, { target: binding(brief), grounds: 'Consider storage lifetime as well as ownership.' });
  handle.close('interrupted');
  const outcome = ledger.production(handle.id).outcome;
  assert.equal(outcome.kind, 'terminated');
  assert.equal(outcome.termination, 'interrupted');
  assert.equal(ledger.assessment(result.id), undefined);
  assert.equal(ledger.assessment(brief.maintainer!), undefined);
  assert.equal(ledger.advisoryHistory(brief.maintainer!, 'book').entries[0]!.advisory, notice.advisory);
  assert.deepEqual(before.entries, []);
  assert.deepEqual(ledger.reports('architecture').entries, []);
  assert.throws(() => ledger.reportSource('architecture', relevance.id), InvalidAcquisition);
  assert.deepEqual(ledger.reportSource('book', relevance.id), ledger.production(handle.id).deliveries[0]);
  assert.deepEqual(ledger.reports('book', { production: handle.id }).entries, [note, relevance, progress]);
  assert.deepEqual(ledger.reports('book', { inquiry: result.id, kind: 'book-survey', after: relevance.position }).entries, [progress]);
  assert.equal(ledger.production(handle.id).deliveries[0]!.purposes[0], 'guidance');
  assert.throws(() => ledger.report(handle, { kind: 'work-note', text: 'Too late' }), /not open/);
});

test('a stopped survey keeps the registrations and note without exposing undispatched brief definitions', async () => {
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, operations));
  const ledger = sessionLedger(store, evaluation.session);
  const { invocation } = ledger.invoke(request('global-book-survey'));
  const execution = await conductDialog({ ledger, store, invocation: invocation.id, check: async () => {},
    bounds: { ...investigationBounds, calls: 1 }, operation: { ...operations['global-book-survey']!, contract: surveyContract },
    evidence: { lookup: id => store.lookup(id), query: () => ({ status: 'available', selected: [], records: [], limitations: [] }) },
    agent: { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' },
      open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
        const next = input.review!.acquisitions.at(-1)!.index + 1;
        return { kind: 'tools', requests: [
          { kind: 'establish-brief', description: 'Examine mutable state.' },
          { kind: 'establish-brief', description: 'Examine initialization.' },
          { kind: 'execution-report', report: { kind: 'source-relevance', acquisition: next, explanation: 'Guessed the next receipt.' } },
          { kind: 'execution-report', report: { kind: 'work-note', text: 'Requested two briefs.' } },
        ] };
      } }) } });
  assert.equal(execution.outcome.kind, 'limit-stop');
  const focuses = ledger.questions('organizing-focus');
  assert.equal(focuses.length, 2);
  const keys = focuses.flatMap(focus => ledger.responsibilities(focus.result).map(value => value.key)).filter(key => key.startsWith('brief-'));
  assert.equal(keys.length, 2);
  assert.ok(!execution.production.deliveries.some(value => value.kind === 'definition' && keys.includes(value.attribute)));
  assert.deepEqual(ledger.reports('book', { production: execution.production.id }).entries.map(report => report.kind), ['work-note']);
});

async function growingFamily() {
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, operations));
  const ledger = sessionLedger(store, evaluation.session);
  const survey = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('global-book-survey')).invocation.id });
  const brief = ledger.establishBrief(survey, 'Which counter states are private?');
  const focus = brief.maintainer!;
  const other = ledger.establishBrief(survey, 'Check lifecycle boundaries.').maintainer!;
  const start = () => ledger.invoke(ledger.invocation(ledger.result(focus).origin).request, { result: focus, fresh: true }).invocation.id;
  const reason = 'This tag describes a boundary, without promising persistence.';
  const decisive = 'Exclude state shared across restarts.';
  let count = 0;
  function grow(size: number, padding = 0) {
    const handle = ledger.begin({ producer: agentic(), invocation: start() });
    const tags = Array.from({ length: size - count }, (_, i) => 'tag' + (i + count));
    const work: SubmittedInvestigram = { key: 'work', qualification: caveat,
      bookObjects: tags.map(key => ({ kind: 'book-tag', key })),
      items: [{ key: 'answer', type: 'organizing-focus', body: { title: 'Isolation',
        summary: 'Find private state.', decisions: ['Separate lifetimes'], grounds: [reason], alternatives: ['Group by file'], uncertainties: ['Restarts'] } },
        { key: 'brief', type: 'prose', body: { text: 'Counter state' } },
        ...tags.map(key => ({ key, type: 'book-description', body: { name: key, description: 'Lifetime of ' + key + '. ' + 'x'.repeat(padding) + decisive } }))],
      declarations: [
        ...(!count ? [{ key: 'brief', operation: 'add' as const, target: { kind: 'book-object' as const, object: brief.informand as import('../src/lib/contributions/model.js').BookObjectId,
          role: brief.key as BookRole }, members: [member('brief')], grounds }] : []),
        ...tags.map(key => ({ key, operation: 'add' as const, target: { kind: 'book-object' as const, object: { local: key }, role: 'description' as const },
          members: [member(key)], grounds: { text: reason.repeat(10), support: [{ investigram: { local: 'work' }, item: 'answer' }] } })),
        { key: 'answer', ...(count ? { operation: 'supersede' as const, displaces: ledger.designations(focus).map(value => value.address) } : { operation: 'add' as const }),
          target: { kind: 'result', result: focus }, members: [member('answer')], grounds }] };
    const assessment = assess(handle, [work], reason);
    ledger.accept([{ production: handle, contribution: { investigrams: [work], assessment } }]);
    count = size;
  }
  return { store, ledger, survey, focus, other, start, grow, decisive, reason };
}

test('a bounded survey preview retains only delivered vocabulary and can continue discovery', async () => {
  const { store, ledger, survey, grow } = await growingFamily();
  grow(9, 16_000);
  ledger.abandon(survey, 'Vocabulary ready');
  const scope = { kind: 'book-objects', objectKind: 'tags' } as const;
  const calls: DialogInput[] = [];
  const result = await conductDialog({ ledger, store, check: async () => {},
    invocation: ledger.invoke(request('global-book-survey'), { fresh: true }).invocation.id,
    operation: { ...operations['global-book-survey']!, contract: surveyContract },
    evidence: { lookup: id => store.lookup(id), query: () => ({ status: 'available', selected: [], records: [], limitations: [] }) },
    agent: { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' },
      open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
        calls.push(input);
        if (calls.length > 1) return { kind: 'ended' };
        const listing = input.responses.find(r => r.tool === 'contribution' && r.kind === 'discovery'
          && (r.value as { scope: { kind: string } }).scope.kind === scope.kind);
        assert.ok(listing?.tool === 'contribution');
        const page = listing.value as import('../src/lib/contributions/discovery.js').DiscoveryPage;
        assert.equal(page.entries.length, 8);
        assert.ok(page.next);
        return { kind: 'tools', requests: [{ kind: 'discovery', scope, continuation: page.next }] };
      } }) } });
  const startup = calls[0]!.responses;
  assert.ok(startup.some(r => r.tool === 'unavailable' && r.limitations.some(s => s.includes('Startup content omitted'))));
  const size = startup.reduce((sum, r) => sum + (r.tool === 'unavailable' ? 0 : JSON.stringify(r).length), 0);
  assert.ok(size <= 90_000, String(size));
  const delivered = startup.flatMap(r => {
    if (r.tool !== 'contribution' || r.kind !== 'assessment') return [];
    const { attribute } = r.value as { attribute: Attribute };
    return attribute.key === 'description' ? [attribute.informand] : [];
  });
  assert.ok(delivered.length > 0 && delivered.length < 8);
  assert.deepEqual(result.production.deliveries.flatMap(d => d.kind === 'definition' && d.attribute === 'description'
    ? [d.informand] : []), delivered);
  const rest = calls[1]!.responses[0]!;
  assert.equal(rest.tool, 'contribution');
  const page = rest.value as import('../src/lib/contributions/discovery.js').DiscoveryPage;
  assert.equal(page.offset, 8);
  assert.equal(page.entries.length, 1);
  assert.equal(page.next, null);
});

for (const load of ['family', 'advisory']) test('full review capacity across a growing ' + load + ' workload', async t => {
  const { store, ledger, survey, focus, other, start, grow, decisive, reason } = await growingFamily();
  function object(times: number, width = 0) {
    const target = ledger.assessment(focus)!.values.findLast(v => v.target.attribute === 'description')!.entries[0]!;
    for (const author of [survey, ledger.begin({ producer: agentic(), invocation: ledger.result(other).origin })]) {
      ledger.acquireAssessment(author, target, 'guidance');
      for (let i = 0; i < times; i++) ledger.advise(author, { target, grounds: 'Check lifetime ' + i + '. ' + reason.repeat(width) });
      if (author !== survey) ledger.abandon(author, 'Independent advice');
    }
  }
  async function examine(mode: 'complete' | 'omit' | 'limit', characters = investigationBounds.characters) {
    const prior = ledger.assessment(focus)!;
    const pending = () => {
      let page = ledger.advisoryHistory(focus, 'book', 0, 100);
      const entries = [...page.entries];
      while (page.next) {
        page = ledger.advisoryHistory(focus, 'book', page.next, 100);
        entries.push(...page.entries);
      }
      return entries.filter(v => !v.disposition);
    };
    const obligations = pending();
    let body = '', calls = 0, delivery = 0, submission = 0, dispositions = 0, reviewSize = 0;
    const result = await conductDialog({ ledger, store, evidence: { lookup: id => store.lookup(id), query() { throw new Error('Unexpected query'); } },
      operation: { ...operations['organizing-focus']!, contract: bookAccountResults[1]! },
      bounds: { ...investigationBounds, characters }, repairs: 0, invocation: start(), check: async () => {},
      agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
        open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
          calls++;
          delivery += JSON.stringify(input).length;
          if (input.review) reviewSize += JSON.stringify(input.review).length;
          if (input.reviewPage) {
            reviewSize += input.reviewPage.excerpt.length;
            assert.equal(input.reviewPage.offset, body.length);
            body += input.reviewPage.excerpt;
            if (input.reviewPage.next !== null && mode !== 'omit') return { kind: 'tools',
              requests: [{ kind: 'continue-review', continuation: input.reviewPage.next }] };
          }
          // Attempt a blind confirmation with the correct addresses in the negative control.
          const review: NonNullable<DialogInput['review']> = input.review ?? (mode === 'omit'
            ? { assessment: prior, advisories: obligations.map(v => v.advisory) }
            : JSON.parse(body));
          const assessment = review.assessment!;
          const reply = { kind: 'submit' as const, contribution: { investigrams: [], assessment: {
            previous: assessment.id, acknowledged: true, values: assessment.values.map(value => ({
              target: value.target, confirm: value.entries, reaffirm: reason })),
            responses: review.advisories.map(advisory => ({ advisory: advisory.id, outcome: 'reject', reason: decisive })) } } };
          submission = JSON.stringify(reply).length;
          dispositions = JSON.stringify(reply.contribution.assessment.responses).length;
          return reply;
        } }) } });
    const count = prior.values.filter(v => v.target.attribute === 'description').length;
    t.diagnostic(JSON.stringify({ count, mode, characters, calls, delivery, reviewSize, submission, dispositions,
      obligations: obligations.length, productions: new Set(obligations.map(x => x.advisory.production)).size, outcome: result.outcome.kind }));
    assert.deepEqual(pending(), mode === 'complete' ? [] : obligations);
    if (mode === 'complete') {
      assert.equal(result.outcome.kind, 'accepted', JSON.stringify(result.outcome).slice(0, 500));
      assert.equal(ledger.settlement(focus).status, 'settled');
    } else {
      assert.equal(ledger.assessment(focus), prior);
      assert.equal(ledger.settlement(focus).status, 'unsettled');
      if (mode === 'limit') assert.equal(result.outcome.kind, 'limit-stop');
      else assert.match(JSON.stringify(result.outcome), /complete review/);
    }
    return body;
  }
  const observer = ledger.begin({ producer: agentic(), invocation: ledger.result(other).origin });
  const families = { kind: 'tag-families' } as const, tags = { kind: 'family-tags', focus } as const;
  assert.equal(observer.discoverScope(families).total, 0);
  assert.equal(observer.discoverScope(tags).total, 0);
  assert.equal(survey.discoverScope(tags).total, 0);
  assert.deepEqual(survey.deliveries.at(-1)!.purposes, ['guidance']);
  grow(2);
  assert.equal(ledger.status.inventoryChanges(observer).length, 3);
  assert.deepEqual(observer.discoverScope(families).entries.map(entry => entry.identity), [focus]);
  const preview = observer.discoverScope(tags, { limit: 1 });
  assert.equal(preview.total, 2);
  assert.throws(() => observer.forPurposes(['guidance'], () => observer.discoverScope(tags, { continuation: preview.next! })));
  ledger.abandon(observer, 'Family membership checked');
  object(1);
  await examine('complete');
  object(10, 5);
  await examine('limit', 10_000);
  object(10, 5);
  await examine('complete');
  if (load === 'advisory') {
    // Hold both family and author count fixed while varying the cost of
    // reviewing each objection. The second attempt cannot skip any pages.
    object(20, 500);
    await examine('complete');
    object(20, 900);
    await examine('limit');
    await examine('limit');
    const first = ledger.assessment(focus)!.values.find(v => v.target.attribute === 'description')!.entries[0]!;
    assert.throws(() => ledger.acquireAssessment(survey, first, 'support'), InvalidAcquisition);
    assert.equal(ledger.acquireAssessment(survey, first, 'guidance').entries.length, 1);
    ledger.abandon(survey, 'Unrelated definition still readable for guidance');
    return;
  }
  for (const size of [8, 32]) { grow(size); object(1); await examine('complete'); }
  grow(33, 240_000);
  object(1);
  const first = await examine('omit');
  assert.ok(first.length && !first.includes('x'.repeat(50) + decisive));
  await examine('limit', 155_000);
  assert.ok((await examine('complete')).includes('x'.repeat(50) + decisive));
  grow(34, 1_600_000);
  object(1);
  await examine('limit');
  assert.equal(ledger.assessment(focus)!.values.filter(v => v.target.attribute === 'description').length, 34);
  ledger.abandon(survey, 'End of capacity checks');
});

test('a survey can recover oversized relationships through endpoint discovery and individual guidance reads', async () => {
  const destinations = Array.from({ length: 5 }, (_, i) => 'detail-' + i);
  const contracts = { ...operations, ...Object.fromEntries(destinations.map(id => [id, { ...operations.guide!, id }])) };
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, contracts));
  const ledger = sessionLedger(store, evaluation.session);
  const page = ledger.registerPage(request('guide'));
  const owner = ledger.attribute(page.id, 'relationship').maintainer!;
  const author = ledger.begin({ producer: agentic(), invocation: ledger.result(owner).origin });
  const links = destinations.map(key => ({
    key, type: 'book-relationship-assertion', body: { type: 'broader-than', broader: page.id,
      narrower: ledger.registerPage({ ...request('guide'), operation: key }).id, perspectives: [],
      grounds: 'Detailed component of the guide.', description: 'x'.repeat(12000), label: key },
  }));
  const work: SubmittedInvestigram = { key: 'work', qualification: caveat,
    items: [...links, { key: 'answer', type: 'node-characterization',
      body: { summary: 'Guide to five topics.', grounds: ['Each topic is narrower.'], uncertainties: ['Coverage outside these topics.'] } }],
    declarations: [...links.map(({ key }) => ({ key, operation: 'add' as const,
      target: { kind: 'book-object' as const, object: page.id, role: 'relationship' as const }, members: [member(key)], grounds })),
      { key: 'answer', operation: 'add', target: { kind: 'result', result: owner }, members: [member('answer')], grounds }] };
  ledger.accept([{ production: author, contribution: { investigrams: [work], assessment: assess(author, [work], grounds.text) } }]);
  let turn = 0;
  const run = await conductDialog({ ledger, store, check: async () => {},
    operation: { ...operations['global-book-survey']!, contract: surveyContract },
    invocation: ledger.invoke(request('global-book-survey')).invocation.id,
    evidence: { lookup: id => store.lookup(id), query: () => ({ status: 'available', selected: [], records: [], limitations: [] }) },
    agent: { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' },
      open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
        turn++;
        if (turn === 1) return { kind: 'tools', requests: [
          { kind: 'assessment', target: { informand: page.id, attribute: 'relationship' } },
        ] };
        if (turn === 2) {
          const refusal = input.responses[0]!;
          assert.equal(refusal.tool, 'unavailable');
          assert.match(refusal.limitations.join(' '), /Nothing was delivered/);
          return { kind: 'tools', requests: [{ kind: 'discovery', scope: { kind: 'relationships', endpoint: page.id } }] };
        }
        if (turn === 3) {
          const response = input.responses[0]!;
          assert.equal(response.tool, 'contribution');
          assert.equal(response.kind, 'discovery');
          const { entries } = response.value as import('../src/lib/contributions/discovery.js').DiscoveryPage;
          assert.equal(entries.length, links.length);
          return { kind: 'tools', requests: entries.map(entry => ({ kind: 'assessment', target: entry.relationship!.address })) };
        }
        assert.equal(turn, 4);
        assert.equal(input.responses.length, links.length);
        for (const response of input.responses) {
          assert.equal(response.tool, 'contribution');
          assert.equal(response.kind, 'assessment');
          assert.deepEqual(response.purposes, ['guidance']);
        }
        return { kind: 'ended' };
      } }) } });
  assert.equal(turn, 4);
  const reads = run.production.deliveries.filter(r => r.kind === 'association');
  assert.deepEqual(reads.map(r => r.association.declaration).sort(), destinations);
  const items = run.production.deliveries.filter(r => r.kind === 'item');
  assert.deepEqual(items.map(r => r.item.item).sort(), destinations);
});

test('whole links project by owning endpoint and only accepted placement changes advise the controlled composers', async () => {
  const composer = (id: string) => ({ ...operations.guide!, id, domain: 'book' as const, placementAdvice: true as const });
  const contracts = { ...operations, storage: composer('storage'), cache: composer('cache') };
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, contracts));
  const ledger = sessionLedger(store, evaluation.session), access = bookAccess(store, ledger);
  const survey = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('global-book-survey')).invocation.id });
  const storage = ledger.registerPage({ ...request('guide'), operation: 'storage' });
  const cache = ledger.registerPage({ ...request('guide'), operation: 'cache' });
  const architecture = ledger.registerPage(request('guide'));
  const focus = ledger.establishBrief(survey, 'Where do we keep the counter?').maintainer!;
  const account = ledger.establishAccountNode(survey, focus);
  assert.equal(ledger.establishAccountNode(survey, focus).id, account.id);
  assert.throws(() => ledger.establishAccountNode(survey, storage.result));
  const owner = ledger.attribute(storage.id, 'relationship').maintainer!;
  const start = () => ledger.begin({ producer: agentic(), invocation: ledger.result(owner).origin });
  const inbound = { kind: 'relationships', endpoint: cache.id } as const;
  const empty = survey.discoverScope(inbound);
  assert.deepEqual(empty.entries, []);
  assert.equal(empty.complete, false);
  assert.deepEqual(empty.placementCoverage, { nodes: 4, unassessedCount: 4, unassessedOffset: 0,
    unassessed: [storage.id, cache.id, architecture.id, account.id] });
  const before = access.discover(inbound, { limit: 1 });
  assert.deepEqual(before.placementCoverage!.unassessed, [storage.id]);
  assert.ok(before.next);
  assert.throws(() => access.discover({ ...inbound, other: storage.id } as never), InvalidAcquisition);
  assert.ok(access.inspect(storage.id).maintenance!.every(value => value.inquiry === owner && value.assessment === null));
  const history = (result: typeof owner) => ledger.advisoryHistory(result, 'book').entries;
  const target = { kind: 'book-object', object: storage.id, role: 'relationship' } as const;
  const link = (broader: typeof storage.id, narrower: typeof storage.id, label = 'Storage and caching') =>
    ({ key: 'link', type: 'book-relationship-assertion', body: { type: 'broader-than', broader, narrower, perspectives: [],
      grounds: 'Cache is one strategy for storage.', label, description: 'Storage includes caching.' } });
  const original: SubmittedInvestigram = { key: 'work', qualification: caveat, items: [link(cache.id, storage.id),
    { key: 'answer', type: 'node-characterization', body: { summary: 'Storage is related to caching.',
      grounds: ['Counter example.'], uncertainties: ['Durability.'] } }],
    declarations: [{ key: 'edge', operation: 'add', target, members: [member('link')], grounds },
      { key: 'answer', operation: 'add', target: { kind: 'result', result: owner }, members: [member('answer')], grounds }] };
  const publish = (production: typeof survey, work?: SubmittedInvestigram) => {
    const investigrams = work ? [work] : [];
    return ledger.accept([{ production, contribution: { investigrams, assessment: assess(production, investigrams, grounds.text) } }]);
  };
  const initial = start();
  assert.throws(() => publish(initial, { ...original, items: [link(cache.id, architecture.id), original.items![1]!] }), /maintaining node/);
  assert.equal(history(storage.result).length + history(cache.result).length, 0);
  const address = (acceptance: ReturnType<typeof publish>) => ({ investigram: acceptance.productions[0]!.investigrams.work!, declaration: 'edge' });
  const first = address(publish(initial, original));
  const projection = access.map();
  assert.equal(projection.relationships.length, 1);
  assert.equal(projection.relationships[0]!.identity.id, storage.id);
  assert.deepEqual(projection.relationships[0]!.associations[0]!.address, first);
  assert.deepEqual(projection.pages.flatMap(page => page.node.associations), []);
  const continued = access.discover(inbound, { continuation: before.next });
  assert.equal(continued.population, before.population);
  assert.equal(continued.total, 0);
  assert.equal(continued.placementCoverage!.unassessedCount, 4);
  assert.deepEqual(continued.placementCoverage!.unassessed, [cache.id, architecture.id, account.id]);
  const current = survey.discoverScope(inbound);
  assert.equal(current.complete, false);
  assert.deepEqual(current.placementCoverage!.unassessed, [cache.id, architecture.id, account.id]);
  const entry = current.entries[0]!;
  assert.equal(entry.relationship!.broaderAssessment, null);
  assert.equal(entry.relationship!.narrowerAssessment, ledger.assessment(owner)!.id);
  assert.equal(entry.identity, storage.id);
  assert.equal(entry.relationship!.broader, cache.id);
  assert.equal(entry.relationship!.maintainer, owner);
  assert.equal(entry.relationship!.production, initial.id);
  assert.deepEqual(entry.relationship!.address, first);
  assert.deepEqual(ledger.status.inventoryChanges(survey), []);
  publish(start());
  for (const result of [storage.result, cache.result]) {
    const notices = history(result);
    assert.equal(notices.length, 1);
    const { advisory, disposition } = notices[0]!;
    assert.equal(disposition, null);
    assert.equal(advisory.origin, 'host');
    assert.equal(advisory.acquisition, null);
    assert.deepEqual(advisory.event, { rule: 'placement', change: first });
    assert.deepEqual(advisory.target, { informand: result, attribute: 'answers' });
    assert.equal(advisory.production, initial.id);
    assert.equal(advisory.assessment, null);
  }
  const move = (previous: typeof first, destination: typeof account) => address(publish(start(), {
    key: 'work', qualification: caveat, items: [link(storage.id, destination.id)],
    declarations: [{ key: 'edge', operation: 'supersede', target, members: [member('link')], displaces: [previous], grounds }] }));
  const second = move(first, account);
  for (const result of [storage.result, cache.result]) {
    assert.deepEqual(history(result).map(notice => notice.advisory.event!.change), [first, second]);
  }
  assert.equal(history(focus).length, 0);
  const withAccount = access.map();
  assert.equal(withAccount.relationships.length, 0);
  assert.deepEqual(withAccount.pages.flatMap(page => page.node.associations), []);
  assert.deepEqual(access.inspect(storage.id).associations.map(use => use.address), [second]);
  assert.equal(access.discover(inbound).total, 0);
  assert.equal(access.discover({ ...inbound, endpoint: account.id }).total, 1);
  const third = move(second, architecture);
  assert.equal(history(architecture.result).length, 0);
  assert.equal(access.map().relationships.length, 1);
  const last = address(publish(start(), { key: 'work', qualification: caveat,
    declarations: [{ key: 'edge', operation: 'withdraw', displaces: [third], grounds }] }));
  assert.deepEqual(history(storage.result).map(notice => notice.advisory.event!.change), [first, second, third, last]);
  assert.equal(access.map().relationships.length, 0);
  assert.equal(access.exactMap(projection.id), projection);
  assert.equal(access.inspect(storage.id, true).associations.length, 3);
  assert.deepEqual(projection.relationships[0]!.associations[0]!.address, first);
  ledger.abandon(survey, 'End of placement fixture');
});

test('local and global exploration have the same default limits and honor supplied limits', () => {
  for (const operation of ['global-book-survey', 'local-book-survey']) {
    assert.deepEqual(operationBounds(operation), organizingBounds);
    assert.equal(operationBounds(operation, investigationBounds), investigationBounds);
  }
  assert.equal(operationBounds('node-characterization'), investigationBounds);
});

test('a local survey can advise a suspended characterization before any page or global answer exists', async t => {
  const root = temporaryDirectory(t, 'postcode-local-');
  cpSync(source, root, { recursive: true });
  execFileSync('git', ['init', '--quiet', root]);
  const calls: DialogInput[] = [];
  let page: import('../src/lib/contributions/model.js').BookNodeId;
  function readChild(input: DialogInput): DialogReply {
    const response = input.responses.find(value => value.tool === 'evaluation');
    assert.ok(response);
    assert.equal(response.report.disposition, 'executed');
    const { acquisition, result } = response.report;
    assert.ok(acquisition.includes('{kind:"assessment",target:{informand:result,attribute:"answers"}}'));
    assert.match(acquisition, /partial-items/);
    return { kind: 'tools', requests: [
      { kind: 'assessment', target: { informand: result, attribute: 'answers' } },
      { kind: 'inventory', scope: { kind: 'result', result }, inventory: 'current-only' },
    ] };
  }
  const nodeRequest = (operation: string) => ({ operation, subjects: [{ kind: 'book-object', object: page }] });
  const agent: DialogAgent = { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' },
    open() {
      let turn = 0;
      let review: NonNullable<DialogInput['review']>;
      return { close() {}, async exchange(input): Promise<DialogReply> {
        const { operation, result } = input.request;
        calls.push(input);
        if (input.review) review = input.review;
        turn++;
        if (operation === 'global-book-survey') {
          if (turn === 1) return { kind: 'tools', requests: [{ kind: 'evaluate', request: nodeRequest('node-characterization') }] };
          if (turn === 2) return readChild(input);
          if (turn === 3) {
            const read = input.responses[0]!;
            assert.equal(read.tool, 'contribution');
            const { entries } = read.value as { entries: import('../src/lib/contributions/production.js').DeliveredAssociation[] };
            const entry = entries[0]!.address, item = entries[0]!.content[0]!.address;
            return { kind: 'tools', requests: [{ kind: 'entry', entry }, { kind: 'member', entry, item }, { kind: 'item', item }] };
          }
          return { kind: 'ended' };
        }
        const local = operation === 'local-book-survey';
        const survey = nodeRequest('local-book-survey');
        if (turn === 1) {
          if (!local) return { kind: 'tools', requests: [{ kind: 'register-inquiry', request: survey }] };
          const characterization = input.responses.find(value => value.tool === 'contribution' && value.kind === 'assessment');
          assert.ok(characterization?.tool === 'contribution');
          const target = binding((characterization.value as { attribute: Attribute }).attribute);
          return { kind: 'tools', requests: [
            { kind: 'advise', advice: { target, grounds: 'Distinguish recovery from initialization.' } },
            { kind: 'evaluate', fresh: true, request: nodeRequest('node-characterization') },
          ] };
        }
        if (!local && turn === 2) {
          const registered = input.responses[0]!;
          assert.equal(registered.tool, 'contribution');
          const target = binding((registered.value as { answers: Attribute }).answers);
          return { kind: 'tools', requests: [{ kind: 'evaluate', request: survey, fresh: true,
            advice: { target, grounds: 'Check recovery context for the prospective page.' } }] };
        }
        if (!local && turn === 3) return readChild(input);
        const objections = local ? review.advisories : calls.flatMap(turn =>
          turn.request.result === result ? turn.newAdvisories ?? [] : []);
        const assessment = { previous: null, acknowledged: true,
          responses: objections.map(advice => ({ advisory: advice.id, outcome: 'accept', reason: 'Limit placement claims to initialization.' })),
          values: review.definitions.map(definition => ({ target: binding(definition), scope: 'Counter initialization', confirm: [],
            grounds: 'No evidence of a separate recovery mechanism.', limitations: ['Prospective page.'] })) };
        const item = local ? { key: 'answer', type: 'book-survey-coverage', body: { coverage: 'Examined the counter page inquiry.',
          limitations: ['Prospective page.'], unresolvedLeads: ['Recovery'], stoppingReason: 'No recovery evidence yet.' } }
          : { key: 'answer', type: 'node-characterization', body: { summary: 'Cover initialization only.',
            grounds: ['The page asks about the counter.'], uncertainties: ['Recovery.'] } };
        return { kind: 'submit', contribution: { assessment, investigrams: [{ key: 'work', qualification: caveat, items: [item],
          declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result }, members: [member('answer')], grounds }] }] } };
      } };
    } };
  const opened = await openApplication({ configPath: path.join(root, 'tsconfig.json') }, { investigation: { agent } },
    { lenses: {}, operations, evaluationRepertoires: { 'global-book-survey': ['node-characterization'],
      'node-characterization': ['local-book-survey'], 'local-book-survey': ['node-characterization'] },
      repertoire: [{ operation: 'guide', implementation: 'dialog' }] });
  assert.equal(opened.status, 'opened');
  const { session } = opened;
  try {
    const node = await session.book.registerPage(request('guide'));
    assert.equal(node.kind, 'page-node');
    page = node.id;
    await session.execute({ kind: 'global-book-survey' });
    const local = calls.filter(input => input.request.operation === 'local-book-survey');
    const caller = calls.filter(input => input.request.operation === 'node-characterization');
    assert.equal(local.length, 2, JSON.stringify(calls.at(-1)?.responses).slice(0, 500));
    assert.ok(local[0]!.remaining.toolCalls > investigationBounds.toolCalls);
    assert.ok(local[0]!.remaining.milliseconds > investigationBounds.milliseconds);
    assert.equal(local[0]!.review!.advisories[0]!.grounds, 'Check recovery context for the prospective page.');
    assert.ok(local[0]!.responses.filter(r => r.tool === 'contribution' && r.kind === 'assessment')
      .every(r => r.tool === 'contribution' && r.purposes?.[0] === 'guidance'));
    const refusal = local[1]!.responses[1]!;
    assert.equal(refusal.tool, 'evaluation');
    assert.equal(refusal.report.disposition, 'declined');
    assert.equal(refusal.report.reason, 'active-chain');
    const global = calls.filter(input => input.request.operation === 'global-book-survey');
    for (const [reader, child] of [[caller[3]!, local[0]!], [global[2]!, caller[0]!]] as const) {
      const [read, inventory] = reader.responses;
      assert.equal(read!.tool, 'contribution');
      assert.deepEqual(read!.purposes, ['guidance']);
      const value = read!.value as { attribute: Attribute; entries: unknown[] };
      assert.equal(value.attribute.informand, child.request.result);
      assert.equal(value.entries.length, 1);
      assert.equal(inventory!.tool, 'unavailable');
    }
    assert.deepEqual(global[3]!.responses.map(read => read.tool === 'contribution' && [read.kind, read.purposes]),
      [['entry', ['guidance']], ['member', ['guidance']], ['item', ['guidance']]]);
    assert.equal(caller[2]!.newAdvisories![0]!.grounds, 'Distinguish recovery from initialization.');
    for (const input of [local[0]!, caller[0]!]) {
      const history = await session.book.inquiry(input.request.result);
      assert.equal(history.advice.entries[0]!.disposition!.outcome, 'accept');
      assert.equal(history.assessments.length, 1);
      assert.deepEqual(history.assessments[0]!.support, []);
      assert.equal(history.settlement.status, 'settled');
    }
    assert.equal((await session.book.inquiry(node.result)).assessments.length, 0);
    assert.equal((await session.book.inquiry(calls[0]!.request.result)).assessments.length, 0);
  } finally { await session.close(); }
});

test('large independent actions return their accepted identities without claiming delivery of omitted definitions', async () => {
  const contracts = { ...operations, guide: { ...operations.guide!, parameters: { purpose: { meaning: 'Reader objective' } } } };
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, contracts));
  const ledger = sessionLedger(store, evaluation.session);
  const long = 'x'.repeat(70_000);
  const inputs: DialogInput[] = [];
  const execution = await conductDialog({ ledger, store, evidence: { lookup: id => store.lookup(id),
    query: () => ({ status: 'available', selected: [], records: [], limitations: [] }) },
    operation: { ...operations['global-book-survey']!, contract: surveyContract },
    invocation: ledger.invoke(request('global-book-survey')).invocation.id, check: async () => {},
    agent: { identity: { provider: 'test', model: 'controlled', configuration: {}, origin: 'scripted' },
      open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
        inputs.push(input);
        if (inputs.length === 1) return { kind: 'tools', requests: [
          { kind: 'execution-report', report: { kind: 'work-note', text: long } },
          { kind: 'establish-brief', description: long },
          { kind: 'register-inquiry', request: { operation: 'guide', subjects: [project], parameters: { purpose: long } } },
        ] };
        if (inputs.length === 2) {
          const brief = input.responses[1]!;
          assert.equal(brief.tool, 'contribution');
          return { kind: 'tools', requests: [{ kind: 'advise', advice: { target: binding(brief.value as Attribute), grounds: 'Check scope.' } }] };
        }
        return { kind: 'ended' };
      } }) } });
  assert.equal(inputs.length, 3);
  const receipts = inputs[1]!.responses.map(response => {
    assert.equal(response.tool, 'contribution');
    assert.ok(JSON.stringify(response).length < 60_000);
    assert.equal(response.acquisitions, undefined);
    const value = response.value as Attribute & { accepted: boolean; id: string; definitionOmitted: boolean };
    assert.equal(value.accepted, true);
    return value;
  });
  const reports = ledger.reports('book').entries;
  assert.equal(reports.length, 1);
  assert.equal(reports[0]!.id, receipts[0]!.id);
  assert.ok(reports[0]!.kind === 'work-note' && reports[0]!.text === long);
  for (const [index, operation] of [[1, 'organizing-focus'], [2, 'guide']] as const) {
    const receipt = receipts[index]!;
    assert.equal(receipt.definitionOmitted, true);
    assert.deepEqual(ledger.questions(operation).map(value => value.result), [receipt.maintainer]);
    assert.ok(!execution.production.deliveries.some(d => d.kind === 'definition' && d.informand === receipt.informand));
  }
  assert.equal(inputs[2]!.responses[0]!.tool, 'unavailable');
  assert.equal(ledger.advisoryHistory(receipts[1]!.maintainer!, 'book').entries.length, 0);
});
