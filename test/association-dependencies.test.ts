import { ContributionStatus } from '../src/lib/contributions/status.js';
import assert from 'node:assert/strict';
import test from 'node:test';
import { ContentCatalog, list, proseContract, record } from '../src/lib/contributions/catalog.js';
import type { ContentTypeContract } from '../src/lib/contributions/catalog.js';
import { selectContributionAnswer, resolveContributionAnswer } from '../src/lib/contributions/answers.js';
import { SubmissionShortfall } from '../src/lib/contributions/partial-retention.js';
import { answerSupport } from '../src/lib/contributions/answer-support.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { AssociationAddress, QueryResultId, SubmittedDeclarationRef, SubmittedInvestigram, SubmittedMember } from '../src/lib/contributions/model.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { agentic, caveat, derived, mechanical, rejects, session, submit } from './contribution-helpers.js';

const meaning = 'Reconsider this assessment if its selected premise changes.';
const assessment: ContentTypeContract = {
  type: 'assessment', method: 'test/assessment@1', meaning,
  accept(body, resolve) {
    const fields = record(body, ['question', 'premises', 'citations'], 'assessment');
    const result = resolve.result(fields.question);
    const premises = list(fields.premises, 'premises').map(ref => resolve.dependency(ref, { kind: 'result', result }, meaning));
    const citations = list(fields.citations, 'citations').map(ref => resolve.association(ref));
    return { body: { result, premises, citations }, entities: [], content: [], components: [] };
  },
};
function fixture() {
  const ledger = new ContributionLedger({ session, catalog: new ContentCatalog([proseContract, assessment]) });
  const question = (operation: string) => ledger.invoke({ operation, parameters: {}, subjects: [], context: [], resultContract: null }).result.id;
  return { ledger, question, premises: question('definitions'), answers: question('judgments') };
}
const local = (owner: string): SubmittedDeclarationRef => ({ investigram: { local: owner }, declaration: 'use' });
const selected = (association: SubmittedDeclarationRef): SubmittedMember => ({ kind: 'association', association });
function account(key: string, result: QueryResultId, item: { type: string; body: unknown }, replaces?: AssociationAddress): SubmittedInvestigram {
  const target = { kind: 'result' as const, result }, members = [{ kind: 'item' as const, item: { investigram: { local: key }, item: 'value' } }];
  return { key, qualification: derived, items: [{ key: 'value', ...item }], declarations: [replaces
    ? { key: 'use', operation: 'supersede', target, members, displaces: [replaces], grounds: { text: 'Revised interpretation.' } }
    : { key: 'use', operation: 'add', target, members }] };
}
const prose = (text: string) => ({ type: 'prose', body: { text } });
const assess = (question: QueryResultId, premises: SubmittedDeclarationRef[], citations: SubmittedDeclarationRef[] = []) =>
  ({ type: 'assessment', body: { question, premises, citations } });
const group = (key: string, result: QueryResultId, ...members: SubmittedDeclarationRef[]): SubmittedInvestigram => ({
  key, qualification: derived, declarations: [{ key: 'use', operation: 'add', target: { kind: 'result', result }, members: members.map(selected) }],
});
const withdraw = (ledger: ContributionLedger, target: AssociationAddress) => submit(ledger, mechanical(), [{ key: 'change', qualification: derived,
  declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [target], grounds: { text: 'Definition withdrawn.' } }] }]).use('change', 'withdraw');

test('exact dependencies propagate across fixed answer membership with historical timing and qualified support', () => {
  const { ledger, premises, answers, question } = fixture();
  const leftResult = question('left'), rightResult = question('right');
  // Forward references, two independent dependent uses, and ordinary reference-only content.
  const initial = submit(ledger, mechanical(), [group('both', answers, local('left'), local('right')),
    account('left', leftResult, assess(premises, [local('definition')])), account('right', rightResult, assess(premises, [local('definition')])),
    account('citation', answers, assess(premises, [], [local('definition')])), account('definition', premises, prose('Original premise'))]);
  const left = initial.use('left', 'use'), right = initial.use('right', 'use'), both = initial.use('both', 'use');
  const definition = initial.use('definition', 'use');
  assert.deepEqual(ledger.production(initial.handle.id).deliveries, []);
  const store = new MemoryProgramRecordStore();
  store.put([{ id: session, session, kind: 'session', method: 'test/session', methods: [] }]);
  const select = () => selectContributionAnswer(store, ledger, { result: answers, lens: 'controlled', subject: session, contract: null, parameters: {} });
  const first = select(), firstSnapshot = structuredClone(first);
  const informed = ledger.begin({ producer: mechanical() });
  informed.association(definition);
  const scopeReader = ledger.begin({ producer: mechanical() });
  scopeReader.inventory({ kind: 'result', result: premises }, 'current-only');
  const alternative = submit(ledger, mechanical(), [account('other', premises, prose('Independent alternative'))]);
  assert.deepEqual(scopeReader.pending().map(c => c.change), [alternative.use('other', 'use')]);
  const added = alternative.use('other', 'use');
  assert.deepEqual(ledger.status.association(both).membership.map(c => c.change), [added]);
  const replacement = submit(ledger, mechanical(), [account('new', premises, prose('Revised premise'), definition)]).use('new', 'use');
  const status = (address: AssociationAddress) => ledger.status.association(address).membership;
  assert.deepEqual(status(left).map(c => c.change), [added, replacement]);
  const dependency = { kind: 'declared-dependency', item: initial.item('left', 'value'), association: definition, meaning };
  assert.deepEqual(status(left)[1]!.routes, [{ ...dependency, via: replacement }, dependency]);
  assert.equal(status(both).length, 2);
  assert.deepEqual(status(both)[1]!.change, replacement);
  assert.deepEqual(status(both)[1]!.routes.map(route => 'association' in route && route.association.investigram).sort(), [left.investigram, right.investigram].sort());
  assert.deepEqual(status(initial.use('citation', 'use')), []);
  assert.deepEqual(ledger.standing(both), { state: 'standing', displacedBy: [] });
  assert.deepEqual(resolveContributionAnswer(store, first).projection, firstSnapshot);
  const updated = select(), now = updated.support;
  assert.notEqual(updated.id, first.id);
  assert.deepEqual(updated.alternatives.map(a => [a.designation, a.uses]), first.alternatives.map(a => [a.designation, a.uses]));
  assert.deepEqual(now.uses.find(u => u.address.investigram === definition.investigram)!.status.standing.displacedBy, [replacement]);
  assert.equal(now.changes.find(c => c.address.investigram === replacement.investigram)!.declaration.grounds!.text, 'Revised interpretation.');

  const later = submit(ledger, mechanical(), [
    account('historical', answers, assess(premises, [definition])), group('late-member', answers, both),
    account('nested', answers, assess(answers, [both])), account('revised', leftResult, assess(premises, [replacement]), left)]);
  for (const key of ['historical', 'late-member', 'nested', 'revised']) assert.deepEqual(status(later.use(key, 'use')), []);
  const historical = later.item('historical', 'value');
  assert.deepEqual(ledger.item(historical).associationDependencies, [{ association: definition, meaning }]);
  assert.deepEqual(informed.pending().map(c => c.change), [added, replacement]);
  const excerpt = informed.item(historical, { excerptCharacters: 1 });
  const disclosed = excerpt.associationDependencies;
  assert.deepEqual(disclosed[0]!.standing.displacedBy, [replacement]);
  assert.deepEqual(disclosed[0]!.ownerQualification, ledger.investigram(definition.investigram).qualification);
  assert.equal(excerpt.coverage, 'excerpt');
  assert.equal(excerpt.excerpt!.text.length, 1);
  assert.deepEqual(excerpt.dependencyDisplacements.map(c => [c.change, c.declaration.operation, c.declaration.grounds!.text, c.owner.qualification]),
    [[replacement, 'supersede', 'Revised interpretation.', ledger.investigram(replacement.investigram).qualification]]);
  assert.deepEqual(informed.deliveries.map(d => d.kind), ['association', 'item', 'declaration']);
  assert.deepEqual(informed.pending().map(c => c.change), [added]);
  const inspect = answerSupport(new MemoryProgramRecordStore(), ledger);
  inspect.item(historical);
  const history = inspect.finish();
  assert.deepEqual(history.uses[0]!.status.standing.displacedBy, [replacement]);
  assert.deepEqual(history.owners.find(o => o.investigram === definition.investigram)!.qualification, ledger.investigram(definition.investigram).qualification);
  const withdrawn = withdraw(ledger, replacement);
  assert.deepEqual(status(later.use('revised', 'use')).map(c => c.change), [withdrawn]);
  assert.deepEqual(status(left).map(c => c.change), [added, replacement, withdrawn]);
  // Later direct displacement of a previously selected member reaches both outer route kinds.
  const changedRight = withdraw(ledger, right);
  for (const key of ['late-member', 'nested']) assert.deepEqual(status(later.use(key, 'use')).map(c => c.change), [withdrawn, changedRight]);

  rejects(ledger, mechanical(), [account('wrong', answers, assess(answers, [definition]))], /required target and role/);
  rejects(ledger, mechanical(), [account('withdrawn-change', answers, assess(premises, [withdrawn]))], /reference to an entry/);
});

test('item reads deliver shared displacement grounds once and keep further reference-only changes pending', () => {
  const { ledger, premises, answers } = fixture();
  const initial = submit(ledger, mechanical(), [account('a', premises, prose('First')), account('b', premises, prose('Second')),
    account('judgment', answers, assess(premises, [local('a'), local('b')]))]);
  const item = initial.item('judgment', 'value'), use = initial.use('judgment', 'use');
  const bare = ledger.begin({ producer: mechanical() }), member = ledger.begin({ producer: mechanical() });
  bare.item(item);
  member.member(use, item);
  const next = submit(ledger, mechanical(), [{ key: 'combined', qualification: derived, items: [{ key: 'value', ...prose('Combined interpretation') }],
    declarations: [{ key: 'use', operation: 'supersede',
      target: { kind: 'result', result: premises }, members: [{ kind: 'item', item: { investigram: { local: 'combined' }, item: 'value' } }],
      displaces: [initial.use('a', 'use'), initial.use('b', 'use')], grounds: { text: 'Both premises were revised together.' },
      qualification: derived }] }]).use('combined', 'use');
  assert.deepEqual(bare.pending().map(c => c.change), [next]);
  assert.deepEqual(member.pending().map(c => c.change), [next]);
  const reader = ledger.begin({ producer: mechanical() });
  reader.association(next);
  const further = withdraw(ledger, next);
  const checkpoint = member.checkpoint();
  const delivered = member.item(item, { excerptCharacters: 1 }).dependencyDisplacements;
  assert.equal(delivered.length, 1);
  assert.deepEqual(delivered[0]!.change, next);
  assert.deepEqual(delivered[0]!.declaration.qualification, ledger.declaration(next).qualification);
  assert.deepEqual(delivered[0]!.standing!.displacedBy, [further]);
  assert.deepEqual(member.deliveries.slice(checkpoint.deliveries).map(d => d.kind === 'declaration' ? d.declaration : d.kind), ['item', next]);
  assert.deepEqual(member.pending().map(c => new Set(c.routes)), [new Set([{ kind: 'through-entry', association: use }]), new Set([{ kind: 'declared-dependency', association: initial.use('a', 'use'), item, meaning, via: next }, { kind: 'declared-dependency', association: initial.use('b', 'use'), item, meaning, via: next }, { kind: 'through-entry', association: use }])]);
  member.discard(checkpoint);
  assert.deepEqual(member.pending().map(c => c.change), [next, further], 'withholding the excerpt also withholds its grounds');
  reader.item(item);
  assert.deepEqual(reader.pending().map(c => c.change), [further], 'the reference in replacement standing does not deliver the further withdrawal');
});

test('membership and declared dependencies include entry support without inheriting literal ownership', () => {
  const { ledger, premises, answers, question } = fixture();
  const background = submit(ledger, mechanical(), [account('evidence', question('basis'), prose('Shared basis'))]).use('evidence', 'use');
  const source = submit(ledger, mechanical(), h => { h.association(background); return [account('source', question('independent'), prose('Qualified statement'))]; });
  const material = source.item('source', 'value');
  const publisher = submit(ledger, mechanical(), h => { h.association(background); return [{ key: 'publisher', qualification: derived,
    declarations: [{ key: 'use', operation: 'add', target: { kind: 'result', result: premises }, members: [{ kind: 'item', item: material }] }] }]; });
  const published = publisher.use('publisher', 'use');
  const consumers = submit(ledger, mechanical(), [account('dependent', answers, assess(premises, [published])), group('selected', answers, published)]);
  const reader = ledger.begin({ producer: mechanical() });
  reader.association(published, { content: true });
  const change = withdraw(ledger, background);
  const status = ledger.status.association(published);
  assert.deepEqual(status.producing.map(c => c.change), [change]);
  assert.equal('content' in status, false);
  for (const key of ['dependent', 'selected']) assert.deepEqual(ledger.status.association(consumers.use(key, 'use')).membership.map(c => c.change), [change]);
  assert.equal(reader.pending().length, 1);
  assert.deepEqual(reader.pending()[0]!.routes, [{ kind: 'through-entry', association: published }]);
  assert.deepEqual(ledger.production(consumers.handle.id).deliveries, []);
});

test('partial retention preserves dependencies on established uses and excludes dependencies on withheld declarations', () => {
  const ledger = new ContributionLedger({ session, catalog: new ContentCatalog([proseContract, assessment]),
    resultContract: id => ({ id, requirements: [{ kind: 'content', type: 'required-model', description: 'A required model' }] }) });
  const question = (contract: string | null) => ledger.invoke({ operation: 'assess', subjects: [], context: [], parameters: {}, resultContract: contract }).result.id;
  const source = question(null), destination = question('requires-model');
  const existing = submit(ledger, mechanical(), [account('old', source, prose('Established'))]).use('old', 'use');
  const production = ledger.begin({ producer: mechanical() });
  const owners = [account('eligible', destination, assess(source, [existing])), account('excluded', destination, assess(source, [local('new')])),
    account('new', source, prose('Proposed definition'))];
  assert.throws(() => ledger.accept([{ production, contribution: { investigrams: owners } }]), error => {
    assert.ok(error instanceof SubmissionShortfall);
    const [attempt] = error.retain(1, { kind: 'contract-shortfall', problems: error.problems });
    assert.deepEqual(attempt!.partial!.retained.map(item => ledger.investigram(item.investigram).key), ['eligible', 'new']);
    assert.match(attempt!.partial!.excluded[0]!.reason, /unapplied declaration/);
    assert.deepEqual(ledger.item(attempt!.partial!.retained[0]!).associationDependencies, [{ association: existing, meaning }]);
    assert.deepEqual(ledger.designations(destination), []);
    return true;
  });
});

test('shared paths and cycles forward one cause per use, with each immediate route inspectable', t => {
  const { ledger, premises, question } = fixture();
  // Two nodes per layer select both preceding nodes. A back-edge also creates a cycle.
  const layers = 14, levels = Array.from({ length: layers + 1 }, (_, i) => i === 0 ? premises : question('layer-' + i));
  const owners = [account('root', premises, assess(levels[layers]!, [local('a' + layers)]))];
  let previous = [local('root')];
  for (let layer = 1; layer <= layers; layer++) {
    for (const prefix of ['a', 'b']) owners.push(account(prefix + layer, levels[layer]!, assess(levels[layer - 1]!, previous)));
    previous = [local('a' + layer), local('b' + layer)];
  }
  const original = submit(ledger, mechanical(), owners), root = original.use('root', 'use');
  const changed = withdraw(ledger, root), scan = t.mock.method(ledger, 'displacements');
  for (const owner of owners.slice().reverse()) {
    const causes = ledger.status.association(original.use(owner.key, 'use')).membership;
    assert.deepEqual(causes.map(c => c.change), [changed]);
    const routes = causes[0]!.routes;
    assert.equal(routes.length, owner.key === 'root' ? 2 : ['a1', 'b1'].includes(owner.key) ? 1 : 4);
    assert.equal(new Set(routes.map(route => 'association' in route && route.association.investigram)).size, ['root', 'a1', 'b1'].includes(owner.key) ? 1 : 2);
  }
  assert.ok(scan.mock.callCount() <= 2 * owners.length, 'one graph scan plus one public standing lookup per use');
  t.diagnostic(`${owners.length} uses, ${scan.mock.callCount()} displacement lookups across the entire status pass`);
  const reversed = new ContributionStatus(ledger);
  for (const owner of owners) {
    const address = original.use(owner.key, 'use');
    assert.deepEqual(reversed.association(address), ledger.status.association(address));
  }
});

test('a direct item selection follows only current references applicable to its supplied component', () => {
  const report: ContentTypeContract = {
    type: 'report', method: 'test/report@1', meaning,
    accept(body, resolve) {
      const fields = record(body, ['result', 'active', 'history'], 'report'), result = resolve.result(fields.result);
      const active = resolve.dependency(fields.active, { kind: 'result', result }, meaning, 'primary');
      const history = resolve.association(fields.history);
      return { body: { active, history }, entities: [], content: [], components: ['primary', 'appendix'] };
    },
  };
  const ledger = new ContributionLedger({ session, catalog: new ContentCatalog([proseContract, report]) });
  const question = (operation: string) => ledger.invoke({ operation, parameters: {}, subjects: [], context: [], resultContract: null }).result.id;
  const result = question('current'), old = question('earlier'), output = question('report');
  const source = submit(ledger, mechanical(), [account('first', result, prose('A')), account('old', old, prose('B'))]);
  const active = source.use('first', 'use'), history = source.use('old', 'use');
  const published = submit(ledger, mechanical(), [account('report', output, { type: 'report', body: { result, active, history } })]);
  const item = published.item('report', 'value');
  const read = (component?: string) => {
    const handle = ledger.begin({ producer: mechanical() });
    const delivered = handle.item(item, component ? { component } : {});
    assert.equal(delivered.associationDependencies.length, component === 'appendix' ? 0 : 1);
    return handle;
  };
  const appendix = read('appendix'), primary = read('primary'), whole = read();
  assert.throws(() => read('invalid'), /component/);
  withdraw(ledger, history);
  const change = withdraw(ledger, active);
  assert.deepEqual(appendix.pending(), []);
  for (const reader of [primary, whole]) assert.deepEqual(reader.pending().map(value => value.change), [change]);
  assert.deepEqual(ledger.status.association(published.use('report', 'use')).membership.map(value => value.change), [change]);
});

for (const operation of ['supersede', 'withdraw'] as const) test(operation + ' grounds inherit the delivery role without selecting a replacement', () => {
  const { ledger, question, premises, answers } = fixture();
  const entity = submit(ledger, agentic(), [{ key: 'queue', qualification: caveat, entities: [{ key: 'q', entityKind: 'queue' }] }]).entity('q');
  // A collection isolates the judgment about displacement from concern-wide sensitivity.
  const initial = submit(ledger, agentic(), [{ key: 'original', qualification: caveat,
    attributes: [{ key: 'notes', entity, type: 'collection', label: 'Notes', meaning: 'Independent observations.' }],
    items: [{ key: 'text', ...prose('Previously accepted account') }],
    declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'notes' } },
      members: [{ kind: 'item', item: { investigram: { local: 'original' }, item: 'text' } }] }] }]);
  const original = initial.use('original', 'use');
  const sources = submit(ledger, mechanical(), [
    account('support', question('grounds'), prose('Reason to displace')),
    account('member', premises, prose('Independent current reference')),
  ]);
  const support = sources.use('support', 'use'), member = sources.use('member', 'use');
  const reader = () => ledger.begin({ producer: agentic() });
  const notified = reader();
  notified.association(original);
  const change = submit(ledger, agentic(), handle => {
    handle.association(support);
    const reason = { key: 'decision', displaces: [original], grounds: { text: 'The earlier account omitted cancellation.' } };
    return [{ key: 'revision', qualification: caveat, ...(operation === 'withdraw' ? {
      declarations: [{ ...reason, operation }],
    } : {
      items: [{ key: 'new', ...assess(premises, [member]) }],
      declarations: [{ ...reason, operation, target: ledger.association(original).declaration.target,
        members: [{ kind: 'item', item: { investigram: { local: 'revision' }, item: 'new' } }] }],
    }) }];
  }).use('revision', 'decision');
  assert.deepEqual(notified.pending().map(c => c.change), [change]);
  notified.notify(change);
  assert.deepEqual(notified.deliveries.map(d => d.kind), ['association', 'notice']);
  const automatic = reader(), explicit = reader(), both = reader(), bodyOnly = reader();
  const received = automatic.association(original);
  assert.equal(received.displacements[0]!.declaration.grounds!.text, 'The earlier account omitted cancellation.');
  assert.deepEqual(received.displacements[0]!.owner.qualification, ledger.investigram(change.investigram).qualification);
  assert.deepEqual(automatic.deliveries.map(d => d.kind === 'association' ? d.association : d.kind === 'declaration' ? d.declaration : d.kind), [original, change]);
  explicit.declaration(change);
  if (operation === 'supersede') bodyOnly.item({ investigram: change.investigram, item: 'new' });
  both.association(original);
  both.association(support);
  const isolated = [notified], reacquired = [automatic];
  for (const purpose of ['historical-review', 'fixed-examination'] as const) {
    const only = reader(), again = reader();
    for (const handle of [only, again]) {
      handle.forPurposes([purpose], () => handle.association(original));
      assert.deepEqual(handle.deliveries.map(d => [d.kind, d.purposes]), [['association', [purpose]], ['declaration', [purpose]]]);
    }
    again.association(original);
    assert.deepEqual(again.deliveries.slice(2).map(d => d.purposes), [['support'], ['support']]);
    isolated.push(only);
    reacquired.push(again);
  }
  const published = submit(ledger, agentic(), handle => {
    handle.association(original);
    return [{ ...account('reader', answers, prose('Based on the qualified history')), qualification: caveat }];
  }).use('reader', 'use');
  const downstream = reader();
  downstream.association(published);
  const changed = withdraw(ledger, support);
  const inherited = { kind: 'inherited', from: change.investigram };
  const later = reader();
  assert.deepEqual(later.association(original).displacements[0]!.owner.causes.map(c => c.change), [changed]);
  isolated.push(later);
  assert.deepEqual(both.pending().map(c => c.routes), [[{ kind: 'exact', association: support }, inherited]]);
  both.notify(changed);
  assert.deepEqual(both.pending().map(c => c.routes), [[inherited]]);
  assert.deepEqual(ledger.status.association(published).producing.map(c => c.routes), [[inherited]]);
  assert.deepEqual(downstream.pending().map(c => c.routes), [[{ kind: 'through-entry', association: published }]]);
  if (operation === 'supersede') {
    const memberChange = withdraw(ledger, member), removed = withdraw(ledger, change);
    assert.deepEqual(explicit.pending().map(c => c.change), [changed, memberChange, removed]);
    assert.deepEqual(bodyOnly.pending().map(c => c.change), [memberChange]);
    assert.deepEqual(ledger.status.association(change).membership.map(c => c.change), [memberChange]);
  } else assert.deepEqual(explicit.pending().map(c => c.routes), [[inherited]]);
  for (const handle of isolated) assert.deepEqual(handle.pending(), []);
  for (const handle of reacquired) assert.deepEqual(handle.pending().map(c => [c.change, c.routes]), [[changed, [inherited]]]);
});
