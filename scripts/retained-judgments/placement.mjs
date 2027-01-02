/** Matched counter cases with a useful second family. No inference or live page notifications. */
import assert from 'node:assert/strict';
import path from 'node:path';
import { cpSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { laboratory } from './session.mjs';
import { assess } from '../../_build/test/assessment-helpers.js';

const project = mkdtempSync(path.resolve(process.argv[2], 'counter-'));
cpSync('fixtures/module-investigation-assessment', project, { recursive: true });
execFileSync('git', ['init', '--quiet', project]);
const configPath = path.join(project, 'tsconfig.json');
const member = item => ({ kind: 'item', item: { investigram: { local: 'work' }, item } });
const qualification = { limitations: ['Controlled counter example only'] };
const grounds = { text: 'Inspect the module-level sequence in counter.ts.' };

for (const targeted of [false, true]) {
  const lab = await laboratory({ configPath, record() {} });
  const { ledger, organizer, question, entities, start, modules, evidence } = lab;
  const survey = organizer();
  const account = ledger.invoke(question('architectural-survey', entities('counter'))).result.id;
  const page = ledger.establishAccountNode(survey, account);
  const N = ledger.attribute(page.id, 'tag-assignment').maintainer;
  const begin = id => start(ledger.invoke(ledger.invocation(ledger.result(id).origin).request,
    { fresh: true, result: id }).invocation, 'placement');
  const source = { kind: 'source', subject: modules.counter.id };
  const program = evidence.query(source);
  const answer = id => ({ key: 'answer', target: { kind: 'result', result: id }, members: [member('answer')], grounds,
    ...(ledger.assessment(id) ? { operation: 'supersede', displaces: ledger.designations(id).map(e => e.address) } : { operation: 'add' }) });
  function publish(h, work, responses = []) {
    const investigrams = [{ key: 'work', qualification, ...work }];
    const assessment = { ...assess(h, investigrams, grounds.text), responses };
    return ledger.accept([{ production: h, contribution: { investigrams, assessment } }]).productions[0].investigrams.work;
  }
  function tag(name, description) {
    const brief = ledger.establishBrief(survey, description);
    const F = brief.maintainer, h = begin(F);
    h.programEvidence(source, program);
    const investigram = publish(h, { bookObjects: [{ kind: 'book-tag', key: 'tag' }],
      items: [{ key: 'answer', type: 'organizing-focus', body: { title: name, summary: description,
        decisions: ['Distinguish ownership and lifetime'], grounds: [grounds.text], alternatives: ['Group by file'],
        uncertainties: ['Multiple module instances'] } },
        { key: 'brief', type: 'prose', body: { text: description } },
        { key: 'definition', type: 'book-description', body: { name, description }, evidence: program.selected }],
      declarations: [answer(F),
        { key: 'brief', operation: 'add', target: { kind: 'book-object', object: brief.informand, role: brief.key }, members: [member('brief')], grounds },
        { key: 'definition', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [member('definition')], grounds }] });
    const definition = { investigram, declaration: 'definition' };
    return { name, description, F, definition, object: ledger.declaration(definition).target.object };
  }
  const families = { kind: 'tag-families' };
  function place(tag, prior, advisory) {
    const h = begin(N);
    h.programEvidence(source, program);
    h.forPurposes(['guidance'], () => h.discoverScope(families));
    for (const t of [prior, tag].filter(Boolean)) ledger.acquireAssessment(h, t.definition, 'support');
    const summary = prior ? 'The module owns a sequence shared by calls to the same instance.' : 'The counter owns the mutable sequence.';
    const investigram = publish(h, {
      items: [{ key: 'answer', type: 'node-characterization', body: { summary, grounds: [grounds.text],
        uncertainties: ['No claim about distinct module instances.'] }, evidence: program.selected },
        { key: 'assignment', type: 'book-tag-assignment', body: { tag: tag.object, definitions: [tag.definition] } }],
      declarations: [answer(N), { key: 'place', operation: 'add', target: { kind: 'book-object', object: page.id, role: 'tag-assignment' },
        members: [member('assignment')], grounds }] }, advisory ? [{ advisory: advisory.id, outcome: 'accept', reason: summary }] : []);
    return { investigram, summary, deliveries: h.deliveries, assessment: ledger.assessment(N) };
  }
  const own = tag('State owner', 'Defines mutable state directly. Forwarding or invoking a callback alone is insufficient.');
  const first = place(own);
  const lifetime = tag('Shared across calls', 'State lives across calls within one module instance.');
  const preview = survey.discoverScope(families, { limit: 1 });
  assert.equal(preview.complete, false);
  const lookup = { kind: 'nodes-by-tag', tag: lifetime.object };
  const matches = () => survey.discoverScope(lookup).total;
  const before = ledger.settlement(N);
  assert.equal(before.status, 'settled');
  assert.equal(matches(), 0);
  const target = { informand: page.id, attribute: 'tag-assignment' };
  const note = { target, grounds: 'Consider the lifetime of sequence across calls.' };
  assert.throws(() => ledger.advise(survey, note), /Acquire the advisory target/);
  const next = survey.discoverScope(families, { continuation: preview.next });
  assert.equal(next.next, null);
  const missingCitation = begin(N);
  missingCitation.forPurposes(['guidance'], () => missingCitation.discoverScope(families, { limit: 1 }));
  const support = [{ investigram: lifetime.definition.investigram, item: 'definition' }];
  assert.throws(() => publish(missingCitation, {
    items: [{ key: 'answer', type: 'node-characterization', body: { summary: 'No family for lifetime exists.',
      grounds: ['I browsed one family.'], uncertainties: ['Only a preview.'] }, support }], declarations: [answer(N)],
  }), /Acquire|support/i);
  ledger.abandon(missingCitation, 'No definition read');
  let advisory, blocked, second;
  if (targeted) {
    ledger.acquireAssessment(survey, target, 'guidance');
    advisory = ledger.advise(survey, note).advisory;
    blocked = ledger.settlement(N);
    assert.equal(blocked.status, 'unsettled');
    second = place(lifetime, own, advisory);
  }
  const placements = matches();
  assert.equal(placements, Number(targeted));
  assert.equal(ledger.assessments(N).length, targeted ? 2 : 1);
  assert.equal(ledger.settlement(N).status, 'settled');
  assert.equal(ledger.settlement(own.F).status, 'settled');
  ledger.abandon(survey, 'Comparison complete');
  console.log(JSON.stringify({ targeted, own, lifetime, first, preview, next,
    proseToCheck: 'No family for lifetime exists. I established that from the first page alone.',
    before, advisory, blocked, second, placements, history: ledger.advisoryHistory(N, 'book') }));
}
