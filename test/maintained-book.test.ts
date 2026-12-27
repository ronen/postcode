import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { investigationBounds } from '../src/lib/investigation/bounds.js';
import { openApplication } from '../src/lib/application/index.js';
import { surveyContract } from '../src/lib/contributions/book-organizing.js';
import { bookAccountResults } from '../src/lib/contributions/book-accounts.js';
import type { Attribute } from '../src/lib/contributions/attributes.js';
import { binding } from '../src/lib/contributions/assessment.js';
import { conductDialog } from '../src/lib/contributions/dialog.js';
import type { DialogAgent, DialogInput, DialogReply } from '../src/lib/contributions/dialog.js';
import type { ContributionOperationCatalog } from '../src/lib/contributions/operations.js';
import type { InvocationRequest, SubmittedInvestigram, BookRole } from '../src/lib/contributions/model.js';
import { UnauthorizedContribution, InvalidAcquisition } from '../src/lib/contributions/model.js';
import { sessionLedger, moduleEntity } from '../src/lib/contributions/modules.js';
import { assess } from './assessment-helpers.js';
import { agentic, caveat } from './contribution-helpers.js';
import { discover } from './helpers.js';
import { temporaryDirectory } from './temporary-directory.js';

const source = path.resolve('fixtures/module-investigation-assessment');
const maintenance = { dynamic: false, answers: 'required' } as const;
const account = { audience: 'agent-facing', domain: 'book', authority: 'book-account', maintenance } as const;
const operations: ContributionOperationCatalog = {
  'book-survey': { id: 'book-survey', audience: 'agent-facing', domain: 'book', subject: 'project', method: 'test/global@1',
    authority: 'book-organizer', registrations: ['architectural-survey', 'organizing-focus', 'node-characterization'],
    destinations: ['guide'], objective: 'Assess coverage of the project.', resultContracts: [surveyContract.id], maintenance },
  guide: { id: 'guide', audience: 'human-facing', domain: 'architecture', subject: 'project', method: 'test/guide@1',
    objective: 'Explain isolation.', resultContracts: [null], maintenance },
  'architectural-survey': { ...account, id: 'architectural-survey', method: 'test/architecture@1', subject: 'architecture-set',
    domain: 'architecture', maintenance: { ...maintenance, dynamic: true }, objective: 'Investigate isolation.', resultContracts: [bookAccountResults[0]!.id] },
  'organizing-focus': { ...account, id: 'organizing-focus', identity: 'explicit', method: 'test/focus@1', subject: 'none',
    objective: 'Explain the organizing principle.', resultContracts: [bookAccountResults[1]!.id] },
  'node-characterization': { ...account, id: 'node-characterization', method: 'test/characterize@1', subject: 'node',
    objective: 'Place this page.', resultContracts: [bookAccountResults[2]!.id] },
};
const project = { kind: 'scope', scope: 'configured-project' } as const;
const request = (operation: string): InvocationRequest => ({ operation, subjects: [{ role: null, subject: project }],
  parameters: {}, context: [], resultContract: operations[operation]!.resultContracts![0]! });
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
              { kind: 'advise', advice: { target: binding(established.value as Attribute), grounds: 'Check lifetime as well as ownership.' } },
              { kind: 'evaluate', request: { operation: 'organizing-focus', result: focus, subjects: [] } }] };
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
    { lenses: {}, operations, evaluationRepertoires: { 'book-survey': ['organizing-focus'], 'organizing-focus': ['organizing-focus'] },
      repertoire: [{ operation: 'guide', implementation: 'dialog' }] });
  assert.equal(opened.status, 'opened');
  const { session } = opened;
  try {
    await session.execute({ kind: 'book-survey' });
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
    const result = await session.execute({ kind: 'book-survey', fresh: true });
    const startup = inputs[start]!;
    assert.equal(startup.review!.assessment, null);
    const reports = startup.responses.find(value => value.tool === 'contribution' && value.kind === 'reports');
    assert.ok(reports?.tool === 'contribution');
    assert.deepEqual((reports.value as { entries: { kind: string }[] }).entries.map(report => report.kind),
      ['work-note', 'source-relevance', 'book-survey']);
    const orientation = inputs[0]!.responses.find(value => value.tool === 'evidence')!.acquisitions![0]!;
    const history = (reports.value as { entries: { acquisition?: number; acquisitions?: number[] }[] }).entries;
    assert.equal(history[1]!.acquisition, orientation.index);
    assert.deepEqual(history[2]!.acquisitions, [orientation.index]);
    assert.equal(inputs[start + 1]!.review, undefined);
    assert.equal(inputs[start + 1]!.responses[0]!.tool, 'invalid-submission');
    assert.equal(result.kind, 'answer');
    assert.equal(run, 3);
  } finally { await session.close(); }
});

test('one survey registers independent architectural, focus and characterization work on a real project', async () => {
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, operations));
  const ledger = sessionLedger(store, evaluation.session);
  const entity = moduleEntity(store, evaluation.modules[0]!)!;
  const survey = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('book-survey')).invocation.id });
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
  const acquired = ledger.acquireAssessment(f, a0, 'support');
  const citation = acquired.entries[0]!.content[0]!.address;
  const family: SubmittedInvestigram = { key: 'work', qualification: caveat, bookObjects: [{ key: 'isolation', kind: 'book-tag' }],
    referents: [{ kind: 'book-object', object: { local: 'isolation' } }],
    items: [{ key: 'brief', type: 'prose', body: { text: 'Group accounts of isolated state.' } },
      { key: 'answer', type: 'organizing-focus', body: { title: 'Isolation', brief: 'Group accounts of isolated state.', summary: 'Guide readers to state boundaries.',
        decisions: ['Identify isolation'], grounds: ['The project separates state.'], alternatives: ['Group by file.'], uncertainties: ['Runtime isolation'] } },
      { key: 'definition', type: 'book-description', body: { name: 'Isolation', description: 'State kept private to a component.' } }],
    declarations: [{ key: 'brief', operation: 'add', target: { kind: 'book-object', object: brief.informand as typeof page.id, role: brief.key as BookRole },
      members: [member('brief')], grounds }, { key: 'definition', operation: 'add', target: { kind: 'book-object', object: { local: 'isolation' }, role: 'description' },
      members: [member('definition')], grounds: { text: 'The account identifies the relevant boundary.', support: [citation] } }, answer(focus)] };
  const definition = { investigram: publish(f, family), declaration: 'definition' };
  const target = ledger.association(definition).declaration.target;
  assert.equal(target.kind, 'book-object');
  assert.deepEqual(ledger.investigram(definition.investigram).referents, [{ kind: 'book-object', object: target.object }]);
  assert.equal(ledger.designations(focus)[0]!.declaration.members.length, 2);
  assert.throws(() => ledger.acquireAssessment(survey, definition, 'support'), InvalidAcquisition);
  const n = begin(node);
  ledger.acquireAssessment(n, definition, 'support');
  publish(n, { key: 'work', qualification: caveat, items: [
    { key: 'placement', type: 'book-tag-assignment', body: { tag: target.object, definitions: [definition] } },
    { key: 'answer', type: 'node-characterization', body: { summary: 'The page explains isolation.', grounds: ['Selected the isolation definition.'], uncertainties: ['Prospective page.'] } }],
    declarations: [{ key: 'place', operation: 'add', target: { kind: 'book-object', object: page.id, role: 'tag-assignment' },
      members: [member('placement')], grounds }, answer(node)] });
  assert.equal(ledger.entries(entity, ledger.entryAttribute(a0).key).length, 1);
  assert.equal(ledger.associations({ kind: 'book-object', object: page.id, role: 'tag-assignment' }, 'current').length, 1);
  assert.equal(ledger.designations(page.result).length, 0);
  assert.equal(new Set([author, focus, node].map(id => ledger.assessment(id)!.production)).size, 3);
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
    label: 'Recovery policy', meaning: 'Which state is restored after a failed increment?' }] });
  assert.ok(ledger.definedBy(k).some(value => value.maintainer === producer));
  assert.ok(ledger.production(a.id).deliveries.some(value => value.kind === 'attribute-catalogue'
    && value.purposes.includes('support') && !value.listed.includes(ledger.definedBy(k)[0]!.key)));
  assert.equal(ledger.assessment(node)!.support[0]!.inquiry, focus);
  assert.equal(ledger.assessment(focus)!.support[0]!.inquiry, author);
  ledger.abandon(survey, 'Independent work survives.');

  // Revise A's account. F keeps the tag definition and its grounds and
  // replaces only the attribution. Renewal of N is a separate status test.
  const before = ledger.assessment(focus)!;
  const revised = begin(author);
  revised.catalogue(entity);
  const successor = publish(revised, { key: 'work', qualification: caveat,
    items: [{ key: 'answer', type: 'architectural-survey', body: { summary: 'Recovery policy remains unknown despite an explicit concern.',
      responsibilities: ['Counter state'], interactions: ['Increment'], structuralContext: ['Project modules'], uncertainties: ['Runtime recovery'] } }],
    declarations: [{ key: 'a1', operation: 'supersede', target: { kind: 'entity', entity, attribute: ledger.entryAttribute(a0).key },
      displaces: [a0], members: [member('answer')], grounds }] });
  const fresh = begin(focus);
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
  const after = ledger.assessment(focus)!;
  assert.deepEqual(before.citations.find(value => 'declaration' in value.target && value.target.declaration === 'definition')!.support, [citation]);
  assert.deepEqual(after.citations.find(value => 'declaration' in value.target && value.target.declaration === 'definition'), citations[0]);
  assert.deepEqual(ledger.association(definition).declaration.grounds!.support, [citation]);
  assert.equal(after.support[0]!.assessment, ledger.assessment(author)!.id);
  assert.equal(ledger.standing(definition).state, 'standing');
  const reader = begin(node);
  assert.ok(reader.association(definition).assessment!.citations.some(value => value.support[0]?.investigram === successor));
  ledger.abandon(reader, 'Checked attribution');

  const inputs: DialogInput[] = [];
  const result = await conductDialog({ ledger, store, evidence: { lookup: id => store.lookup(id),
    query: () => ({ status: 'available', selected: [], records: [], limitations: [] }) },
    operation: { ...operations['book-survey']!, contract: surveyContract },
    invocation: ledger.invoke(request('book-survey'), { fresh: true }).invocation.id, check: async () => {},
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
  assert.ok(result.production.deliveries.some(value => value.kind === 'program-evidence' && value.query.kind === 'orientation'));
});

test('interrupting a controlled survey preserves reports and independent registration without an assessment', async () => {
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, operations));
  const ledger = sessionLedger(store, evaluation.session);
  const { invocation, result } = ledger.invoke(request('book-survey'));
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
  assert.deepEqual(ledger.reports('book', { production: handle.id }).entries, [note, relevance, progress]);
  assert.deepEqual(ledger.reports('book', { inquiry: result.id, kind: 'book-survey', after: relevance.position }).entries, [progress]);
  assert.equal(ledger.production(handle.id).deliveries[0]!.purposes[0], 'guidance');
  assert.throws(() => ledger.report(handle, { kind: 'work-note', text: 'Too late' }), /not open/);
});

test('a stopped survey keeps the registrations and note without exposing undispatched brief definitions', async () => {
  const { store, evaluation } = await discover(path.join(source, 'tsconfig.json'), [], (store, session) => sessionLedger(store, session, operations));
  const ledger = sessionLedger(store, evaluation.session);
  const { invocation } = ledger.invoke(request('book-survey'));
  const execution = await conductDialog({ ledger, store, invocation: invocation.id, check: async () => {},
    bounds: { ...investigationBounds, calls: 1 }, operation: { ...operations['book-survey']!, contract: surveyContract },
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
