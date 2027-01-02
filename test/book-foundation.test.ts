import { ScriptedContributionAgent, assessedReply } from './contribution-agent.js';
import { publishAssessments } from './assessment-helpers.js';
import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import type { ContentTypeContract } from '../src/lib/contributions/catalog.js';
import { ContentCatalog, identificationContract, proseContract, record } from '../src/lib/contributions/catalog.js';
import { bookContentContracts } from '../src/lib/contributions/book-content.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { InvestigationCatalog } from '../src/lib/contributions/investigations.js';
import { captureInvestigations } from '../src/lib/contributions/investigations.js';
import { InvalidAcquisition, InvalidContribution, UnauthorizedContribution } from '../src/lib/contributions/model.js';
import type { InvestigramId, InvocationId, DeclarationAddress, BookNodeId, InvocationRequest, SubjectRef, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import { observation, fixtureMethods, contextRecord, agentic, caveat, discoverModule, session, submit } from './contribution-helpers.js';

const contracts: InvestigationCatalog = {
  observe: observation,
  'organizing-focus': { ...observation, id: 'organizing-focus', domain: 'book', identity: 'explicit', subjects: [],
    cardinality: 'none', audience: 'agent-facing', authority: 'book-account' },
  'node-characterization': { ...observation, id: 'node-characterization', audience: 'agent-facing', authority: 'book-account',
    domain: 'book', subjects: ['book-node'] },
  overview: { id: 'overview', maintenance: { answers: 'may-be-empty', dynamic: true }, audience: 'human-facing', domain: 'architecture', subjects: ['entity', 'scope'], cardinality: 'unordered-nonempty', parameters: { perspective: { meaning: 'The perspective to explain', choices: ['responsibility', 'interaction'] } }, resultContracts: [null] },
  survey: { id: 'survey', maintenance: { answers: 'may-be-empty', dynamic: true }, audience: 'agent-facing', domain: 'book', subjects: ['scope'], cardinality: 'one', parameters: {}, resultContracts: [null], authority: 'book-organizer', registrations: ['architectural-survey', 'organizing-focus', 'node-characterization'] },
  'architectural-survey': { id: 'architectural-survey', maintenance: { answers: 'may-be-empty', dynamic: true }, audience: 'agent-facing', domain: 'architecture', subjects: ['entity', 'scope'], cardinality: 'unordered-nonempty', parameters: {}, resultContracts: [null], authority: 'book-account' },
  rationale: { id: 'rationale', maintenance: { answers: 'may-be-empty', dynamic: true }, audience: 'agent-facing', domain: 'book', subjects: ['book-object'], cardinality: 'unordered-nonempty', parameters: {}, resultContracts: [null], authority: 'book-account' },
  explain: { id: 'explain', maintenance: { answers: 'may-be-empty', dynamic: true }, audience: 'human-facing', domain: 'subjects', subjects: ['content', 'designation', 'investigram'], cardinality: 'unordered-nonempty', parameters: {}, resultContracts: [null] },
};
const create = (...extra: ContentTypeContract[]) => new ContributionLedger({ session, ...fixtureMethods, resolvesRecord: id => id === contextRecord, investigations: contracts, catalog: new ContentCatalog([proseContract, identificationContract, ...bookContentContracts, ...extra]), authorizesNativeIdentity: () => true });
const project: SubjectRef = { kind: 'scope', scope: 'configured-project' };
const request = (operation: string, subjects: readonly SubjectRef[] = [project], parameters: InvocationRequest['parameters'] = {}): InvocationRequest => ({ operation, subjects: subjects.map(subject => ({ subject, role: null })), parameters, resultContract: null, context: [] });
const localItem = (owner: string, item: string) => ({ kind: 'item' as const, item: { investigram: { local: owner }, item } });
const localObject = (local: string) => ({ local });

function mixed(ledger: ContributionLedger) {
  const module = discoverModule(ledger).entity('module');
  const survey = ledger.invoke(request('survey')), architecture = ledger.invoke(request('architectural-survey', [{ kind: 'entity', entity: module }]));
  const result = submit(ledger, agentic(), [{ key: 'independent', qualification: caveat,
    items: [
      { key: 'architecture', type: 'prose', body: { text: 'Calls share one admission state.' }, qualification: caveat, referents: [module] },
    ], attributes: [{ key: 'admission', entity: module, type: 'concern', label: 'admission', meaning: 'Admission' }],
    declarations: [
      { key: 'account', operation: 'add', target: { kind: 'result', result: architecture.result.id }, members: [localItem('independent', 'architecture')], qualification: caveat },
      { key: 'entity-account', operation: 'add', target: { kind: 'entity', entity: module, attribute: { local: 'admission' } }, members: [localItem('independent', 'architecture')], qualification: caveat },
    ] }], { invocation: architecture.invocation.id });
  const book = submit(ledger, agentic(), handle => {
    handle.association(result.use('independent', 'account'), { content: true });
    return [{ key: 'guide', qualification: caveat,
    items: [{ key: 'book', type: 'prose', body: { text: 'Place admission beside scheduling.' }, referents: [module] }],
    declarations: [
      { key: 'coverage', operation: 'add', target: { kind: 'result', result: survey.result.id }, members: [localItem('guide', 'book'), { kind: 'item', item: result.item('independent', 'architecture') }] },
    ], options: [{ key: 'next', meaning: 'Book next step', request: request('survey') }] }]; }, { invocation: survey.invocation.id });
  return { module, survey, architecture, result, book };
}

test('inquiry declaration validates before registration and normalizes unordered subject sets', () => {
  const ledger = create(), module = discoverModule(ledger).entity('module');
  const a = request('overview', [project, { kind: 'entity', entity: module }], { perspective: 'responsibility' });
  const first = ledger.invoke(a), same = ledger.invoke({ ...a, subjects: [a.subjects[1]!, a.subjects[0]!, a.subjects[1]!] });
  assert.equal(same.result.id, first.result.id);
  assert.equal(first.invocation.audience, 'human-facing');
  assert.equal(first.invocation.domain, 'architecture');
  const changed = ledger.invoke({ ...a, parameters: { perspective: 'interaction' } });
  assert.notEqual(changed.result.id, first.result.id);
  assert.throws(() => ledger.invoke({ ...a, parameters: { perspective: 'invented' } }), InvalidContribution);
  assert.throws(() => ledger.invoke({ ...a, subjects: [] }), InvalidContribution);
  const page = ledger.registerPage(a);
  assert.equal(ledger.registerPage({ ...a, subjects: [...a.subjects].reverse() }).id, page.id);
  assert.equal(ledger.invoke(a, { fresh: true }).result.id, first.result.id);
  assert.equal(ledger.registerPage(a).id, page.id);
  assert.equal(ledger.productions().length, 1, 'registration performed no investigation');
  assert.equal(ledger.associations({ kind: 'book-object', object: page.id, role: 'any' }, 'all').length, 0);
  assert.throws(() => ledger.registerPage(request('architectural-survey')), /human-facing/);
  assert.throws(() => captureInvestigations({ ...contracts, bad: { ...contracts.survey!, id: 'bad', domain: 'architecture' } }), /authority/);
});

test('independent Architecture and Book outputs preserve contract domains and every direct retained acquisition boundary', () => {
  const ledger = create(), { result, book, architecture, survey, module } = mixed(ledger);
  const consumer = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  assert.equal(ledger.item(result.item('independent', 'architecture')).domain, 'architecture');
  assert.equal(ledger.item(book.item('guide', 'book')).domain, 'book');
  assert.deepEqual(consumer.retainedItems(book.handle.id), { listed: [], next: null });
  assert.deepEqual(consumer.retainedItems(result.handle.id), { listed: [result.item('independent', 'architecture')], next: null });
  assert.equal(consumer.deliveries.length, 0);
  const acquired = consumer.item(result.item('independent', 'architecture'));
  assert.equal(acquired.owner.producer.method, result.handle.producer.method);
  assert.ok(acquired.owner.origin);
  assert.ok(acquired.owner.qualification);
  assert.deepEqual(acquired.owner.withheld, []);
  assert.deepEqual(consumer.discover(module), { referent: module, handles: [result.item('independent', 'architecture')], complete: false, withheld: 1 });
  assert.equal(consumer.forPurposes(['historical-review'], () => consumer.designations(architecture.result.id, { content: true })).length, 1);
  for (const acquire of [
    () => consumer.item(book.item('guide', 'book')),
    () => consumer.association(book.use('guide', 'coverage'), { content: true }),
    () => consumer.member(book.use('guide', 'coverage'), result.item('independent', 'architecture')),
    () => consumer.declaration(book.use('guide', 'coverage')),
    () => consumer.investigram(book.investigram('guide')),
    () => consumer.parts(book.investigram('guide')),
    () => consumer.metadata({ investigram: book.investigram('guide'), metadata: 'option', key: 'next' }),
    () => consumer.inventory({ kind: 'result', result: survey.result.id }, 'all-history'),
    () => consumer.notify(book.use('guide', 'coverage')),
  ]) {
    const before = consumer.deliveries;
    assert.throws(acquire, InvalidAcquisition);
    assert.deepEqual(consumer.deliveries, before, 'refused acquisition recorded no partial exposure');
  }
  assert.throws(() => ledger.invoke({ ...request('architectural-survey'), context: [{ kind: 'investigram', investigram: book.investigram('guide') }] }), /only its subjects/);
  const explanatory = ledger.invoke(request('explain', [{ kind: 'content', item: result.item('independent', 'architecture'), component: null }, { kind: 'content', item: book.item('guide', 'book'), component: null }]));
  assert.equal(explanatory.invocation.domain, 'book');
  assert.equal(ledger.invoke(request('explain', [{ kind: 'content', item: result.item('independent', 'architecture'), component: null }])).invocation.domain, 'architecture');
});

function independentAnswers(ledger: ContributionLedger) {
  const { result, survey } = mixed(ledger);
  const peer = ledger.invoke(request('architectural-survey'));
  const alternative = submit(ledger, agentic(), [{ key: 'other', qualification: caveat,
    items: [{ key: 'claim', type: 'prose', body: { text: 'Each call owns admission.' } },
      { key: 'sibling', type: 'prose', body: { text: 'Unrelated observation.' } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: peer.result.id },
      members: [localItem('other', 'claim')] }] }], { invocation: peer.invocation.id });
  const answers = [
    { entry: result.use('independent', 'account'), item: result.item('independent', 'architecture') },
    { entry: alternative.use('other', 'answer'), item: alternative.item('other', 'claim') },
  ];
  return { answers, survey, architecture: ledger.invoke(request('observe')), sibling: alternative.item('other', 'sibling') };
}

for (const mode of ['content', 'designation'] as const) test('explicit ' + mode + ' comparisons preserve standing and domain restrictions', () => {
  const ledger = create(), { answers, survey, architecture, sibling } = independentAnswers(ledger);
  const observer = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  for (const { entry, item } of answers) observer.member(entry, item);
  const targets = answers.map(({ entry, item }) => mode === 'content' ? { kind: mode, item, component: null }
    : { kind: mode, association: entry });
  const compare = (invocation: InvocationId, key: string) => submit(ledger, agentic(), handle => {
    for (const { entry, item } of answers) handle.member(entry, item);
    return [{ key: 'comparison', qualification: caveat,
      items: [{ key, type: 'prose', body: { text: 'Comparison by ' + key }, referents: targets }] }];
  }, { invocation }).item('comparison', key);
  const privateNote = compare(survey.invocation.id, 'private');
  const broad = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const reader = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  for (const target of targets) {
    assert.deepEqual(broad.references(target).matches, [{ ...privateNote, target }]);
    const page = reader.references(target);
    assert.equal(page.withheld, 1);
    assert.deepEqual(page.matches, []);
    assert.ok(!JSON.stringify(page).includes(privateNote.investigram));
  }
  assert.equal(broad.references({ kind: 'content', item: sibling, component: null }).total, 0);
  assert.throws(() => reader.item(privateNote), InvalidAcquisition);
  assert.match(JSON.stringify(broad.item(privateNote)), /Comparison by private/);
  const visible = compare(architecture.invocation.id, 'visible');
  for (const { entry, item } of answers) {
    const target = { kind: 'designation', association: entry } as const;
    assert.equal(reader.references(target).total, mode === 'content' ? 0 : 1);
    assert.equal(reader.references(target, 'inclusive').matches[0]!.investigram, visible.investigram);
    const delivery = reader.member(entry, item, { excerptCharacters: 10 });
    assert.equal(delivery.item.coverage, 'excerpt');
    assert.equal(delivery.association.status.standing.state, 'standing');
    assert.deepEqual([...delivery.association.status.membership, ...delivery.association.status.producing], []);
    assert.doesNotMatch(JSON.stringify(delivery), /Comparison by/);
  }
  assert.match(JSON.stringify(reader.item(visible)), /Comparison by visible/);
  assert.deepEqual(ledger.status.pending(observer), []);
  assert.equal(observer.notifyRestricted(), null);
});

test('incompatible designation and cross-domain support reject the whole pool atomically', () => {
  const ledger = create(), { survey, architecture, result, book } = mixed(ledger);
  for (const content of [
    { key: 'bad', qualification: caveat, declarations: [{ key: 'answer', operation: 'add', qualification: caveat, target: { kind: 'result', result: survey.result.id }, members: [{ kind: 'item', item: result.item('independent', 'architecture') }] }] },
    { key: 'bad', qualification: caveat, declarations: [{ key: 'answer', operation: 'add', qualification: caveat, target: { kind: 'result', result: architecture.result.id }, members: [{ kind: 'item', item: book.item('guide', 'book') }] }] },
    { key: 'bad', qualification: caveat, items: [{ key: 'account', type: 'prose', qualification: caveat, body: { text: 'Not architectural evidence' }, support: [book.item('guide', 'book')] }] },
    { key: 'bad', qualification: caveat, items: [{ key: 'account', type: 'prose', acceptanceContract: 'not-permitted', qualification: caveat, body: { text: 'Claim' } }] },
  ]) {
    for (const invocation of [architecture.invocation, survey.invocation]) {
      const handle = ledger.begin({ producer: agentic(), invocation: invocation.id });
      const before = JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]);
      assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [content] } }]), InvalidContribution);
      assert.equal(JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]), before);
    }
  }
});

test('only an Architecture producer can introduce an Entity, including in bundled and mixed submissions', () => {
  const ledger = create(), { module, survey, architecture, result, book } = mixed(ledger);
  const explain = (item: ReturnType<typeof book.item>) => ledger.invoke(request('explain', [{ kind: 'content', item, component: null }]));
  const editorial = explain(book.item('guide', 'book')), technical = explain(result.item('independent', 'architecture'));
  const begin = (invocation: InvocationId) => ledger.begin({ producer: agentic(), invocation });
  const independent = begin(technical.invocation.id), organizer = begin(survey.invocation.id);
  const introduction = (key: string, modality?: string) => ({ key, qualification: caveat,
    entities: [{ key, entityKind: 'mechanism', ...(modality ? { modality } : {}) }] });
  const account = { production: independent, contribution: { investigrams: [introduction('mechanism')] } };
  const tag = { key: 'map', qualification: caveat, referents: [module], bookObjects: [{ key: 'tag', kind: 'book-tag' }],
    items: [{ key: 'tag', type: 'book-description', body: { name: 'Control', description: 'How calls coordinate.' } }],
    declarations: [{ key: 'tag', operation: 'add', target: { kind: 'book-object', object: localObject('tag'), role: 'description' },
      members: [localItem('map', 'tag')] }] };
  const snapshot = () => [ledger.position, ledger.entities(), ledger.investigrams(), ledger.registrations(), ledger.bookObjects()];
  const prior = snapshot();
  for (const modality of [undefined, 'implemented', 'intended', 'hypothetical']) {
    const proposal = { investigrams: [introduction('lead', modality)] };
    assert.throws(() => ledger.accept([{ production: begin(editorial.invocation.id), contribution: proposal }]), UnauthorizedContribution);
    assert.throws(() => ledger.accept([{ production: organizer, contribution: proposal }]), UnauthorizedContribution);
    const bundled = { production: organizer, contribution: {
      inquiries: [{ key: 'new', request: { operation: 'architectural-survey', subjects: [project] } }],
      investigrams: [tag, ...proposal.investigrams],
    } };
    for (const pool of [[bundled], [account, bundled], [bundled, account]]) {
      assert.throws(() => ledger.accept(pool), UnauthorizedContribution);
      assert.deepEqual(snapshot(), prior);
    }
  }
  assert.equal(ledger.designations(architecture.result.id).length, 1);
  const entity = publishAssessments(ledger, [account]).productions[0]!.entities.mechanism!;
  assert.equal(ledger.entity(entity).entityKind, 'mechanism');
  const registered = ledger.registerInquiry(organizer, request('architectural-survey', [{ kind: 'entity', entity }]));
  assert.equal(registered.invocation.domain, 'architecture');
  organizer.association(result.use('independent', 'account'), { content: true });
  const receipt = publishAssessments(ledger, [{ production: organizer, contribution: { investigrams: [{
    key: 'guide', qualification: caveat, referents: [entity],
    attributes: [{ key: 'location', entity, type: 'concern', label: 'Location', meaning: 'Where to read about the mechanism' }],
    declarations: [{ key: 'entry', operation: 'add', target: { kind: 'entity', entity, attribute: localObject('location') },
      members: [{ kind: 'item', item: result.item('independent', 'architecture') }] }],
  }] } }]).productions[0]!;
  assert.equal(ledger.entries(entity, receipt.attributes!.location!)[0]!.declaration.domain, 'book');
});

test('a legitimate Architecture production cannot authorize Book authorship in the same pool', () => {
  const ledger = create(), { survey, architecture, result, book } = mixed(ledger);
  const independent = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  const organizer = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const item = { key: 'text', type: 'prose', body: { text: 'An independent observation.' } };
  const permitted = { key: 'permitted', qualification: caveat, items: [item] };
  const account = { production: independent, contribution: { investigrams: [{ ...permitted, key: 'account' }] } };
  const selection = { key: 'designation', operation: 'add', target: { kind: 'result', result: architecture.result.id },
    members: [{ kind: 'item', item: result.item('independent', 'architecture') }] };
  const before = ledger.position;
  for (const forbidden of [
    { declarations: [selection] },
    { items: [{ ...item, qualification: caveat }] },
    { declarations: [{ ...selection, members: [localItem('account', 'text')], qualification: caveat }] },
  ]) {
    assert.throws(() => ledger.accept([account, { production: organizer, contribution: {
      investigrams: [permitted, { key: 'forbidden', qualification: caveat, ...forbidden }] } }]), InvalidContribution);
    assert.equal(ledger.position, before);
  }
  assert.throws(() => ledger.accept([{ production: independent, contribution: { investigrams: [{
    key: 'retract', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw',
      displaces: [result.use('independent', 'account')], grounds: { text: 'Book rationale', support: [book.item('guide', 'book')] } }],
  }] } }]), InvalidContribution);
  assert.equal(ledger.position, before);
  assert.equal(ledger.standing(result.use('independent', 'account')).state, 'standing');
  publishAssessments(ledger, [account]);
  organizer.association(result.use('independent', 'account'), { content: true });
  publishAssessments(ledger, [{ production: organizer, contribution: { investigrams: [permitted] } }]);
  assert.equal(ledger.position, before + 2);
});

test('only their maintaining Architecture inquiry can revise architectural uses', () => {
  const ledger = create(), { result, architecture, survey, book } = mixed(ledger);
  for (const old of [result.use('independent', 'entity-account'), result.use('independent', 'account')]) {
    for (const operation of ['withdraw', 'supersede'] as const) {
      const handle = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
      const before = JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]);
      const declaration = { key: 'change', operation, displaces: [old], grounds: { text: 'Book-only placement judgment' },
        ...(operation === 'supersede' ? { target: ledger.association(old).declaration.target, members: [{ kind: 'item', item: book.item('guide', 'book') }] } : {}) };
      assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat, declarations: [declaration] }] } }]), /maintaining inquiry/);
      assert.equal(JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]), before);
      assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat,
        declarations: [{ ...declaration, acceptanceContract: 'architectural-survey' }] }] } }]), /Supplied output contracts|maintaining inquiry/);
      assert.equal(ledger.standing(old).state, 'standing');
    }
  }
  const revised = submit(ledger, agentic(), [{ key: 'revision', qualification: caveat, declarations: [{ key: 'entity', operation: 'supersede',
    qualification: caveat,
    target: ledger.association(result.use('independent', 'entity-account')).declaration.target, members: [{ kind: 'item', item: result.item('independent', 'architecture') }],
    displaces: [result.use('independent', 'entity-account')], grounds: { text: 'Narrow the claim to shared admission state.', support: [result.item('independent', 'architecture')] } }] }], { invocation: architecture.invocation.id });
  submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'answer', operation: 'withdraw', qualification: caveat,
    displaces: [result.use('independent', 'account')], grounds: { text: 'The retained account omits the required failure cases.', support: [result.item('independent', 'architecture')] } }] }], { invocation: architecture.invocation.id });
  const consumer = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  const old = consumer.forPurposes(['historical-review'], () => consumer.association(result.use('independent', 'entity-account')));
  assert.equal(old.status.standing.state, 'displaced'); assert.equal(old.displacements.length, 1);
  assert.equal(old.displacements[0]!.establishes?.investigram, revised.investigram('revision'));
  assert.deepEqual(old.withheld, []);
  assert.equal(consumer.forPurposes(['historical-review'], () => consumer.association(result.use('independent', 'account'))).displacements[0]!.declaration.grounds?.text, 'The retained account omits the required failure cases.');
  assert.deepEqual(ledger.designations(architecture.result.id), []);
});

function smallMap(ledger: ContributionLedger) {
  const one = ledger.registerPage(request('overview', [project], { perspective: 'responsibility' }));
  const two = ledger.registerPage(request('overview', [project], { perspective: 'interaction' }));
  const account = ledger.invoke(request('architectural-survey'));
  const survey = ledger.invoke(request('survey'));
  const organizer = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const brief = ledger.establishBrief(organizer, 'Coordination among participants');
  const accountNode = ledger.establishAccountNode(organizer, account.result.id);
  ledger.abandon(organizer, 'Registration complete');
  const focus = ledger.result(brief.maintainer!).origin;
  const definition = submit(ledger, agentic(), [{ key: 'family', qualification: caveat,
    bookObjects: [{ key: 'tag', kind: 'book-tag' }],
    items: [{ key: 'brief', type: 'prose', body: { text: 'Group the coordination questions.' } },
      { key: 'tag', type: 'book-description', body: { name: 'Coordination', description: 'Shared control across calls' } }],
    declarations: [
      { key: 'answer', operation: 'add', target: { kind: 'result', result: brief.maintainer! }, members: [localItem('family', 'brief')] },
      { key: 'brief', operation: 'add', target: { kind: 'book-object', object: brief.informand as BookNodeId, role: brief.key as import('../src/lib/contributions/model.js').BookRole }, members: [localItem('family', 'brief')] },
      { key: 'tag', operation: 'add', target: { kind: 'book-object', object: localObject('tag'), role: 'description' }, members: [localItem('family', 'tag')] },
    ] }], { invocation: focus });
  const tag = definition.acceptance.productions[0]!.bookObjects.tag!;
  const perspective = { tag, definitions: [definition.use('family', 'tag')] };
  const node = ledger.result(ledger.attribute(one.id, 'relationship').maintainer!).origin;
  const map = submit(ledger, agentic(), handle => {
    handle.association(perspective.definitions[0]!, { content: true });
    return [{ key: 'map', qualification: caveat,
      items: [{ key: 'assignment', type: 'book-tag-assignment', body: perspective },
        { key: 'edge', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: one.id, narrower: two.id, perspectives: [perspective], grounds: 'The responsibility question covers the participants of this interaction.' } }],
      declarations: [
        { key: 'assignment', operation: 'add', target: { kind: 'book-object', object: one.id, role: 'tag-assignment' }, members: [localItem('map', 'assignment')] },
        { key: 'edge', operation: 'add', target: { kind: 'book-object', object: one.id, role: 'relationship' }, members: [localItem('map', 'edge')] },
      ] }];
  }, { invocation: node });
  const result = { ...map, use: (key: string, name: string) => name === 'tag' ? definition.use('family', name) : map.use(key, name),
    item: (key: string, name: string) => name === 'tag' ? definition.item('family', name) : map.item(key, name) };
  const twoNode = ledger.result(ledger.attribute(two.id, 'relationship').maintainer!).origin;
  const revise = (owners: SubmittedInvestigram[], invocation = node, description = perspective.definitions[0]!) =>
    submit(ledger, agentic(), handle => {
      handle.association(description, { content: true });
      return owners;
    }, { invocation });
  const assign = (page: typeof one, key: string, description = perspective.definitions[0]!) =>
    revise([{ key: 'assignment', qualification: caveat,
      items: [{ key, type: 'book-tag-assignment', body: { tag, definitions: [description] } }],
      declarations: [{ key, operation: 'add', target: { kind: 'book-object', object: page.id, role: 'tag-assignment' },
        members: [localItem('assignment', key)] }] }], page === one ? node : twoNode, description);
  return { one, two, survey, result, node, twoNode, focus, revise, assign, objects: { tag, account: accountNode.id } };
}

test('book identities and atomic relationship revisions retain exact history and independent alternatives', () => {
  const ledger = create(), { one: first, two, node, result } = smallMap(ledger);
  const second = two;
  assert.equal(ledger.associations({ kind: 'book-object', object: second.id, role: 'relationship' }, 'current').length, 0);
  const original = ledger.item(result.item('map', 'edge'));
  const revised = submit(ledger, agentic(), handle => {
    handle.association(result.use('map', 'tag'), { content: true });
    return [{ key: 'reverse', qualification: caveat,
      items: [{ key: 'edge', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: two.id, narrower: first.id, perspectives: [], grounds: 'The interaction supplies context for the narrower responsibility question.' } }],
      declarations: [{ key: 'edge', operation: 'supersede', target: { kind: 'book-object', object: first.id, role: 'relationship' }, members: [localItem('reverse', 'edge')], displaces: [result.use('map', 'edge')], grounds: { text: 'Correct the earlier direction with new grounds.' } }] }];
  }, { invocation: node });
  assert.deepEqual(ledger.item(result.item('map', 'edge')), original);
  assert.equal((ledger.item(revised.item('reverse', 'edge')).body as { broader: BookNodeId }).broader, two.id);
  assert.deepEqual(ledger.bookObject(first.id), first);
  assert.equal(ledger.standing(result.use('map', 'assignment')).state, 'standing');
  assert.equal(ledger.standing(result.use('map', 'edge')).state, 'displaced');
});

test('tag and AccountNode creation require organizer authority and malformed book assertions are atomic', () => {
  const ledger = create(), { one, two, survey, objects, twoNode } = smallMap(ledger);
  const account = ledger.invoke(request('architectural-survey'));
  for (const object of [{ key: 'illegal', kind: 'book-tag' }, { key: 'illegal', kind: 'account-node', result: account.result.id }]) {
    const handle = ledger.begin({ producer: agentic(), invocation: account.invocation.id });
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat, bookObjects: [object], items: [{ key: 'text', type: 'prose', body: { text: 'Trying to create book objects' } }] }] } }]), /book-domain production/);
  }
  const before = ledger.bookObjects();
  const invalid: SubmittedInvestigram = { key: 'invalid', qualification: caveat,
    items: [{ key: 'edge', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: one.id, narrower: objects.account, perspectives: [], grounds: 'Wrong fixed endpoint' } }],
    declarations: [{ key: 'edge', operation: 'add', target: { kind: 'book-object', object: two.id, role: 'relationship' }, members: [localItem('invalid', 'edge')] }] };
  const handle = ledger.begin({ producer: agentic(), invocation: twoNode });
  assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [invalid] } }]), /maintaining node/);
  assert.deepEqual(ledger.bookObjects(), before);
  const consumer = ledger.begin({ producer: agentic(), invocation: account.invocation.id });
  assert.throws(() => consumer.bookObject(two.id), InvalidAcquisition);
  assert.throws(() => consumer.inventory({ kind: 'book-object', object: one.id, role: 'any' }, 'current-only'), InvalidAcquisition);
  const bookConsumer = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  assert.deepEqual(bookConsumer.bookObject(objects.account!).identity, ledger.bookObject(objects.account!));
});

test('a subject-dependent operation hides Book registrations from Architecture discovery and status', () => {
  const ledger = create(), { book, result } = mixed(ledger);
  const scope = { kind: 'questions', investigation: 'explain' } as const;
  const reader = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('observe')).invocation.id });
  assert.deepEqual(reader.discoverScope(scope).entries, []);
  const explain = (item: ReturnType<typeof book.item>) =>
    ledger.invoke(request('explain', [{ kind: 'content', item, component: null }])).result.id;
  const hidden = explain(book.item('guide', 'book'));
  assert.deepEqual(ledger.status.pending(reader), []);
  assert.deepEqual(reader.pending(), []);
  assert.equal(reader.notifyRestricted(), null);
  const visible = explain(result.item('independent', 'architecture'));
  const page = reader.discoverScope(scope);
  assert.equal(page.withheld, 1);
  assert.deepEqual(page.entries.map(e => e.identity), [visible]);
  assert.deepEqual(ledger.discovery.page(scope, 'book').entries.map(e => e.identity), [hidden, visible]);
  assert.deepEqual(reader.pending().map(cause => cause.operation === 'register' && cause.event.subject),
    [{ kind: 'question', result: visible, investigation: 'explain' }]);
});

test('empty question discovery gains precise registration causes', () => {
  const ledger = create();
  const survey = ledger.invoke(request('survey'));
  const observer = submit(ledger, agentic(), handle => {
    assert.deepEqual(handle.discoverScope({ kind: 'questions', investigation: 'architectural-survey' }).entries, []);
    return [{ key: 'empty', qualification: caveat, items: [{ key: 'observation', type: 'prose', body: { text: 'No matching accounts at the captured point.' } }] }];
  }, { invocation: survey.invocation.id });
  assert.equal(ledger.status.investigram(observer.investigram('empty')).producing.length, 0);
  const question = ledger.invoke(request('architectural-survey'));
  ledger.invoke(request('architectural-survey'), { fresh: true });
  const causes = ledger.status.investigram(observer.investigram('empty')).producing;
  assert.equal(causes.length, 1);
  assert.ok(causes.every(cause => cause.operation === 'register'));
  assert.ok(causes.some(cause => cause.operation === 'register' && cause.event.subject.kind === 'question' && cause.event.subject.result === question.result.id));
  const consumer = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  assert.equal(consumer.discoverScope({ kind: 'questions', investigation: 'architectural-survey' }).entries.length, 1, 'fresh execution does not duplicate a question');
  const inherited = submit(ledger, agentic(), handle => {
    handle.item(observer.item('empty', 'observation'));
    return [{ key: 'later', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'Read with the existing registration concerns disclosed.' } }] }];
  }, { invocation: survey.invocation.id });
  assert.equal(ledger.status.investigram(inherited.investigram('later')).producing.length, 0, 'delivered existing concerns are known context');
});

test('tag lookup tracks independent assignments and withdrawals without changing historical inventories', () => {
  const ledger = create(), { one, two, survey, result, objects, assign, twoNode, revise } = smallMap(ledger);
  submit(ledger, agentic(), [], { invocation: twoNode });
  const tag = objects.tag as import('../src/lib/contributions/model.js').BookTagId;
  const observer = submit(ledger, agentic(), handle => {
    const found = handle.discoverScope({ kind: 'nodes-by-tag', tag });
    assert.deepEqual(found.entries.map(entry => entry.identity), [one.id]);
    assert.deepEqual(found.entries[0]!.assignments, [result.use('map', 'assignment')]);
    handle.inventory({ kind: 'book-object', object: two.id, role: 'tag-assignment' }, 'current-only');
    return [{ key: 'observer', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'Observed the tagged population.' } }] }];
  }, { invocation: survey.invocation.id });
  const allHistory = submit(ledger, agentic(), handle => {
    handle.inventory({ kind: 'book-object', object: one.id, role: 'tag-assignment' }, 'all-history');
    return [{ key: 'history', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'Address inventory, independent of standing.' } }] }];
  }, { invocation: survey.invocation.id });
  const other = assign(two, 'two');
  const added = assign(one, 'alternative');
  const paged = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const scope = { kind: 'nodes-by-tag' as const, tag };
  assert.deepEqual(paged.discoverScope(scope, { limit: 1 }).entries.map(entry => entry.identity), [one.id]);
  revise([{ key: 'withdrawal', qualification: caveat, declarations: [{ key: 'one', operation: 'withdraw', displaces: [result.use('map', 'assignment')], grounds: { text: 'Retire this use; its independent alternative remains.' } }] }]);
  assert.deepEqual(ledger.status.investigram(observer.investigram('observer')).producing.map(c => c.change),
    [other.use('assignment', 'two')], 'only the separately acquired inventory supplies support');
  const historyCauses = ledger.status.investigram(allHistory.investigram('history')).producing;
  assert.deepEqual(historyCauses.map(cause => cause.operation), ['add', 'withdraw']);
  const found = ledger.discovery.page({ kind: 'nodes-by-tag', tag }, 'book');
  assert.deepEqual(found.entries.map(entry => entry.identity), [one.id, two.id]);
  assert.deepEqual(found.entries[0]!.assignments, [added.use('assignment', 'alternative')]);
  revise([{ key: 'last', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', displaces: [added.use('assignment', 'alternative')], grounds: { text: 'Remove the last matching assignment.' } }] }]);
  assert.deepEqual(ledger.discovery.page(scope, 'book').entries.map(entry => entry.identity), [two.id]);
  const omitted = submit(ledger, agentic(), [{ key: 'omitted', qualification: caveat, declarations: [
    { key: 'remove', operation: 'withdraw', displaces: [other.use('assignment', 'two')], grounds: { text: 'Retire an assignment on the next page.' } }],
  }], { invocation: twoNode }).use('omitted', 'remove');
  assert.equal(ledger.declaration(omitted).operation, 'withdraw');
  assert.deepEqual(paged.pending(), [], 'navigation across pages is guidance');
});

test('continuation holds a captured population across additions and exposes bounded delivery', () => {
  const ledger = create(), { survey, one, two, result } = smallMap(ledger);
  const consumer = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const scope = { kind: 'book-objects' as const, objectKind: 'nodes' as const };
  const first = consumer.discoverScope(scope, { limit: 1 });
  assert.equal(first.complete, false); assert.equal(first.total, 3); assert.ok(first.next);
  ledger.registerPage(request('overview', [project, { kind: 'scope', scope: 'configured-project' }], { perspective: 'responsibility' }));
  ledger.registerPage(request('explain', [{ kind: 'content', item: result.item('map', 'assignment'), component: null }]));
  const second = consumer.discoverScope(scope, { limit: 10, continuation: first.next! });
  assert.equal(second.population, first.population); assert.equal(second.total, 3); assert.equal(second.entries.length, 2); assert.equal(second.next, null);
  assert.deepEqual([first.entries[0]!.identity, second.entries[0]!.identity], [one.id, two.id]);
  assert.equal(consumer.discoverScope(scope).total, 4);
  const before = consumer.deliveries;
  assert.throws(() => consumer.discoverScope({ kind: 'book-objects', objectKind: 'tags' }, { continuation: first.next! }), InvalidAcquisition);
  assert.throws(() => consumer.discoverScope(scope, { limit: 0 }), InvalidAcquisition);
  assert.deepEqual(consumer.deliveries, before);
});

test('page-map Lens captures qualified alternatives and omits AccountNode paths without inventing edges', async () => {
  const { bookAccess } = await import('../src/lib/application/book.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { one, two, revise, twoNode, result, objects } = smallMap(ledger);
  const access = bookAccess(new MemoryProgramRecordStore(), ledger);
  for (const page of [one, two]) {
    revise([{ key: 'indirect', qualification: caveat,
      items: [{ key: 'link', type: 'book-relationship-assertion', body: {
        type: 'broader-than', broader: objects.account, narrower: page.id, perspectives: [], grounds: 'Account context' } }],
      declarations: [{ key: 'link', operation: 'add', target: { kind: 'book-object', object: page.id, role: 'relationship' },
        members: [localItem('indirect', 'link')] }] }], page === two ? twoNode : undefined);
  }
  const count = ledger.productions().length;
  const before = access.map();
  assert.equal(before.pages.length, 2); assert.equal(before.tags.length, 1); assert.equal(before.relationships.length, 1);
  assert.equal(before.relationships[0]!.identity.id, one.id);
  assert.ok(Object.isFrozen(before)); assert.ok(Object.isFrozen(before.pages));
  const immutable = JSON.stringify(before);
  revise([{ key: 'retire', qualification: caveat, declarations: [{ key: 'edge', operation: 'withdraw', displaces: [result.use('map', 'edge')], grounds: { text: 'This broader-context interpretation is no longer supported.' } }] }]);
  assert.equal(JSON.stringify(access.exactMap(before.id)), immutable);
  const current = access.map();
  assert.notEqual(current.id, before.id);
  assert.equal(current.relationships.length, 0, 'only links involving accounts remain');
  const history = access.inspect(one.id, true);
  assert.equal(history.associations.find(use => use.declaration.key === 'edge')!.status.standing.state, 'displaced');
  assert.equal(history.support.changes[0]!.declaration.grounds?.text, 'This broader-context interpretation is no longer supported.');
  assert.equal(ledger.productions().length, count + 1, 'read-only map and client acquisition produced no work or exposure');
});

test('page-map keeps a referenced tag without a current definition and preserves its qualified uses', async () => {
  const { bookAccess } = await import('../src/lib/application/book.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { one, focus, node, objects, result } = smallMap(ledger);
  const access = bookAccess(new MemoryProgramRecordStore(), ledger);
  const target = { kind: 'book-object' as const, object: objects.tag!, role: 'description' as const };
  const extra = submit(ledger, agentic(), [{ key: 'extra', qualification: caveat,
    items: [{ key: 'name', type: 'book-description', body: { name: 'Concurrency', description: 'Another perspective.' } },
      { key: 'label', type: 'prose', body: { text: 'Review vocabulary' } }],
    declarations: [{ key: 'meaning', operation: 'supersede', displaces: [result.use('map', 'tag')], grounds: { text: 'Refine the description.' }, target, members: [localItem('extra', 'name')] },
      { key: 'label', operation: 'add', target: { ...target, role: 'label' }, members: [localItem('extra', 'label')] }] }],
  { invocation: focus });
  const before = access.map(), original = JSON.stringify(before);
  const retire = (use: ReturnType<typeof result.use>) => submit(ledger, agentic(), [{ key: 'retire', qualification: caveat,
    declarations: [{ key: 'remove', operation: 'withdraw', displaces: [use], grounds: { text: 'Retire this use.' } }] }],
  { invocation: focus }).use('retire', 'remove');
  assert.equal(access.map().tags[0]!.hasCurrentDefinition, true);
  const last = retire(extra.use('extra', 'meaning'));
  const position = ledger.position, current = access.map(), tag = current.tags[0]!;
  assert.equal(tag.identity.id, objects.tag);
  assert.equal(tag.hasCurrentDefinition, false);
  assert.deepEqual(tag.associations.map(entry => entry.address), [extra.use('extra', 'label')]);
  assert.equal(current.tags.length, 1);
  const page = current.pages.find(page => page.node.identity.id === one.id)!;
  assert.deepEqual(page.assignments, [result.use('map', 'assignment')]);
  for (const use of [page.node.associations[0]!, current.relationships[0]!.associations[0]!]) {
    assert.equal(use.status.standing.state, 'standing');
    assert.deepEqual(use.status.membership.map(c => c.change), [extra.use('extra', 'meaning'), last]);
  }
  assert.equal(JSON.stringify(access.exactMap(before.id)), original);
  assert.ok(Object.isFrozen(tag));
  assert.equal(ledger.position, position);
  submit(ledger, agentic(), [{ key: 'retire', qualification: caveat,
    declarations: ['assignment', 'edge'].map(key => ({ key, operation: 'withdraw', displaces: [result.use('map', key)],
      grounds: { text: 'The referenced meaning has been retired.' } })) }], { invocation: node });
  assert.deepEqual(access.map().tags, []);
});

test('registration concerns propagate through actual producer input and captured answer support', async () => {
  const { bookAccess } = await import('../src/lib/application/book.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { one, two, objects, node, focus, result } = smallMap(ledger);
  const answer = ledger.invocation(focus).result;
  const observed = submit(ledger, agentic(), handle => {
    handle.discoverScope({ kind: 'questions', investigation: 'rationale' });
    return [{ key: 'observed', qualification: caveat, items: [{ key: 'account', type: 'prose', body: { text: 'No prior rationale found in the captured question inventory.' } }],
      declarations: [{ key: 'observation', operation: 'supersede', grounds: { text: 'Include registration findings' }, displaces: ledger.designations(answer).map(e => e.address), target: { kind: 'result', result: answer }, members: [localItem('observed', 'account')] }] }];
  }, { invocation: focus });
  const dependent = submit(ledger, agentic(), handle => {
    handle.association(result.use('map', 'tag'), { content: true });
    handle.association(observed.use('observed', 'observation'));
    return [{ key: 'dependent', qualification: caveat, items: [{ key: 'label', type: 'prose', body: { text: 'A map annotation based on that context.' } }], declarations: [{ key: 'label', operation: 'add', target: { kind: 'book-object', object: one.id, role: 'label' }, members: [localItem('dependent', 'label')] }] }];
  }, { invocation: node });
  ledger.invoke(request('rationale', [{ kind: 'book-object', object: objects.tag! }]));
  const causes = ledger.status.investigram(dependent.investigram('dependent')).producing;
  assert.equal(causes.length, 1); assert.ok(causes[0]!.routes.some(route => route.kind === 'through-entry'));
  const access = bookAccess(new MemoryProgramRecordStore(), ledger), map = access.map();
  assert.equal(map.pages[0]!.node.support.registrations.length, 1);
  const unchanged = JSON.stringify(map);
  ledger.invoke(request('rationale', [{ kind: 'book-object', object: two.id }]));
  assert.equal(JSON.stringify(access.exactMap(map.id)), unchanged);
});

test('book-object subject initialization supplies defining information through real dialog acquisition', async () => {
  const { conductDialog } = await import('../src/lib/contributions/dialog.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { objects } = smallMap(ledger);
  const invocation = ledger.invoke(request('rationale', [{ kind: 'book-object', object: objects.account! }]));
  const execution = await conductDialog({ ledger, store: new MemoryProgramRecordStore(), invocation: invocation.invocation.id,
    operation: { id: 'rationale', method: 'test/rationale@1', objective: 'Inspect the selected book object.' },
    evidence: { lookup: () => undefined, query: () => assert.fail('No source acquisition requested') }, check: async () => {},
    agent: new ScriptedContributionAgent([input => {
      const response = input.responses[0] as { kind: string; value: { identity: { result: string } } };
      assert.equal(response.kind, 'book-object'); assert.ok(response.value.identity.result);
      return { kind: 'submit', contribution: { investigrams: [], report: { inability: 'Controlled baseline inspection only.' } } };
    }]) });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.deepEqual(execution.production.deliveries.map(d => [d.kind, d.purposes]), [['definition', ['historical-review']]], 'identity delivery did not invent acquisition of qualified attributes');
});

test('initially empty tag discovery observes first assignment while tag renaming requires separate meaning acquisition', () => {
  const ledger = create(), { survey, one, result, objects, focus, revise, assign } = smallMap(ledger);
  const tag = objects.tag as import('../src/lib/contributions/model.js').BookTagId;
  revise([{ key: 'withdraw', qualification: caveat, declarations: ['assignment', 'edge'].map(key =>
    ({ key, operation: 'withdraw', displaces: [result.use('map', key)], grounds: { text: 'Prepare an empty lookup.' } })) }]);
  const observer = submit(ledger, agentic(), handle => {
    assert.deepEqual(handle.discoverScope({ kind: 'nodes-by-tag', tag }).entries, []);
    handle.inventory({ kind: 'book-object', object: one.id, role: 'tag-assignment' }, 'current-only');
    return [{ key: 'observer', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'No tagged nodes at this captured point.' } }] }];
  }, { invocation: survey.invocation.id });
  const renamed = submit(ledger, agentic(), [{ key: 'rename', qualification: caveat, items: [{ key: 'name', type: 'book-description', body: { name: 'Call coordination', description: 'The same organizing concern with a clearer name.' } }], declarations: [{ key: 'rename', operation: 'supersede', target: { kind: 'book-object', object: tag, role: 'description' }, members: [localItem('rename', 'name')], displaces: [result.use('map', 'tag')], grounds: { text: 'Clarify the label without changing tag identity.' } }] }], { invocation: focus });
  assert.equal(ledger.status.investigram(observer.investigram('observer')).producing.length, 0);
  assign(one, 'new', renamed.use('rename', 'rename'));
  assert.equal(ledger.status.investigram(observer.investigram('observer')).producing.length, 1);
});

test('architecture inventories exclude book additions while preserving removal of an acquired architectural use', () => {
  const ledger = create(), { architecture, survey, module, result, book } = mixed(ledger);
  const observerId = ledger.invoke(request('observe')).invocation.id;
  const observer = submit(ledger, agentic(), handle => {
    handle.inventory({ kind: 'entity', entity: module, role: 'any' }, 'current-only');
    return [{ key: 'observer', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'Architectural accounts in the selected scope.' } }] }];
  }, { invocation: observerId });
  submit(ledger, agentic(), handle => {
    handle.association(result.use('independent', 'account'), { content: true });
    return [{ key: 'book', qualification: caveat, attributes: [{ key: 'book-placement', entity: module, type: 'concern', label: 'book-placement', meaning: 'Book placement' }],
  declarations: [{ key: 'annotation', operation: 'add', target: { kind: 'entity', entity: module, attribute: { local: 'book-placement' } }, members: [{ kind: 'item', item: book.item('guide', 'book') }] }] }]; }, { invocation: survey.invocation.id });
  assert.equal(ledger.status.investigram(observer.investigram('observer')).producing.length, 0);
  const consumer = ledger.begin({ producer: agentic(), invocation: observerId });
  const listing = consumer.inventory({ kind: 'entity', entity: module, role: 'any' }, 'current-only');
  assert.equal(listing.withheld, 1); assert.equal(listing.complete, false);
  const visible = consumer.inventory(listing.scope, 'current-only', {});
  assert.deepEqual(visible.listed, listing.listed);
  assert.equal(visible.coverage?.total, listing.listed.length);
  assert.equal(visible.complete, true);
  assert.equal('withheld' in visible, false);
  submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', qualification: caveat, displaces: [result.use('independent', 'entity-account')], grounds: { text: 'The architectural account omitted relevant failure cases.' } }] }], { invocation: architecture.invocation.id });
  assert.equal(ledger.status.investigram(observer.investigram('observer')).producing.length, 1);
  assert.equal(consumer.pending().length, 1, 'architectural revision is a permitted exact concern');
});

test('real dialog dispatch delivers registration notices once and records known context', async () => {
  const { conductDialog } = await import('../src/lib/contributions/dialog.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { survey, objects } = smallMap(ledger);
  let turn = 0;
  let start: import('../src/lib/contributions/dialog.js').DialogInput;
  const execution = await conductDialog({ ledger, store: new MemoryProgramRecordStore(), invocation: survey.invocation.id,
    operation: { id: 'survey', method: 'test/survey@1', objective: 'Inspect retained context.' },
    evidence: { lookup: () => undefined, query: () => assert.fail('No source acquisition requested') }, check: async () => {},
    agent: new ScriptedContributionAgent([
      input => { start = input; turn++; return { kind: 'tools', requests: [{ kind: 'support-discovery', scope: { kind: 'questions', investigation: 'rationale' } }] }; },
      () => {
        turn++;
        ledger.invoke(request('rationale', [{ kind: 'book-object', object: objects.tag! }]));
        return { kind: 'tools', requests: [] };
      },
      input => {
        turn++;
        assert.equal(input.notices.length, 1); assert.equal(input.notices[0]!.operation, 'register');
        const reply = assessedReply(start, { kind: 'submit', contribution: { investigrams: [], report: { inability: 'Controlled notice exercise only.' } } });
        assert.ok(reply.kind === 'submit');
        const value = reply.contribution as import('../src/lib/contributions/model.js').SubmittedContribution;
        return { ...reply, contribution: { ...value, assessment: { ...value.assessment, reconsidered: input.refreshes!.at(-1)!.acquisition } } };
      },
    ]) });
  assert.equal(turn, 3); assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.production.deliveries.filter(delivery => delivery.kind === 'registration-notice').length, 1);
  assert.equal(ledger.status.production(execution.production.id).length, 0, 'the registration notice is known context');
});

test('permitted output authority binds designations and withdrawals to the account inquiry', () => {
  const ledger = create(), { result, architecture, module } = mixed(ledger);
  const human = ledger.invoke(request('overview', [project], { perspective: 'responsibility' }));
  const humanAnswer = submit(ledger, agentic(), handle => {
    handle.association(result.use('independent', 'account'), { content: true });
    return [{ key: 'human', qualification: caveat, declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: human.result.id }, members: [{ kind: 'item', item: result.item('independent', 'architecture') }] }] }]; }, { invocation: human.invocation.id });
  for (const declaration of [
    { key: 'answer', operation: 'add', target: { kind: 'result', result: human.result.id }, members: [{ kind: 'item', item: result.item('independent', 'architecture') }] },
    { key: 'answer', operation: 'withdraw', displaces: [humanAnswer.use('human', 'answer')], grounds: { text: 'An unrelated account contract cannot withdraw this destination answer.' } },
  ]) {
    const handle = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
    const before = JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]);
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat,
      declarations: [{ ...declaration, qualification: caveat }] }] } }]), /maintaining inquiry/);
    assert.equal(JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]), before);
  }
  assert.equal(ledger.designations(human.result.id).length, 1);
  assert.equal(ledger.designations(architecture.result.id).length, 1);
  // Entity uses remain qualified associations of the account's content, not implicit answers.
  assert.equal(ledger.association(result.use('independent', 'entity-account')).declaration.target.kind, 'entity');
  assert.equal(ledger.production(result.handle.id).invocation, architecture.invocation.id);
  assert.equal(ledger.entries(module, result.acceptance.productions[0]!.attributes!.admission!).length, 1);
  assert.throws(() => captureInvestigations({ ...contracts, survey: { ...contracts.survey!, outputs: ['overview'] } as never }), /Incompatible/);
  assert.throws(() => captureInvestigations({ ...contracts, survey: { ...contracts.survey!, outputs: ['survey'] } as never }), /Incompatible/);
  assert.throws(() => captureInvestigations({ ...contracts, survey: { ...contracts.survey!, outputs: ['architectural-survey'] } as never }), /Incompatible/);
  assert.throws(() => captureInvestigations({ ...contracts, survey: { ...contracts.survey!, registrations: ['overview'] } }), /book-account/);
  assert.throws(() => captureInvestigations({ ...contracts, impossible: { ...contracts['architectural-survey']!, id: 'impossible', subjects: ['book-object'] } }), /book-object subjects/);
});

test('submission-borne page and relationship identities are refused even for a Book survey', () => {
  const ledger = create(), { one, two, survey } = smallMap(ledger);
  const prospect = ledger.invoke(request('overview', [project, { kind: 'entity', entity: discoverModule(ledger).entity('module') }], { perspective: 'responsibility' }));
  const account = ledger.invoke(request('architectural-survey'));
  for (const invocation of [null, account.invocation.id]) for (const object of [
    { key: 'page', kind: 'page-node', result: prospect.result.id },
    { key: 'edge', kind: 'book-relationship', endpoints: [one.id, two.id] },
  ]) {
    const handle = ledger.begin({ producer: invocation ? agentic() : { mechanism: 'mechanical', method: 'test/mechanical@1', agent: null }, invocation });
    const before = JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects(), ledger.registrations()]);
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: invocation ? caveat : { status: 'mechanically-derived' }, bookObjects: [object], items: [{ key: 'claim', type: 'prose', body: { text: 'No book creation authority' } }] }] } }]), /book-domain production/);
    assert.equal(JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects(), ledger.registrations()]), before);
  }
  const organizer = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  assert.throws(() => ledger.accept([{ production: organizer, contribution: { investigrams: [{ key: 'book', qualification: caveat,
    bookObjects: [{ key: 'page', kind: 'page-node', result: prospect.result.id }] }] } }]), /Only a focus/);
  assert.equal(ledger.registerPage(prospect.invocation.request).result, prospect.result.id);
});

// Earlier versions allowed a Book production to own an Architecture output.
// Replay that provenance and its real Book deliveries at read time only.
// The replay relies on status traversal consulting the public ledger methods below.
// Every new Architecture publication still goes through normal acceptance.
function historicalOutput(t: TestContext, ledger: ContributionLedger, architecture: InvocationId, book: InvocationId | null,
  proposal: (reader: import('../src/lib/contributions/production.js').ProductionHandle) => readonly SubmittedInvestigram[]) {
  if (!book) return submit(ledger, agentic(), proposal, { invocation: architecture });
  const reader = ledger.begin({ producer: agentic(), invocation: book });
  const value = submit(ledger, agentic(), proposal(reader), { invocation: architecture });
  reader.close();
  const production = ledger.production.bind(ledger), owner = ledger.investigram.bind(ledger), entry = ledger.declarationEntry.bind(ledger);
  t.mock.method(ledger, 'production', (id: typeof reader.id) => id === value.handle.id
    ? { ...production(id), invocation: book, deliveries: reader.deliveries } : production(id));
  t.mock.method(ledger, 'investigram', (id: InvestigramId) => owner(id).production === value.handle.id
    ? { ...owner(id), domain: 'book' as const } : owner(id));
  t.mock.method(ledger, 'declarationEntry', (address: DeclarationAddress) =>
    ({ ...entry(address), owner: ledger.investigram(address.investigram) }));
  return value;
}

test('restricted transitive concerns are disclosed during a real architecture dialog without acquiring them', async t => {
  const { conductDialog } = await import('../src/lib/contributions/dialog.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { survey, result: map, revise } = smallMap(ledger);
  const inquiry = ledger.invoke(request('architectural-survey'));
  const account = historicalOutput(t, ledger, inquiry.invocation.id, survey.invocation.id, handle => {
    handle.association(map.use('map', 'edge'), { content: true });
    return [{ key: 'account', qualification: caveat, items: [{ key: 'architecture', type: 'prose', qualification: caveat, body: { text: 'Calls share an admission decision.' } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: inquiry.result.id }, qualification: caveat, members: [localItem('account', 'architecture')] }] }];
  });
  const sibling = account.use('account', 'answer');
  const observer = ledger.invoke(request('observe'));
  const bounded = ledger.begin({ producer: agentic(), invocation: observer.invocation.id });
  const scope = { kind: 'result' as const, result: inquiry.result.id };
  bounded.inventory(scope, 'current-only', { limit: 1 });
  let hidden: ReturnType<typeof submit> | undefined;
  const agent = new ScriptedContributionAgent([
    () => ({ kind: 'tools', requests: [{ kind: 'entry', entry: sibling }] }),
    () => {
      hidden = revise([{ key: 'private', qualification: caveat, declarations: [{ key: 'withdraw', operation: 'withdraw',
        displaces: [map.use('map', 'edge')], grounds: { text: 'PRIVATE BOOK GROUNDS' } }] }]);
      return { kind: 'tools', requests: [] };
    },
    () => ({ kind: 'tools', requests: [] }),
    () => ({ kind: 'ended' }),
  ]);
  const execution = await conductDialog({ ledger, store: new MemoryProgramRecordStore(), invocation: observer.invocation.id,
    operation: { id: 'observe', method: 'test/account@1', objective: 'Inspect retained architectural input.' },
    evidence: { lookup: () => undefined, query: () => { throw new Error('No source acquisition expected'); } }, check: async () => {},
    agent });
  const inputs = agent.inputs[0]!;
  assert.equal(inputs.length, 4); assert.ok(hidden);
  const notices = inputs[2]!.notices;
  assert.equal(notices.length, 1);
  assert.deepEqual(notices[0], { operation: 'restricted-warning', change: null, count: 1,
    affected: [{ kind: 'association', association: sibling }], omittedAffected: 0,
    limitation: 'Book-domain changes affect acquired input. Change identities, operations, grounds and content are withheld; this indication does not make those changes known.' });
  assert.ok(!JSON.stringify(inputs).includes('PRIVATE BOOK GROUNDS'));
  assert.ok(!JSON.stringify(notices).includes(hidden.investigram('private')));
  const noticeDeliveries = execution.production.deliveries.filter(delivery => delivery.kind === 'restricted-concern-notice');
  assert.equal(noticeDeliveries.length, 1);
  assert.deepEqual(inputs[3]!.notices, [], 'unchanged concerns are not presented as a new notice');
  assert.equal(ledger.status.production(execution.production.id).length, 1, 'bounded disclosure did not make the hidden change known');
  const later = ledger.begin({ producer: agentic(), invocation: inquiry.invocation.id });
  assert.equal(ledger.status.association(sibling).producing.length, 1);
  assert.deepEqual(bounded.notifyRestricted()?.affected, [{ kind: 'scope', scope }]);
  assert.deepEqual(later.item(account.item('account', 'architecture')).owner.causes, []);
  assert.match(later.forPurposes(['historical-review'], () => later.association(sibling)).owner.withheld.join(), /cause details withheld/);
  assert.equal(later.deliveries.some(delivery => delivery.kind === 'notice' || delivery.kind === 'declaration'), false);
});

test('registration-only inquiries stay out of performed inspection until a production concludes', async () => {
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const { selectContributionInspection } = await import('../src/lib/contributions/inspection.js');
  const ledger = create(), store = new MemoryProgramRecordStore(), module = discoverModule(ledger).entity('module');
  store.put([{ kind: 'session', id: session, session, method: 'test/session@1', methods: ['test/session@1'] }]);
  const subject: SubjectRef = { kind: 'entity', entity: module };
  const inquiry = request('overview', [subject], { perspective: 'responsibility' });
  const node = ledger.registerPage(inquiry), position = ledger.position;
  const original = ledger.invoke(inquiry);
  for (let repeat = 0; repeat < 3; repeat++) {
    assert.equal(ledger.registerPage(inquiry).id, node.id);
    assert.equal(ledger.invoke(inquiry).invocation.id, original.invocation.id);
  }
  assert.equal(ledger.position, position); assert.equal(ledger.questions('overview').length, 1);
  assert.deepEqual(ledger.investigationsOf(subject), []);
  const before = selectContributionInspection(store, ledger, [subject]);
  assert.deepEqual(before.investigations, []);
  submit(ledger, agentic(), [{ key: 'executed', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'A controlled performed investigation.' } }] }], { invocation: original.invocation.id });
  assert.deepEqual(selectContributionInspection(store, ledger, [subject]).investigations.map(value => value.id), [original.invocation.id]);
  const fresh = ledger.invoke(inquiry, { fresh: true });
  const attempt = ledger.begin({ producer: agentic(), invocation: fresh.invocation.id });
  assert.equal(ledger.investigationsOf(subject).length, 1, 'opening alone does not conclude an attempt');
  ledger.abandon(attempt, 'Controlled failed attempt');
  assert.deepEqual(ledger.investigationsOf(subject).map(value => value.id), [original.invocation.id, fresh.invocation.id]);
  assert.deepEqual(before.investigations, [], 'earlier inspection remains exact');
});

test('restricted concern notices bound affected references and preserve actual delivery timing', t => {
  const ledger = create(), { survey, result: map, revise, focus } = smallMap(ledger);
  const inquiry = ledger.invoke(request('architectural-survey'));
  const module = discoverModule(ledger).entity('module');
  const account = historicalOutput(t, ledger, inquiry.invocation.id, survey.invocation.id, handle => {
    handle.association(map.use('map', 'edge'));
    handle.association(map.use('map', 'tag'));
    return [{ key: 'account', qualification: caveat, items: Array.from({ length: 26 }, (_, index) => ({ key: String(index), type: 'prose', qualification: caveat, body: { text: `Architectural facet ${index}` } })),
      attributes: [{ key: 'facets', entity: module, type: 'collection', label: 'Facets', meaning: 'Independent facets' }],
      declarations: Array.from({ length: 26 }, (_, index) => ({ key: String(index), operation: 'add' as const,
        qualification: caveat, target: { kind: 'entity' as const, entity: module, attribute: localObject('facets') }, members: [localItem('account', String(index))] })) }];
  });
  const consumer = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('observe')).invocation.id });
  for (let index = 0; index < 25; index++) consumer.association(account.use('account', String(index)));
  const hidden = revise( [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', displaces: [map.use('map', 'edge')], grounds: { text: 'Restricted organizing change' } }] }]);
  consumer.association(account.use('account', '25'));
  const checkpoint = consumer.checkpoint(), notice = consumer.notifyRestricted();
  assert.ok(notice); assert.equal(notice.count, 1); assert.equal(notice.affected.length, 24); assert.equal(notice.omittedAffected, 1);
  assert.ok(!JSON.stringify(notice).includes(hidden.investigram('withdraw')));
  assert.ok(!notice.affected.some(input => input.kind === 'association' && input.association.declaration === '25'), 'later delivery already disclosed the bounded concern');
  assert.equal(consumer.noticed().size, 0);
  consumer.discard(checkpoint);
  assert.equal(consumer.deliveries.some(delivery => delivery.kind === 'restricted-concern-notice'), false, 'undispatched bounded notices are discardable');
  assert.deepEqual(consumer.notifyRestricted(), notice, 'bounded notice does not suppress the underlying cause');
  assert.equal(consumer.notifyRestricted(), null, 'an unchanged notice is not delivered again');
  assert.equal(ledger.status.pending(consumer).length, 1, 'deduplication preserves the hidden cause');
  submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', displaces: [map.use('map', 'tag')], grounds: { text: 'Another restricted organizing change' } }] }], { invocation: focus });
  const changed = consumer.notifyRestricted();
  assert.ok(changed); assert.equal(changed.count, 2);
  assert.equal(consumer.notifyRestricted(), null);
  assert.equal(consumer.deliveries.filter(delivery => delivery.kind === 'restricted-concern-notice').length, 2);
  assert.equal(ledger.status.pending(consumer).length, 2);
});

test('book-domain account production cannot create any submission-borne book objects', () => {
  const ledger = create(), { objects, one, two } = smallMap(ledger);
  const account = ledger.invoke(request('architectural-survey'));
  const prospect = ledger.invoke(request('overview', [project, { kind: 'entity', entity: discoverModule(ledger).entity('module') }], { perspective: 'responsibility' }));
  const rationale = ledger.invoke(request('rationale', [{ kind: 'book-object', object: objects.tag! }]));
  for (const object of [
    { key: 'tag', kind: 'book-tag' }, { key: 'account', kind: 'account-node', result: account.result.id },
    { key: 'page', kind: 'page-node', result: prospect.result.id },
    { key: 'edge', kind: 'book-relationship', endpoints: [one.id, two.id] },
  ]) {
    const handle = ledger.begin({ producer: agentic(), invocation: rationale.invocation.id });
    const before = JSON.stringify([ledger.position, ledger.bookObjects(), ledger.investigrams()]);
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat, bookObjects: [object], items: [{ key: 'text', type: 'prose', body: { text: 'No organizer authority' } }] }] } }]), /Only a focus/);
    assert.equal(JSON.stringify([ledger.position, ledger.bookObjects(), ledger.investigrams()]), before);
  }
});

test('book-domain dependencies validate exact description uses and track later changes even within one production', () => {
  const meaning = 'Reconsider the assessment when this exact description changes.';
  const assessment: ContentTypeContract = { type: 'controlled-book-assessment', method: 'test/book-assessment@1', domain: 'book', meaning,
    accept(body, resolve) {
      const value = record(body, ['object', 'description'], 'assessment'), object = resolve.bookObject(value.object);
      const description = resolve.dependency(value.description, { kind: 'book-object', object: object.id, role: 'description' }, meaning);
      return { body: { object: object.id, description }, entities: [], content: [], components: [] };
    } };
  {
    const ledger = create(assessment), { one, result, objects, survey, focus } = smallMap(ledger);
    const author = ledger.begin({ producer: agentic('organizer'), invocation: focus });
    const object = objects.tag!, definition = { investigram: { local: 'definitions' }, declaration: 'meaning' };
    const assessmentItem = (object: unknown, description: unknown) => ({ key: 'assessment', type: assessment.type, body: { object, description } });
    const owner = { key: 'assessment', qualification: caveat, items: [assessmentItem(object, definition)],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'book-object', object, role: 'label' }, members: [localItem('assessment', 'assessment')] }] };
    for (const item of [assessmentItem(one.id, result.use('map', 'tag')), assessmentItem(one.id, result.use('map', 'assignment'))]) {
      assert.throws(() => ledger.accept([{ production: author, contribution: { investigrams: [{ ...owner, items: [item] }] } }]), /required target and role/);
    }
    const named = { key: 'definitions', qualification: caveat, items: [{ key: 'name', type: 'book-description', body: { name: 'Control', description: 'Concurrent activity' } }],
      declarations: [{ key: 'meaning', operation: 'supersede', displaces: [result.use('map', 'tag')], grounds: { text: 'Refine the description.' }, target: { kind: 'book-object', object, role: 'description' }, members: [localItem('definitions', 'name')] }] };
    const receipt = publishAssessments(ledger, [{ production: author, contribution: { investigrams: [owner, named] } }]);
    const ids = receipt.productions[0]!.investigrams;
    const answer = { investigram: ids.assessment!, declaration: 'answer' }, premise = { investigram: ids.definitions!, declaration: 'meaning' };
    const reader = ledger.begin({ producer: agentic('reader'), invocation: survey.invocation.id });
    reader.association(answer);
    const displacer = ledger.begin({ producer: agentic('reviser'), invocation: focus });
    const removal = { key: 'withdraw', operation: 'withdraw' as const, displaces: [premise], grounds: { text: 'The description was too narrow.' } };
    assert.throws(() => publishAssessments(ledger, [{ production: displacer, contribution: { investigrams: [{ key: 'invalid', qualification: caveat, declarations: [removal] }] } }]), /eligible standing entry/);
    const revised = publishAssessments(ledger, [{ production: displacer, contribution: { investigrams: [{ key: 'change', qualification: caveat, declarations: [removal,
      { key: 'retire', operation: 'withdraw', displaces: [answer], grounds: { text: 'Remove the dependent label too.' } }] }] } }]);
    const change = { investigram: revised.productions[0]!.investigrams.change!, declaration: 'withdraw' };
    const retirement = { investigram: change.investigram, declaration: 'retire' };
    const cause = ledger.status.association(answer).membership;
    assert.deepEqual(cause.map(c => [c.change, c.routes]), [[change, [{ kind: 'declared-dependency',
      item: { investigram: ids.assessment!, item: 'assessment' }, association: premise, meaning }]]]);
    assert.deepEqual(reader.pending().map(c => c.change), [change, retirement]);
    assert.deepEqual(reader.deliveries.map(d => d.kind), ['association']);
    const item = { investigram: ids.assessment!, item: 'assessment' };
    const architectureReader = ledger.begin({ producer: agentic('architecture') });
    assert.throws(() => architectureReader.item(item), InvalidAcquisition);
    assert.deepEqual(architectureReader.deliveries, []);
    const delivered = reader.item(item).dependencyDisplacements;
    assert.deepEqual(delivered.map(c => [c.change, c.declaration.operation, c.declaration.grounds!.text, c.owner.qualification]),
      [[change, 'withdraw', 'The description was too narrow.', ledger.investigram(change.investigram).qualification]]);
    assert.deepEqual(reader.deliveries.map(d => d.kind), ['association', 'item', 'declaration']);
    assert.deepEqual(reader.pending().map(value => value.routes), [[{ kind: 'through-entry', association: answer }], [{ kind: 'exact', association: answer }]]);
    assert.deepEqual(ledger.status.association(answer).producing, []);
    assert.deepEqual(ledger.production(author.id).deliveries.filter(d => d.purposes.includes('support')), []);
    assert.equal(ledger.standing(answer).state, 'displaced');
  }
});

test('assignments and relationship perspectives retain the exact definition while tracking its alternatives', () => {
  const ledger = create(), { one, survey, result, objects, focus } = smallMap(ledger);
  const tag = objects.tag!, target = { kind: 'book-object' as const, object: tag, role: 'description' as const };
  const selected = result.use('map', 'tag');
  const definition = (name: string) => ({ key: 'definition', type: 'book-description', body: { name, description: 'Shared control across calls' } });
  const designation = submit(ledger, agentic(), handle => {
    for (const key of ['assignment', 'edge']) handle.association(result.use('map', key), { content: true });
    return [{ key: 'assessment', qualification: caveat,
      declarations: [{ key: 'selected', operation: 'add', target: { kind: 'result', result: survey.result.id }, members:
        ['assignment', 'edge'].map(declaration => ({ kind: 'association', association: result.use('map', declaration) })) }] }];
  }, { invocation: survey.invocation.id }).use('assessment', 'selected');
  const reader = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  for (const item of ['assignment', 'edge']) assert.deepEqual(ledger.item(result.item('map', item)).associationDependencies.map(d => d.association), [selected]);
  assert.deepEqual(ledger.status.association(designation).membership, []);
  const rename = submit(ledger, agentic(), [{ key: 'rename', qualification: caveat, items: [definition('Coordination across calls')],
    declarations: [{ key: 'meaning', operation: 'supersede', target, members: [localItem('rename', 'definition')], displaces: [selected], grounds: { text: 'Clarify the name; preserve its meaning.' } }] }], { invocation: focus });
  const renamed = rename.use('rename', 'meaning');
  assert.deepEqual(ledger.status.association(designation).membership.map(cause => cause.change), [renamed]);
  const restricted = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const item = (tag: unknown, definitions: unknown[]) => ({ key: 'invalid', type: 'book-tag-assignment', body: { tag, definitions } });
  for (const invalid of [item(tag, []), item(tag, [result.use('map', 'edge')]), item(one.id, [selected])]) {
    assert.throws(() => ledger.accept([{ production: restricted, contribution: { investigrams: [{ key: 'invalid', qualification: caveat, items: [invalid] }] } }]), InvalidContribution);
  }
  restricted.close();
  const removal = submit(ledger, agentic(), [{ key: 'remove', qualification: caveat, declarations: [{ key: 'all', operation: 'withdraw',
    displaces: [renamed], grounds: { text: 'Retire the standing definition.' } }] }], { invocation: focus }).use('remove', 'all');
  assert.deepEqual(ledger.status.association(designation).membership.map(cause => cause.change), [renamed, removal]);
  for (const key of ['assignment', 'edge']) {
    const membership = ledger.status.association(result.use('map', key)).membership;
    assert.deepEqual(membership.map(c => c.change), [renamed, removal]);
    const route = membership[0]!.routes[0]!;
    assert.ok(route.kind === 'declared-dependency');
    assert.deepEqual([route.item, route.association], [result.item('map', key), selected]);
    assert.deepEqual(ledger.item(result.item('map', key)).associationDependencies.map(d => d.association), [selected]);
  }
  assert.equal(ledger.associations(target, 'current').length, 0);
  assert.equal(ledger.standing(result.use('map', 'assignment')).state, 'standing');
  assert.deepEqual(reader.forPurposes(['historical-review'], () => reader.member(result.use('map', 'assignment'), result.item('map', 'assignment'))).item.dependencyDisplacements.map(c => c.change), [renamed]);
});

test('name lookup checks each owner independently for historical architectural outputs from Book producers', t => {
  for (const [bookSource, bookNaming] of [[true, false], [false, true], [true, true]] as const) {
    const ledger = create(), { module, survey, architecture, result } = mixed(ledger);
    const privateOwners = new Set<InvestigramId>();
    const ownerOf = ledger.investigram.bind(ledger);
    t.mock.method(ledger, 'investigram', (id: InvestigramId) => privateOwners.has(id) ? { ...ownerOf(id), domain: 'book' as const } : ownerOf(id));
    const entry = ledger.declarationEntry.bind(ledger);
    t.mock.method(ledger, 'declarationEntry', (address: DeclarationAddress) =>
      ({ ...entry(address), owner: ledger.investigram(address.investigram) }));
    const name = 'Controller ' + bookSource + ' ' + bookNaming;
    const naming = submit(ledger, agentic(), [
      { key: 'source', qualification: { limitations: [bookSource ? 'Private source' : 'Visible source'] },
        items: [{ key: 'id', type: 'identification', qualification: { limitations: ['Visible item'] },
          body: { name, nameOrigin: 'assigned', designation: name } }] },
      { key: 'naming', qualification: { limitations: [bookNaming ? 'Private naming' : 'Visible naming'] },
        attributes: [{ key: 'role', entity: module, type: 'concern', label: 'name', meaning: 'Working name' }],
        declarations: [{ key: 'identify', operation: 'add', qualification: { limitations: ['Visible use'] },
          target: { kind: 'entity', entity: module, attribute: { local: 'role' } }, members: [localItem('source', 'id')] }] },
    ], { invocation: architecture.invocation.id });
    const item = naming.item('source', 'id');
    if (bookSource) privateOwners.add(item.investigram);
    if (bookNaming) privateOwners.add(naming.investigram('naming'));
    const association = naming.use('naming', 'identify');
    const owner = ledger.investigram(association.investigram).qualification, itemOwner = ledger.investigram(item.investigram).qualification;
    const specific = { qualification: ledger.declaration(association).qualification, itemQualification: ledger.item(item).qualification };
    const privateUse = submit(ledger, agentic(), handle => {
      handle.association(association, { content: true });
      handle.association(result.use('independent', 'account'), { content: true });
      return [{ key: 'editorial', qualification: { limitations: ['Private editorial use'] },
      attributes: [{ key: 'title', entity: module, type: 'concern', label: 'name', meaning: 'Book title' }],
      declarations: [{ key: 'title', operation: 'add', target: { kind: 'entity', entity: module, attribute: { local: 'title' } },
        members: [{ kind: 'item', item }] }] }]; }, { invocation: survey.invocation.id });
    const broad = ledger.lookupName(name, { domain: 'book' }).matches;
    assert.deepEqual(broad.map(match => match.association), [association, privateUse.use('editorial', 'title')]);
    assert.partialDeepStrictEqual(broad[0], { ...specific, ownerQualification: owner, itemOwnerQualification: itemOwner,
      ownerQualificationWithheld: false, itemOwnerQualificationWithheld: false });
    const restricted = ledger.lookupName(name).matches;
    assert.deepEqual(restricted.map(match => match.association), [association]);
    assert.partialDeepStrictEqual(restricted[0], { ...specific, ownerQualification: bookNaming ? null : owner, itemOwnerQualification: bookSource ? null : itemOwner,
      ownerQualificationWithheld: bookNaming, itemOwnerQualificationWithheld: bookSource });
    assert.doesNotMatch(JSON.stringify(restricted), /Private/);
  }
});

test('name lookup distinguishes absent owner qualifications from restricted access without revealing their presence', t => {
  const ledger = create(), { module, survey, architecture } = mixed(ledger);
  for (const restricted of [false, true]) {
    const name = restricted ? 'Survey alias' : 'Architecture alias';
    historicalOutput(t, ledger, architecture.invocation.id, restricted ? survey.invocation.id : null, () => [{ key: 'alias',
      attributes: [{ key: 'role', entity: module, type: 'concern', label: 'name', meaning: 'Working name' }],
      items: [{ key: 'id', type: 'identification', qualification: caveat, body: { name, nameOrigin: 'assigned', designation: name } }],
      declarations: [{ key: 'identify', operation: 'add', qualification: caveat,
        target: { kind: 'entity', entity: module, attribute: { local: 'role' } }, members: [localItem('alias', 'id')] }] }]);
    for (const domain of ['architecture', 'book'] as const) {
      const withheld = restricted && domain === 'architecture';
      assert.partialDeepStrictEqual(ledger.lookupName(name, { domain }).matches[0], {
        qualification: caveat, itemQualification: caveat, ownerQualification: null, itemOwnerQualification: null,
        ownerQualificationWithheld: withheld, itemOwnerQualificationWithheld: withheld,
      });
    }
  }
});

test('Book and Architecture definitions keep separate populations even with equal labels and shared items', () => {
  const ledger = create(), { module, architecture, survey, result } = mixed(ledger);
  const visible = ledger.attributes(module, 'architecture');
  const setup = { key: 'placement', entity: module, type: 'concern' as const, label: 'admission', meaning: 'Where to discuss admission' };
  const author = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const entry = { key: 'entry', operation: 'add' as const, qualification: caveat,
    target: { kind: 'entity' as const, entity: module, attribute: localObject('placement') },
    members: [{ kind: 'item' as const, item: result.item('independent', 'architecture') }] };
  author.association(result.use('independent', 'account'), { content: true });
  const publish = (definition: object, declaration: object) => publishAssessments(ledger, [{ production: author,
    contribution: { investigrams: [{ key: 'book', qualification: caveat, attributes: [definition], declarations: [declaration] }] } }]);
  assert.throws(() => publish(setup, { ...entry, acceptanceContract: 'architectural-survey' }), InvalidContribution);
  assert.throws(() => publish({ ...setup, acceptanceContract: 'architectural-survey' }, entry), InvalidContribution);
  assert.deepEqual(ledger.attributes(module, 'book'), visible);
  const book = publish(setup, entry).productions[0]!.attributes!.placement!;
  assert.deepEqual(ledger.attributes(module, 'architecture'), visible);
  assert.equal(ledger.attributes(module, 'book').length, visible.length + 1);
  const target = ledger.association(result.use('independent', 'entity-account')).declaration.target;
  assert.ok(target.kind === 'entity');
  const architectureKey = target.attribute;
  const restricted = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  const broad = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const page = broad.catalogue(module, { limit: visible.length });
  assert.ok(page.next);
  assert.deepEqual(broad.catalogue(module, { continuation: page.next }).entries.map(value => value.key), [book]);
  assert.throws(() => restricted.catalogue(module, { continuation: page.next! }), /unavailable/);
  assert.throws(() => restricted.definition(module, book), /unavailable/);
  assert.throws(() => restricted.inventory({ kind: 'entity', entity: module, attribute: book }, 'all-history', {}), /unavailable/);
  assert.deepEqual(restricted.deliveries, []);
  assert.deepEqual(restricted.entityContext(module).catalogue.entries, visible);
  assert.equal(restricted.definition(module, architectureKey).label, 'admission');
  const add = (key: string, invocation: InvocationId) => submit(ledger, agentic(), [{
    key: 'other', qualification: caveat, declarations: [{ ...entry, target: { ...entry.target, attribute: key } }],
  }], { invocation });
  assert.throws(() => add(book, architecture.invocation.id), /maintaining inquiry/);
  assert.throws(() => add(architectureKey, survey.invocation.id), /maintaining inquiry/);
  assert.equal(ledger.entries(module, architectureKey).length, 1);
  assert.equal(ledger.entries(module, book).length, 1);
  assert.deepEqual(ledger.attributes(module, 'architecture'), visible);
});

test('one visible change through both public and private judgments discloses the restricted route count', t => {
  const ledger = create(), { architecture, survey, result } = mixed(ledger);
  const premise = result.use('independent', 'entity-account');
  const page = ledger.registerPage(request('overview', [project], { perspective: 'responsibility' }));
  const hidden = submit(ledger, agentic(), handle => {
    handle.association(premise);
    return [{ key: 'private', qualification: caveat, items: [{ key: 'label', type: 'prose', body: { text: 'Placement' } }], declarations: [{ key: 'label', operation: 'add',
      target: { kind: 'book-object', object: page.id, role: 'label' }, members: [localItem('private', 'label')] }] }];
  }, { invocation: ledger.result(ledger.attribute(page.id, 'label').maintainer!).origin }).use('private', 'label');
  const peer = ledger.invoke(request('architectural-survey'));
  const output = historicalOutput(t, ledger, peer.invocation.id, survey.invocation.id, handle => {
    handle.association(premise);
    handle.association(hidden);
    return [{ key: 'account', qualification: caveat, items: [{ key: 'claim', type: 'prose', body: { text: 'Observation' } }], declarations: [{ key: 'answer', operation: 'add',
      target: { kind: 'result', result: peer.result.id }, qualification: caveat,
      members: [localItem('account', 'claim')] }] }];
  }).use('account', 'answer');
  const change = submit(ledger, agentic(), [{ key: 'revision', qualification: caveat, declarations: [
    { key: 'withdraw', operation: 'withdraw', displaces: [premise], grounds: { text: 'Withdraw the public premise.' } }] }],
  { invocation: architecture.invocation.id }).use('revision', 'withdraw');
  const book = ledger.begin({ producer: agentic(), invocation: survey.invocation.id }).association(output);
  const full = ledger.status.association(output).producing;
  assert.deepEqual(book.status.producing, full);
  assert.deepEqual(full.map(cause => cause.routes), [[{ kind: 'exact', association: premise }, { kind: 'through-entry', association: hidden }]]);
  const delivered = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('observe')).invocation.id }).association(output);
  assert.deepEqual(delivered.status.producing, [{ ...full[0], change, routes: [{ kind: 'exact', association: premise }], withheldRoutes: 1 }]);
  assert.deepEqual(delivered.owner.causes, delivered.status.producing);
  assert.ok(!JSON.stringify(delivered).includes(hidden.investigram));
});

test('a dialog losing support distinguishes explicit support from privately produced revision guidance', async t => {
  const { conductDialog } = await import('../src/lib/contributions/dialog.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { architecture, survey, result } = mixed(ledger);
  const premise = result.use('independent', 'entity-account');
  const grounds = historicalOutput(t, ledger, architecture.invocation.id, survey.invocation.id, handle => {
    handle.association(premise);
    return [{ key: 'organizer', qualification: caveat, declarations: [
      { key: 'remove', operation: 'withdraw', qualification: caveat,
        displaces: [result.use('independent', 'account')], grounds: { text: 'An incomplete account.' } }] }];
  }).use('organizer', 'remove');
  const agent = new ScriptedContributionAgent([
    () => ({ kind: 'tools', requests: [{ kind: 'entry', entry: premise }, { kind: 'declaration', declaration: grounds }] }),
    () => {
      submit(ledger, agentic(), [{ key: 'revision', qualification: caveat, declarations: [
        { key: 'withdraw', operation: 'withdraw', displaces: [premise], grounds: { text: 'Withdraw the public premise.' } }] }],
      { invocation: architecture.invocation.id });
      return { kind: 'tools', requests: [] };
    },
  ]);
  const execution = await conductDialog({ ledger, agent, store: new MemoryProgramRecordStore(), invocation: ledger.invoke(request('observe')).invocation.id,
    operation: { id: 'observe', method: 'test/account@1', objective: 'Inspect retained context.' },
    evidence: { lookup: () => undefined, query: () => assert.fail() }, check: async () => {} });
  assert.equal(execution.outcome.kind, 'requires-reassessment-of-support');
  assert.equal(agent.inputs[0]!.length, 2);
  assert.deepEqual(execution.production.deliveries.filter(d => d.kind === 'notice'), []);
  assert.deepEqual(ledger.status.production(execution.production.id).map(cause => cause.routes), [[{ kind: 'exact', association: premise }]]);
});

test('Book descriptions of a reading require its actual selected members even when readings share content', () => {
  const ledger = create(), { survey } = smallMap(ledger), architecture = ledger.invoke(request('architectural-survey'));
  const shared = localItem('account', 'claim'), other = localItem('account', 'other');
  const published = submit(ledger, agentic(), [{ key: 'account', qualification: caveat,
    items: [{ key: 'claim', type: 'prose', body: { text: 'Calls wait.' } },
      { key: 'other', type: 'prose', body: { text: 'Requests expire.' } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: architecture.result.id },
      members: [shared, other], interpretations: [
        { key: 'a', members: [shared], grounds: 'Admitted calls.', limitations: ['After admission.'] },
        { key: 'b', members: [shared], grounds: 'All calls.', limitations: ['Default configuration.'] },
        { key: 'c', members: [other], grounds: 'Timer fires.', limitations: ['Timers enabled.'] },
      ] }] }], { invocation: architecture.invocation.id });
  const entry = published.use('account', 'answer');
  const describe = (mode: 'name' | 'wrong' | 'excerpt' | 'complete') => submit(ledger, agentic(), handle => {
    if (mode === 'excerpt') handle.member(entry, published.item('account', 'claim'), { excerptCharacters: 2 });
    else if (mode !== 'name') handle.association(entry, { content: true, interpretation: mode === 'wrong' ? 'a' : 'b' });
    return [{ key: 'book', qualification: caveat, items: [{ key: 'page', type: 'book-description',
      referents: [{ kind: 'designation', association: entry, interpretation: 'b' }],
      body: { name: 'Waiting', description: 'All calls wait.', reading: { entry, interpretation: 'b' } } }] }];
  }, { invocation: survey.invocation.id });
  assert.throws(() => describe('name'), /Examine the selected interpretation/);
  assert.throws(() => describe('wrong'), /Examine the selected interpretation/);
  assert.throws(() => describe('excerpt'), /complete selected members/);
  const saved = describe('complete').item('book', 'page');
  const reader = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const designation = { kind: 'designation', association: entry } as const;
  assert.equal(reader.references(designation).total, 0);
  assert.equal(reader.references(designation, 'inclusive').total, 1);
  assert.equal(reader.references({ ...designation, interpretation: 'a' }, 'inclusive').total, 0);
  assert.equal(reader.references({ ...designation, interpretation: 'b' }).matches[0]?.investigram, saved.investigram);
  assert.throws(() => reader.references({ ...designation, interpretation: 'unknown' }), InvalidAcquisition);
  ledger.abandon(reader, 'Done');
});
