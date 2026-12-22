import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import type { ContentTypeContract } from '../src/lib/contributions/catalog.js';
import { ContentCatalog, identificationContract, proseContract, record } from '../src/lib/contributions/catalog.js';
import { bookContentContracts } from '../src/lib/contributions/book-content.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { InvestigationCatalog } from '../src/lib/contributions/investigations.js';
import { captureInvestigations } from '../src/lib/contributions/investigations.js';
import { InvalidAcquisition, InvalidContribution, UnauthorizedContribution } from '../src/lib/contributions/model.js';
import type { InvestigramId, InvocationId, DeclarationAddress, BookNodeId, BookObjectId, InvocationRequest, SubjectRef, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import { agentic, caveat, discoverModule, session, submit } from './contribution-helpers.js';

const contracts: InvestigationCatalog = {
  overview: { id: 'overview', audience: 'human-facing', domain: 'architecture', subjects: ['entity', 'scope'], cardinality: 'unordered-nonempty', parameters: { perspective: { meaning: 'The perspective to explain', choices: ['responsibility', 'interaction'] } }, resultContracts: [null] },
  survey: { id: 'survey', audience: 'agent-facing', domain: 'book', subjects: ['scope'], cardinality: 'one', parameters: {}, resultContracts: [null], authority: 'book-organizer', registrations: ['architectural-survey'], outputs: ['rationale'] },
  'architectural-survey': { id: 'architectural-survey', audience: 'agent-facing', domain: 'architecture', subjects: ['entity', 'scope'], cardinality: 'unordered-nonempty', parameters: {}, resultContracts: [null], authority: 'book-account' },
  rationale: { id: 'rationale', audience: 'agent-facing', domain: 'book', subjects: ['book-object'], cardinality: 'unordered-nonempty', parameters: {}, resultContracts: [null], authority: 'book-account' },
  explain: { id: 'explain', audience: 'human-facing', domain: 'subjects', subjects: ['content', 'designation', 'investigram'], cardinality: 'unordered-nonempty', parameters: {}, resultContracts: [null] },
};
const create = (...extra: ContentTypeContract[]) => new ContributionLedger({ session, investigations: contracts, catalog: new ContentCatalog([proseContract, identificationContract, ...bookContentContracts, ...extra]), authorizesNativeIdentity: () => true });
const project: SubjectRef = { kind: 'scope', scope: 'configured-project' };
const request = (operation: string, subjects: readonly SubjectRef[] = [project], parameters: InvocationRequest['parameters'] = {}): InvocationRequest => ({ operation, subjects: subjects.map(subject => ({ subject, role: null })), parameters, resultContract: null, context: [] });
const localItem = (owner: string, item: string) => ({ kind: 'item' as const, item: { investigram: { local: owner }, item } });
const localObject = (local: string) => ({ local });

function mixed(ledger: ContributionLedger) {
  const module = discoverModule(ledger).entity('module');
  const survey = ledger.invoke(request('survey')), architecture = ledger.invoke(request('architectural-survey', [{ kind: 'entity', entity: module }]));
  const result = submit(ledger, agentic(), [{ key: 'independent', qualification: caveat,
    items: [
      { key: 'architecture', type: 'prose', body: { text: 'Calls share one admission state.' }, qualification: caveat, acceptanceContract: 'architectural-survey', referents: [module] },
    ], attributes: [{ key: 'admission', entity: module, type: 'concern', label: 'admission', meaning: 'Admission', acceptanceContract: 'architectural-survey' }],
    declarations: [
      { key: 'account', operation: 'add', target: { kind: 'result', result: architecture.result.id }, members: [localItem('independent', 'architecture')], qualification: caveat, acceptanceContract: 'architectural-survey' },
      { key: 'entity-account', operation: 'add', target: { kind: 'entity', entity: module, attribute: { local: 'admission' } }, members: [localItem('independent', 'architecture')], qualification: caveat, acceptanceContract: 'architectural-survey' },
    ] }], { invocation: architecture.invocation.id });
  const book = submit(ledger, agentic(), [{ key: 'guide', qualification: caveat,
    items: [{ key: 'book', type: 'prose', body: { text: 'Place admission beside scheduling.' }, referents: [module] }],
    declarations: [
      { key: 'coverage', operation: 'add', target: { kind: 'result', result: survey.result.id }, members: [localItem('guide', 'book'), { kind: 'item', item: result.item('independent', 'architecture') }] },
    ], options: [{ key: 'next', meaning: 'Book next step', request: request('survey') }] }], { invocation: survey.invocation.id });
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
  assert.equal(consumer.designations(architecture.result.id, { content: true }).length, 1);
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
  assert.throws(() => ledger.invoke({ ...request('architectural-survey'), context: [{ kind: 'investigram', investigram: book.investigram('guide') }] }), /book-domain/);
  const explanatory = ledger.invoke(request('explain', [{ kind: 'content', item: result.item('independent', 'architecture'), component: null }, { kind: 'content', item: book.item('guide', 'book'), component: null }]));
  assert.equal(explanatory.invocation.domain, 'book');
  assert.equal(ledger.invoke(request('explain', [{ kind: 'content', item: result.item('independent', 'architecture'), component: null }])).invocation.domain, 'architecture');
  submit(ledger, agentic(), [{ key: 'conflict', qualification: caveat,
    inconsistencies: [{ key: 'book-judgment', endpoints: [{ kind: 'association', association: result.use('independent', 'account') }, { kind: 'association', association: book.use('guide', 'coverage') }], grounds: { text: 'A book-domain comparison, unavailable as architectural evidence.' } }] }], { invocation: survey.invocation.id });
  const bounded = consumer.association(result.use('independent', 'account'));
  assert.deepEqual(bounded.status.inconsistencies, []);
  assert.match(bounded.withheld.join(), /withheld/, 'omitted book inconsistency metadata remains explicitly bounded');
});

function independentAnswers(ledger: ContributionLedger) {
  const { result, survey, architecture } = mixed(ledger);
  const alternative = submit(ledger, agentic(), [{ key: 'other', qualification: caveat,
    items: [{ key: 'claim', type: 'prose', body: { text: 'Each call owns admission.' } },
      { key: 'sibling', type: 'prose', body: { text: 'Unrelated observation.' } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: architecture.result.id },
      members: [localItem('other', 'claim')] }] }], { invocation: architecture.invocation.id });
  const answers = [
    { entry: result.use('independent', 'account'), item: result.item('independent', 'architecture') },
    { entry: alternative.use('other', 'answer'), item: alternative.item('other', 'claim') },
  ];
  return { answers, survey, architecture, sibling: alternative.item('other', 'sibling') };
}

test('item disputes follow exact items and their direct uses without exposing the report or disputing siblings', () => {
  const ledger = create(), { answers, survey, architecture, sibling } = independentAnswers(ledger);
  const observer = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  for (const { entry, item } of answers) observer.member(entry, item);
  const compare = (invocation: InvocationId, key: string) => {
    const report = submit(ledger, agentic(), handle => {
      for (const { entry, item } of answers) handle.member(entry, item, { excerptCharacters: 10 });
      return [{ key: 'comparison', qualification: caveat, inconsistencies: [{ key,
        endpoints: answers.map(({ item }) => ({ kind: 'item', item })), grounds: { text: `Comparison by ${key}.` } }] }];
    }, { invocation });
    return { investigram: report.investigram('comparison'), metadata: 'inconsistency' as const, key };
  };
  const privateReport = compare(survey.invocation.id, 'book-judgment');
  const broad = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const reader = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  const withheld = ['Book-domain metadata withheld.'];
  for (const { entry, item } of answers) {
    const use = broad.association(entry);
    assert.deepEqual(use.memberInconsistencies, [{ item, inconsistencies: [privateReport] }]);
    assert.deepEqual(use.status.inconsistencies, []);
    assert.equal(use.status.standing.state, 'standing');
    assert.deepEqual([...use.status.membership, ...use.status.producing], []);
    const excerpt = broad.member(entry, item, { excerptCharacters: 10 }).item;
    assert.equal(excerpt.coverage, 'excerpt');
    for (const delivered of [broad.item(item), excerpt, broad.association(entry, { content: true }).content[0]!,
      broad.investigram(item.investigram).items[0]!]) {
      assert.deepEqual(delivered.inconsistencies, [privateReport]);
      assert.deepEqual(delivered.withheld, []);
      assert.doesNotMatch(JSON.stringify(delivered), /Comparison by/);
    }
    const restricted = reader.member(entry, item, { excerptCharacters: 10 });
    assert.deepEqual(restricted.association.memberInconsistencies, []);
    assert.deepEqual(restricted.association.withheld, withheld);
    assert.deepEqual(restricted.item.inconsistencies, []);
    assert.deepEqual(restricted.item.withheld, withheld);
    assert.ok(!JSON.stringify(restricted).includes(privateReport.investigram));
    assert.doesNotMatch(JSON.stringify(restricted), /book-judgment|Comparison by/);
  }
  assert.deepEqual(broad.designations(architecture.result.id, { content: true }).map(use => use.content[0]!.inconsistencies),
    [[privateReport], [privateReport]]);
  assert.deepEqual(broad.item(sibling).inconsistencies, []);
  assert.deepEqual(reader.item(sibling).withheld, []);
  assert.ok(!broad.deliveries.some(value => value.kind === 'metadata'));
  assert.match(JSON.stringify(broad.metadata(privateReport)), /Comparison by book-judgment/);
  assert.throws(() => reader.metadata(privateReport), InvalidAcquisition);
  assert.ok(!reader.deliveries.some(value => value.kind === 'metadata'));
  assert.deepEqual(ledger.status.pending(observer), []);
  assert.equal(observer.notifyRestricted(), null);

  const visibleReport = compare(architecture.invocation.id, 'architecture-judgment');
  const { entry, item } = answers[0]!;
  assert.deepEqual(broad.item(item).inconsistencies, [privateReport, visibleReport]);
  const visible = reader.association(entry, { content: true }).content[0]!;
  assert.deepEqual(visible.inconsistencies, [visibleReport]);
  assert.deepEqual(visible.withheld, withheld);
  assert.deepEqual(reader.association(entry).memberInconsistencies, [{ item, inconsistencies: [visibleReport] }]);
  assert.match(JSON.stringify(reader.metadata(visibleReport)), /Comparison by architecture-judgment/);
});

test('a Book comparison is discoverable on both independent answers without changing standing or warning readers', () => {
  const ledger = create(), { answers, survey, architecture } = independentAnswers(ledger);
  const targets = answers.map(({ entry }) => entry);
  const observer = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  for (const address of targets) observer.association(address);
  const report = submit(ledger, agentic(), handle => {
    for (const address of targets) handle.association(address, { content: true });
    return [{ key: 'comparison', qualification: caveat, inconsistencies: [{ key: 'conflict',
      endpoints: [{ kind: 'association', association: targets[0]! }, { kind: 'association', association: targets[1]! }],
      grounds: { text: 'Private comparison of admission ownership.' } }] }];
  }, { invocation: survey.invocation.id });
  const metadata = { investigram: report.investigram('comparison'), metadata: 'inconsistency' as const, key: 'conflict' };
  const broad = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const reader = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  for (const target of targets) {
    assert.deepEqual(broad.association(target).status.inconsistencies, [metadata]);
    assert.match(JSON.stringify(broad.metadata(metadata)), /Private comparison/);
    const delivery = reader.association(target);
    assert.deepEqual(delivery.withheld, ['Book-domain metadata withheld.']);
    assert.deepEqual(delivery.status.inconsistencies, []);
    assert.equal(delivery.status.standing.state, 'standing');
    assert.deepEqual([...delivery.status.membership, ...delivery.status.producing], []);
    assert.ok(!JSON.stringify(delivery).includes(metadata.investigram));
    assert.doesNotMatch(JSON.stringify(delivery), /Private comparison/);
  }
  assert.throws(() => reader.metadata(metadata), InvalidAcquisition);
  assert.deepEqual(reader.deliveries.map(value => value.kind), ['association', 'association']);
  assert.deepEqual(ledger.status.pending(observer), []);
  assert.equal(observer.notifyRestricted(), null);
});

test('incompatible designation and cross-domain support reject the whole pool atomically', () => {
  const ledger = create(), { survey, architecture, result, book } = mixed(ledger);
  for (const content of [
    { key: 'bad', qualification: caveat, declarations: [{ key: 'answer', operation: 'add', acceptanceContract: 'architectural-survey', qualification: caveat, target: { kind: 'result', result: survey.result.id }, members: [{ kind: 'item', item: result.item('independent', 'architecture') }] }] },
    { key: 'bad', qualification: caveat, declarations: [{ key: 'answer', operation: 'add', acceptanceContract: 'architectural-survey', qualification: caveat, target: { kind: 'result', result: architecture.result.id }, members: [{ kind: 'item', item: book.item('guide', 'book') }] }] },
    { key: 'bad', qualification: caveat, items: [{ key: 'account', type: 'prose', acceptanceContract: 'architectural-survey', qualification: caveat, body: { text: 'Not architectural evidence' }, support: [book.item('guide', 'book')] }] },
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
  const entity = ledger.accept([account]).productions[0]!.entities.mechanism!;
  assert.equal(ledger.entity(entity).entityKind, 'mechanism');
  const registered = ledger.registerInquiry(organizer, request('architectural-survey', [{ kind: 'entity', entity }]));
  assert.equal(registered.invocation.domain, 'architecture');
  const receipt = ledger.accept([{ production: organizer, contribution: { investigrams: [tag, {
    key: 'guide', qualification: caveat, referents: [entity],
    attributes: [{ key: 'location', entity, type: 'concern', label: 'Location', meaning: 'Where to read about the mechanism' }],
    declarations: [{ key: 'entry', operation: 'add', target: { kind: 'entity', entity, attribute: localObject('location') },
      members: [{ kind: 'item', item: result.item('independent', 'architecture') }] }],
  }] } }]).productions[0]!;
  assert.equal(ledger.bookObject(receipt.bookObjects.tag!).kind, 'book-tag');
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
    { items: [{ ...item, qualification: caveat, acceptanceContract: 'architectural-survey' }] },
    { declarations: [{ ...selection, members: [localItem('account', 'text')], acceptanceContract: 'architectural-survey', qualification: caveat }] },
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
  ledger.accept([account, { production: organizer, contribution: { investigrams: [permitted] } }]);
  assert.equal(ledger.position, before + 1);
});

test('only Architecture producers revise architectural uses, including with an explicit output contract', () => {
  const ledger = create(), { result, architecture, survey, book } = mixed(ledger);
  for (const old of [result.use('independent', 'entity-account'), result.use('independent', 'account')]) {
    for (const operation of ['withdraw', 'supersede'] as const) {
      const handle = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
      const before = JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]);
      const declaration = { key: 'change', operation, displaces: [old], grounds: { text: 'Book-only placement judgment' },
        ...(operation === 'supersede' ? { target: ledger.association(old).declaration.target, members: [{ kind: 'item', item: book.item('guide', 'book') }] } : {}) };
      assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat, declarations: [declaration] }] } }]), /domain of every displaced use/);
      assert.equal(JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]), before);
      assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat,
        declarations: [{ ...declaration, acceptanceContract: 'architectural-survey', qualification: caveat }] }] } }]), /Output contract/);
      assert.equal(ledger.standing(old).state, 'standing');
    }
  }
  const revised = submit(ledger, agentic(), [{ key: 'revision', qualification: caveat, declarations: [{ key: 'entity', operation: 'supersede',
    acceptanceContract: 'architectural-survey', qualification: caveat,
    target: ledger.association(result.use('independent', 'entity-account')).declaration.target, members: [{ kind: 'item', item: result.item('independent', 'architecture') }],
    displaces: [result.use('independent', 'entity-account')], grounds: { text: 'Narrow the claim to shared admission state.', support: [result.item('independent', 'architecture')] } }] }], { invocation: architecture.invocation.id });
  submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'answer', operation: 'withdraw', acceptanceContract: 'architectural-survey', qualification: caveat,
    displaces: [result.use('independent', 'account')], grounds: { text: 'The retained account omits the required failure cases.', support: [result.item('independent', 'architecture')] } }] }], { invocation: architecture.invocation.id });
  const consumer = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  const old = consumer.association(result.use('independent', 'entity-account'));
  assert.equal(old.status.standing.state, 'displaced'); assert.equal(old.displacements.length, 1);
  assert.equal(old.displacements[0]!.establishes?.investigram, revised.investigram('revision'));
  assert.deepEqual(old.withheld, []);
  assert.equal(consumer.association(result.use('independent', 'account')).displacements[0]!.declaration.grounds?.text, 'The retained account omits the required failure cases.');
  assert.deepEqual(consumer.designations(architecture.result.id), []);
});

function smallMap(ledger: ContributionLedger) {
  const one = ledger.registerPage(request('overview', [project], { perspective: 'responsibility' }));
  const two = ledger.registerPage(request('overview', [project], { perspective: 'interaction' }));
  const account = ledger.invoke(request('architectural-survey'));
  const survey = ledger.invoke(request('survey'));
  const result = submit(ledger, agentic(), [{ key: 'map', qualification: caveat,
    bookObjects: [{ key: 'tag', kind: 'book-tag' }, { key: 'account', kind: 'account-node', result: account.result.id },
      { key: 'relationship', kind: 'book-relationship', endpoints: [one.id, two.id] }],
    items: [{ key: 'tag', type: 'book-description', body: { name: 'Coordination', description: 'Shared control across calls' } },
      { key: 'assignment', type: 'book-tag-assignment', body: { tag: localObject('tag'), definitions: [{ investigram: { local: 'map' }, declaration: 'tag' }] } },
      { key: 'edge', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: one.id, narrower: two.id, perspectives: [{ tag: localObject('tag'), definitions: [{ investigram: { local: 'map' }, declaration: 'tag' }] }], grounds: 'The responsibility question covers the participants of this interaction.' } }],
    declarations: [
      { key: 'tag', operation: 'add', target: { kind: 'book-object', object: localObject('tag'), role: 'description' }, members: [localItem('map', 'tag')] },
      { key: 'assignment', operation: 'add', target: { kind: 'book-object', object: one.id, role: 'tag-assignment' }, members: [localItem('map', 'assignment')] },
      { key: 'edge', operation: 'add', target: { kind: 'book-object', object: localObject('relationship'), role: 'relationship' }, members: [localItem('map', 'edge')] },
    ] }], { invocation: survey.invocation.id });
  return { one, two, survey, result, objects: result.acceptance.productions[0]!.bookObjects };
}

test('book identities and atomic relationship revisions retain exact history and independent alternatives', () => {
  const ledger = create(), { one, two, survey, result, objects } = smallMap(ledger);
  const first = ledger.bookObject(objects.relationship!);
  assert.equal(first.kind, 'book-relationship');
  const second = ledger.establishRelationship([one.id, two.id]);
  assert.notEqual(first.id, second.id);
  assert.equal(ledger.associations({ kind: 'book-object', object: second.id, role: 'relationship' }, 'current').length, 0);
  const original = ledger.item(result.item('map', 'edge'));
  const revised = submit(ledger, agentic(), handle => {
    handle.association(result.use('map', 'edge'), { content: true });
    return [{ key: 'reverse', qualification: caveat,
      items: [{ key: 'edge', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: two.id, narrower: one.id, perspectives: [], grounds: 'The interaction supplies context for the narrower responsibility question.' } }],
      declarations: [{ key: 'edge', operation: 'supersede', target: { kind: 'book-object', object: first.id, role: 'relationship' }, members: [localItem('reverse', 'edge')], displaces: [result.use('map', 'edge')], grounds: { text: 'Correct the earlier direction with new grounds.' } }] }];
  }, { invocation: survey.invocation.id });
  assert.deepEqual(ledger.item(result.item('map', 'edge')), original);
  assert.equal((ledger.item(revised.item('reverse', 'edge')).body as { broader: BookNodeId }).broader, two.id);
  assert.deepEqual(ledger.bookObject(first.id), first);
  assert.equal(ledger.standing(result.use('map', 'assignment')).state, 'standing');
  assert.equal(ledger.standing(result.use('map', 'edge')).state, 'displaced');
});

test('tag and AccountNode creation require organizer authority and malformed book assertions are atomic', () => {
  const ledger = create(), { one, two, survey, objects } = smallMap(ledger);
  const account = ledger.invoke(request('architectural-survey'));
  for (const object of [{ key: 'illegal', kind: 'book-tag' }, { key: 'illegal', kind: 'account-node', result: account.result.id }]) {
    const handle = ledger.begin({ producer: agentic(), invocation: account.invocation.id });
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat, bookObjects: [object], items: [{ key: 'text', type: 'prose', body: { text: 'Trying to create book objects' } }] }] } }]), /book-domain production/);
  }
  const before = ledger.bookObjects();
  const invalid: SubmittedInvestigram = { key: 'invalid', qualification: caveat,
    bookObjects: [{ key: 'uncommitted-tag', kind: 'book-tag' }],
    items: [{ key: 'edge', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: one.id, narrower: objects.account, perspectives: [], grounds: 'Wrong fixed endpoint' } }],
    declarations: [{ key: 'edge', operation: 'add', target: { kind: 'book-object', object: objects.relationship as BookObjectId, role: 'relationship' }, members: [localItem('invalid', 'edge')] }] };
  const handle = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [invalid] } }]), /fixed endpoints/);
  assert.deepEqual(ledger.bookObjects(), before);
  assert.throws(() => ledger.establishRelationship([one.id, one.id]), /distinct/);
  const consumer = ledger.begin({ producer: agentic(), invocation: account.invocation.id });
  assert.throws(() => consumer.bookObject(two.id), InvalidAcquisition);
  assert.throws(() => consumer.inventory({ kind: 'book-object', object: one.id, role: 'any' }, 'current-only'), InvalidAcquisition);
  const bookConsumer = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  assert.deepEqual(bookConsumer.bookObject(objects.relationship!).identity, ledger.bookObject(objects.relationship!));
});

test('empty question and endpoint discovery gains precise registration causes, including opposite-endpoint introduction', () => {
  const ledger = create();
  const survey = ledger.invoke(request('survey'));
  const one = ledger.registerPage(request('overview', [project], { perspective: 'responsibility' }));
  const two = ledger.registerPage(request('overview', [project], { perspective: 'interaction' }));
  const observer = submit(ledger, agentic(), handle => {
    assert.deepEqual(handle.discoverScope({ kind: 'questions', investigation: 'architectural-survey' }).entries, []);
    assert.deepEqual(handle.discoverScope({ kind: 'relationships', endpoint: one.id, other: null }).entries, []);
    return [{ key: 'empty', qualification: caveat, items: [{ key: 'observation', type: 'prose', body: { text: 'No matching accounts or relationship targets at the captured point.' } }] }];
  }, { invocation: survey.invocation.id });
  const unrelated = ledger.establishRelationship([two.id, ledger.registerPage(request('explain', [{ kind: 'content', item: observer.item('empty', 'observation'), component: null }])).id as BookNodeId]);
  assert.equal(ledger.status.investigram(observer.investigram('empty')).producing.length, 0);
  const question = ledger.invoke(request('architectural-survey'));
  ledger.invoke(request('architectural-survey'), { fresh: true });
  const relationship = ledger.establishRelationship([two.id, one.id]);
  const causes = ledger.status.investigram(observer.investigram('empty')).producing;
  assert.equal(causes.length, 2);
  assert.ok(causes.every(cause => cause.operation === 'register'));
  assert.ok(causes.some(cause => cause.operation === 'register' && cause.event.subject.kind === 'question' && cause.event.subject.result === question.result.id));
  assert.ok(causes.some(cause => cause.operation === 'register' && cause.event.subject.kind === 'book-object' && cause.event.subject.object === relationship.id));
  assert.ok(!JSON.stringify(causes).includes(unrelated.id));
  const consumer = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  assert.equal(consumer.discoverScope({ kind: 'questions', investigation: 'architectural-survey' }).entries.length, 1, 'fresh execution does not duplicate a question');
  assert.equal(consumer.discoverScope({ kind: 'relationships', endpoint: one.id, other: two.id }).entries[0]!.identity, relationship.id);
  const inherited = submit(ledger, agentic(), handle => {
    handle.item(observer.item('empty', 'observation'));
    return [{ key: 'later', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'Read with the existing registration concerns disclosed.' } }] }];
  }, { invocation: survey.invocation.id });
  assert.equal(ledger.status.investigram(inherited.investigram('later')).producing.length, 0, 'delivered existing concerns are known context');
});

test('tag lookup tracks independent assignments and withdrawals without changing historical inventories', () => {
  const ledger = create(), { one, two, survey, result, objects } = smallMap(ledger);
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
  const added = submit(ledger, agentic(), [{ key: 'assignment', qualification: caveat, declarations: [
    { key: 'two', operation: 'add', target: { kind: 'book-object', object: two.id, role: 'tag-assignment' }, members: [{ kind: 'item', item: result.item('map', 'assignment') }] },
    { key: 'alternative', operation: 'add', target: { kind: 'book-object', object: one.id, role: 'tag-assignment' }, members: [{ kind: 'item', item: result.item('map', 'assignment') }] },
  ] }], { invocation: survey.invocation.id });
  const paged = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const scope = { kind: 'nodes-by-tag' as const, tag };
  assert.deepEqual(paged.discoverScope(scope, { limit: 1 }).entries.map(entry => entry.identity), [one.id]);
  const withdrawal = submit(ledger, agentic(), [{ key: 'withdrawal', qualification: caveat, declarations: [{ key: 'one', operation: 'withdraw', displaces: [result.use('map', 'assignment')], grounds: { text: 'Retire this use; its independent alternative remains.' } }] }], { invocation: survey.invocation.id });
  assert.ok(ledger.status.investigram(observer.investigram('observer')).producing.some(cause => cause.operation === 'withdraw' && cause.change.investigram === withdrawal.investigram('withdrawal')));
  const historyCauses = ledger.status.investigram(allHistory.investigram('history')).producing;
  assert.equal(historyCauses.length, 1, 'the added alternative changes history, withdrawal does not remove its address');
  assert.ok(historyCauses.every(cause => cause.operation === 'add'));
  const found = ledger.discovery.page({ kind: 'nodes-by-tag', tag }, 'book');
  assert.deepEqual(found.entries.map(entry => entry.identity), [one.id, two.id]);
  assert.deepEqual(found.entries[0]!.assignments, [added.use('assignment', 'alternative')]);
  submit(ledger, agentic(), [{ key: 'last', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', displaces: [added.use('assignment', 'alternative')], grounds: { text: 'Remove the last matching assignment.' } }] }], { invocation: survey.invocation.id });
  assert.deepEqual(ledger.discovery.page(scope, 'book').entries.map(entry => entry.identity), [two.id]);
  const omitted = submit(ledger, agentic(), [{ key: 'omitted', qualification: caveat, declarations: [
    { key: 'remove', operation: 'withdraw', displaces: [added.use('assignment', 'two')], grounds: { text: 'Retire an assignment on the next page.' } }],
  }], { invocation: survey.invocation.id }).use('omitted', 'remove');
  assert.deepEqual(paged.pending().at(-1)?.change, omitted);
  assert.deepEqual(paged.pending().at(-1)?.routes, [{ kind: 'discovery-scope', scope, effect: 'removal' }]);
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
  const ledger = create(), { one, two, survey, result, objects } = smallMap(ledger);
  const access = bookAccess(new MemoryProgramRecordStore(), ledger);
  ledger.establishRelationship([one.id, objects.account as BookNodeId]);
  ledger.establishRelationship([objects.account as BookNodeId, two.id]);
  const before = access.map();
  assert.equal(before.pages.length, 2); assert.equal(before.tags.length, 1); assert.equal(before.relationships.length, 1);
  assert.equal(before.relationships[0]!.identity.id, objects.relationship);
  assert.ok(Object.isFrozen(before)); assert.ok(Object.isFrozen(before.pages));
  const immutable = JSON.stringify(before);
  submit(ledger, agentic(), [{ key: 'retire', qualification: caveat, declarations: [{ key: 'edge', operation: 'withdraw', displaces: [result.use('map', 'edge')], grounds: { text: 'This broader-context interpretation is no longer supported.' } }] }], { invocation: survey.invocation.id });
  assert.equal(JSON.stringify(access.exactMap(before.id)), immutable);
  const current = access.map();
  assert.notEqual(current.id, before.id);
  assert.equal(current.relationships.length, 1, 'target identity remains discoverable after assertion withdrawal');
  assert.equal(current.relationships[0]!.associations.length, 0, 'empty relationship target asserts no connection');
  const history = access.inspect(objects.relationship!, true);
  assert.equal(history.associations[0]!.status.standing.state, 'displaced');
  assert.equal(history.support.changes[0]!.declaration.grounds?.text, 'This broader-context interpretation is no longer supported.');
  assert.equal(ledger.productions().length, 2, 'read-only map and client acquisition produced no work or exposure');
});

test('page-map keeps a referenced tag without a current definition and preserves its qualified uses', async () => {
  const { bookAccess } = await import('../src/lib/application/book.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { one, survey, objects, result } = smallMap(ledger);
  const access = bookAccess(new MemoryProgramRecordStore(), ledger);
  const target = { kind: 'book-object' as const, object: objects.tag!, role: 'description' as const };
  const extra = submit(ledger, agentic(), [{ key: 'extra', qualification: caveat,
    items: [{ key: 'name', type: 'book-description', body: { name: 'Concurrency', description: 'Another perspective.' } },
      { key: 'label', type: 'prose', body: { text: 'Review vocabulary' } }],
    declarations: [{ key: 'meaning', operation: 'add', target, members: [localItem('extra', 'name')] },
      { key: 'label', operation: 'add', target: { ...target, role: 'label' }, members: [localItem('extra', 'label')] }] }],
  { invocation: survey.invocation.id });
  const before = access.map(), original = JSON.stringify(before);
  const retire = (use: ReturnType<typeof result.use>) => submit(ledger, agentic(), [{ key: 'retire', qualification: caveat,
    declarations: [{ key: 'remove', operation: 'withdraw', displaces: [use], grounds: { text: 'Retire this use.' } }] }],
  { invocation: survey.invocation.id }).use('retire', 'remove');
  const cause = retire(result.use('map', 'tag'));
  assert.equal(access.map().tags[0]!.hasCurrentDefinition, true, 'an independent definition still stands');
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
    assert.deepEqual(use.status.membership.map(c => c.change), [extra.use('extra', 'meaning'), cause, last]);
  }
  assert.equal(JSON.stringify(access.exactMap(before.id)), original);
  assert.ok(Object.isFrozen(tag));
  assert.equal(ledger.position, position);
  retire(result.use('map', 'assignment'));
  assert.equal(access.map().tags[0]!.identity.id, objects.tag, 'the included relationship still references the tag');
  retire(result.use('map', 'edge'));
  assert.deepEqual(access.map().tags, []);
});

test('registration concerns propagate through actual producer input and captured answer support', async () => {
  const { bookAccess } = await import('../src/lib/application/book.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { survey, one, two, objects } = smallMap(ledger);
  const observed = submit(ledger, agentic(), handle => {
    handle.discoverScope({ kind: 'questions', investigation: 'rationale' });
    return [{ key: 'observed', qualification: caveat, items: [{ key: 'account', type: 'prose', body: { text: 'No prior rationale found in the captured question inventory.' } }],
      declarations: [{ key: 'observation', operation: 'add', target: { kind: 'result', result: survey.result.id }, members: [localItem('observed', 'account')] }] }];
  }, { invocation: survey.invocation.id });
  const dependent = submit(ledger, agentic(), handle => {
    handle.association(observed.use('observed', 'observation'));
    return [{ key: 'dependent', qualification: caveat, items: [{ key: 'label', type: 'prose', body: { text: 'A map annotation based on that context.' } }], declarations: [{ key: 'label', operation: 'add', target: { kind: 'book-object', object: one.id, role: 'label' }, members: [localItem('dependent', 'label')] }] }];
  }, { invocation: survey.invocation.id });
  ledger.invoke(request('rationale', [{ kind: 'book-object', object: objects.tag! }]));
  const causes = ledger.status.investigram(dependent.investigram('dependent')).producing;
  assert.equal(causes.length, 1); assert.ok(causes[0]!.routes.some(route => route.kind === 'through-entry'));
  const access = bookAccess(new MemoryProgramRecordStore(), ledger), map = access.map();
  assert.equal(map.pages[0]!.node.support.registrations.length, 1);
  const unchanged = JSON.stringify(map);
  ledger.establishRelationship([two.id, objects.account as BookNodeId]);
  assert.equal(JSON.stringify(access.exactMap(map.id)), unchanged);
});

test('book-object subject initialization supplies defining information through real dialog acquisition', async () => {
  const { conductDialog } = await import('../src/lib/contributions/dialog.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { objects } = smallMap(ledger);
  const invocation = ledger.invoke(request('rationale', [{ kind: 'book-object', object: objects.relationship! }]));
  const execution = await conductDialog({ ledger, store: new MemoryProgramRecordStore(), invocation: invocation.invocation.id,
    operation: { id: 'rationale', method: 'test/rationale@1', objective: 'Inspect the selected book object.' },
    evidence: { lookup: () => undefined, query: () => assert.fail('No source acquisition requested') }, check: async () => {},
    agent: { identity: { provider: 'postcode-test', model: 'scripted', configuration: {}, origin: 'scripted' }, open: () => ({ close() {}, async exchange(input) {
      const response = input.responses[0] as { kind: string; value: { identity: { endpoints: readonly BookNodeId[] } } };
      assert.equal(response.kind, 'book-object'); assert.equal(response.value.identity.endpoints.length, 2);
      return { kind: 'submit' as const, contribution: { investigrams: [], report: { inability: 'Controlled baseline inspection only.' } } };
    } }) } });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.deepEqual(execution.production.deliveries, [], 'identity delivery did not invent acquisition of qualified attributes');
});

test('initially empty tag discovery observes first assignment while tag renaming requires separate meaning acquisition', () => {
  const ledger = create(), { survey, one, result, objects } = smallMap(ledger);
  const tag = objects.tag as import('../src/lib/contributions/model.js').BookTagId;
  submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', displaces: [result.use('map', 'assignment')], grounds: { text: 'Prepare an empty lookup.' } }] }], { invocation: survey.invocation.id });
  const observer = submit(ledger, agentic(), handle => {
    assert.deepEqual(handle.discoverScope({ kind: 'nodes-by-tag', tag }).entries, []);
    return [{ key: 'observer', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'No tagged nodes at this captured point.' } }] }];
  }, { invocation: survey.invocation.id });
  submit(ledger, agentic(), [{ key: 'rename', qualification: caveat, items: [{ key: 'name', type: 'book-description', body: { name: 'Call coordination', description: 'The same organizing concern with a clearer name.' } }], declarations: [{ key: 'rename', operation: 'supersede', target: { kind: 'book-object', object: tag, role: 'description' }, members: [localItem('rename', 'name')], displaces: [result.use('map', 'tag')], grounds: { text: 'Clarify the label without changing tag identity.' } }] }], { invocation: survey.invocation.id });
  assert.equal(ledger.status.investigram(observer.investigram('observer')).producing.length, 0);
  submit(ledger, agentic(), [{ key: 'assign', qualification: caveat, declarations: [{ key: 'new', operation: 'add', target: { kind: 'book-object', object: one.id, role: 'tag-assignment' }, members: [{ kind: 'item', item: result.item('map', 'assignment') }] }] }], { invocation: survey.invocation.id });
  assert.equal(ledger.status.investigram(observer.investigram('observer')).producing.length, 1);
});

test('architecture inventories exclude book additions while preserving removal of an acquired architectural use', () => {
  const ledger = create(), { architecture, survey, module, result, book } = mixed(ledger);
  const observer = submit(ledger, agentic(), handle => {
    handle.inventory({ kind: 'entity', entity: module, role: 'any' }, 'current-only');
    return [{ key: 'observer', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'Architectural accounts in the selected scope.' } }] }];
  }, { invocation: architecture.invocation.id });
  submit(ledger, agentic(), [{ key: 'book', qualification: caveat, attributes: [{ key: 'book-placement', entity: module, type: 'concern', label: 'book-placement', meaning: 'Book placement' }],
  declarations: [{ key: 'annotation', operation: 'add', target: { kind: 'entity', entity: module, attribute: { local: 'book-placement' } }, members: [{ kind: 'item', item: book.item('guide', 'book') }] }] }], { invocation: survey.invocation.id });
  assert.equal(ledger.status.investigram(observer.investigram('observer')).producing.length, 0);
  const consumer = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
  const listing = consumer.inventory({ kind: 'entity', entity: module, role: 'any' }, 'current-only');
  assert.equal(listing.withheld, 1); assert.equal(listing.complete, false);
  const visible = consumer.inventory(listing.scope, 'current-only', {});
  assert.deepEqual(visible.listed, listing.listed);
  assert.equal(visible.coverage?.total, listing.listed.length);
  assert.equal(visible.complete, true);
  assert.equal('withheld' in visible, false);
  submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', acceptanceContract: 'architectural-survey', qualification: caveat, displaces: [result.use('independent', 'entity-account')], grounds: { text: 'The architectural account omitted relevant failure cases.' } }] }], { invocation: architecture.invocation.id });
  assert.equal(ledger.status.investigram(observer.investigram('observer')).producing.length, 1);
  assert.equal(consumer.pending().length, 1, 'architectural revision is a permitted exact concern');
});

test('real dialog dispatch delivers registration notices once and records known context', async () => {
  const { conductDialog } = await import('../src/lib/contributions/dialog.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = create(), { survey, objects } = smallMap(ledger);
  const observed = submit(ledger, agentic(), handle => {
    handle.discoverScope({ kind: 'questions', investigation: 'rationale' });
    return [{ key: 'observed', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'No earlier rationale in this scope.' } }],
      declarations: [{ key: 'observation', operation: 'add', target: { kind: 'result', result: survey.result.id }, members: [localItem('observed', 'text')] }] }];
  }, { invocation: survey.invocation.id });
  let turn = 0;
  const execution = await conductDialog({ ledger, store: new MemoryProgramRecordStore(), invocation: survey.invocation.id,
    operation: { id: 'survey', method: 'test/survey@1', objective: 'Inspect retained context.' },
    evidence: { lookup: () => undefined, query: () => assert.fail('No source acquisition requested') }, check: async () => {},
    agent: { identity: { provider: 'postcode-test', model: 'scripted', configuration: {}, origin: 'scripted' }, open: () => ({ close() {}, async exchange(input) {
      turn++;
      if (turn === 1) return { kind: 'tools' as const, requests: [{ kind: 'entry', entry: observed.use('observed', 'observation') }] };
      if (turn === 2) {
        ledger.invoke(request('rationale', [{ kind: 'book-object', object: objects.tag! }]));
        return { kind: 'tools' as const, requests: [] };
      }
      assert.equal(input.notices.length, 1); assert.equal(input.notices[0]!.operation, 'register');
      return { kind: 'submit' as const, contribution: { investigrams: [], report: { inability: 'Controlled notice exercise only.' } } };
    } }) } });
  assert.equal(turn, 3); assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.production.deliveries.filter(delivery => delivery.kind === 'registration-notice').length, 1);
  assert.equal(ledger.status.production(execution.production.id).length, 1, 'the direct notice leaves the path through the observation');
});

test('permitted output authority binds designations and withdrawals to the account inquiry', () => {
  const ledger = create(), { result, architecture, module } = mixed(ledger);
  const human = ledger.invoke(request('overview', [project], { perspective: 'responsibility' }));
  const humanAnswer = submit(ledger, agentic(), [{ key: 'human', qualification: caveat, declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: human.result.id }, members: [{ kind: 'item', item: result.item('independent', 'architecture') }] }] }], { invocation: human.invocation.id });
  for (const declaration of [
    { key: 'answer', operation: 'add', target: { kind: 'result', result: human.result.id }, members: [{ kind: 'item', item: result.item('independent', 'architecture') }] },
    { key: 'answer', operation: 'withdraw', displaces: [humanAnswer.use('human', 'answer')], grounds: { text: 'An unrelated account contract cannot withdraw this destination answer.' } },
  ]) {
    const handle = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id });
    const before = JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]);
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat,
      declarations: [{ ...declaration, acceptanceContract: 'architectural-survey', qualification: caveat }] }] } }]), /does not match/);
    assert.equal(JSON.stringify([ledger.position, ledger.investigrams(), ledger.bookObjects()]), before);
  }
  assert.equal(ledger.designations(human.result.id).length, 1);
  assert.equal(ledger.designations(architecture.result.id).length, 1);
  // Entity uses remain qualified associations of the account's content, not implicit answers.
  assert.equal(ledger.association(result.use('independent', 'entity-account')).declaration.target.kind, 'entity');
  assert.equal(ledger.item(result.item('independent', 'architecture')).acceptanceContract, 'architectural-survey');
  assert.equal(ledger.entries(module, result.acceptance.productions[0]!.attributes!.admission!).length, 1);
  assert.throws(() => captureInvestigations({ ...contracts, survey: { ...contracts.survey!, outputs: ['overview'] } }), /book-account/);
  assert.throws(() => captureInvestigations({ ...contracts, survey: { ...contracts.survey!, outputs: ['survey'] } }), /book-account/);
  assert.throws(() => captureInvestigations({ ...contracts, survey: { ...contracts.survey!, outputs: ['architectural-survey'] } }), /producing Domain/);
  assert.throws(() => captureInvestigations({ ...contracts, survey: { ...contracts.survey!, registrations: ['overview'] } }), /book-account/);
  assert.throws(() => captureInvestigations({ ...contracts, impossible: { ...contracts['architectural-survey']!, id: 'impossible', subjects: ['book-object'] } }), /book-object subjects/);
});

test('submission-borne page and relationship identities require a book-domain producer', () => {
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
  const accepted = submit(ledger, agentic(), [{ key: 'book', qualification: caveat, bookObjects: [{ key: 'page', kind: 'page-node', result: prospect.result.id }], items: [{ key: 'context', type: 'prose', body: { text: 'Prospective destination' } }] }], { invocation: survey.invocation.id });
  assert.equal(ledger.registerPage(prospect.invocation.request).id, accepted.acceptance.productions[0]!.bookObjects.page);
  assert.equal(ledger.establishRelationship([one.id, two.id]).kind, 'book-relationship');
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
  const ledger = create(), { survey, result: map } = smallMap(ledger);
  const inquiry = ledger.invoke(request('architectural-survey'));
  const account = historicalOutput(t, ledger, inquiry.invocation.id, survey.invocation.id, handle => {
    handle.association(map.use('map', 'edge'), { content: true });
    return [{ key: 'account', qualification: caveat, items: [{ key: 'architecture', type: 'prose', acceptanceContract: 'architectural-survey', qualification: caveat, body: { text: 'Calls share an admission decision.' } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: inquiry.result.id }, acceptanceContract: 'architectural-survey', qualification: caveat, members: [localItem('account', 'architecture')] }] }];
  });
  const sibling = submit(ledger, agentic(), [{ key: 'independent', qualification: caveat,
    items: [{ key: 'text', type: 'prose', body: { text: 'Independent account.' } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: inquiry.result.id }, members: [localItem('independent', 'text')] }] }],
  { invocation: inquiry.invocation.id }).use('independent', 'answer');
  const bounded = ledger.begin({ producer: agentic(), invocation: inquiry.invocation.id });
  const scope = { kind: 'result' as const, result: inquiry.result.id };
  bounded.inventory(scope, 'current-only', { limit: 1 });
  let turn = 0, hidden: ReturnType<typeof submit> | undefined;
  const inputs: import('../src/lib/contributions/dialog.js').DialogInput[] = [];
  const execution = await conductDialog({ ledger, store: new MemoryProgramRecordStore(), invocation: inquiry.invocation.id,
    operation: { id: 'architectural-survey', method: 'test/account@1', objective: 'Inspect retained architectural input.' },
    evidence: { lookup: () => undefined, query: () => { throw new Error('No source acquisition expected'); } }, check: async () => {},
    agent: { identity: { provider: 'postcode-test', model: 'scripted', configuration: {}, origin: 'scripted' }, open: () => ({ close() {}, async exchange(input) {
      inputs.push(input); turn++;
      if (turn === 1) return { kind: 'tools' as const, requests: [{ kind: 'entry', entry: sibling }] };
      if (turn === 2) {
        hidden = submit(ledger, agentic(), [{ key: 'private', qualification: caveat, declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [map.use('map', 'edge')], grounds: { text: 'PRIVATE BOOK GROUNDS' } }] }], { invocation: survey.invocation.id });
        return { kind: 'tools' as const, requests: [] };
      }
      if (turn === 3) return { kind: 'tools' as const, requests: [] };
      return { kind: 'submit' as const, contribution: { investigrams: [{ key: 'answer', qualification: caveat, items: [{ key: 'text', type: 'prose', body: { text: 'Answer with bounded input concerns.' } }] }] } };
    } }) } });
  assert.equal(execution.outcome.kind, 'accepted'); assert.equal(turn, 4); assert.ok(hidden);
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
  assert.deepEqual(ledger.status.association(sibling).producing, []);
  assert.deepEqual(bounded.notifyRestricted()?.affected, [{ kind: 'scope', scope }]);
  assert.deepEqual(later.item(account.item('account', 'architecture')).owner.causes, []);
  assert.match(later.association(account.use('account', 'answer')).owner.withheld.join(), /cause details withheld/);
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
  const ledger = create(), { survey, result: map } = smallMap(ledger);
  const inquiry = ledger.invoke(request('architectural-survey'));
  const account = historicalOutput(t, ledger, inquiry.invocation.id, survey.invocation.id, handle => {
    handle.association(map.use('map', 'edge'));
    handle.association(map.use('map', 'tag'));
    return [{ key: 'account', qualification: caveat, items: Array.from({ length: 26 }, (_, index) => ({ key: String(index), type: 'prose', acceptanceContract: 'architectural-survey', qualification: caveat, body: { text: `Architectural facet ${index}` } })),
      declarations: Array.from({ length: 26 }, (_, index) => ({ key: String(index), operation: 'add' as const, acceptanceContract: 'architectural-survey',
        qualification: caveat, target: { kind: 'result' as const, result: inquiry.result.id }, members: [localItem('account', String(index))] })) }];
  });
  const consumer = ledger.begin({ producer: agentic(), invocation: inquiry.invocation.id });
  for (let index = 0; index < 25; index++) consumer.association(account.use('account', String(index)));
  const hidden = submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', displaces: [map.use('map', 'edge')], grounds: { text: 'Restricted organizing change' } }] }], { invocation: survey.invocation.id });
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
  submit(ledger, agentic(), [{ key: 'withdraw', qualification: caveat, declarations: [{ key: 'remove', operation: 'withdraw', displaces: [map.use('map', 'tag')], grounds: { text: 'Another restricted organizing change' } }] }], { invocation: survey.invocation.id });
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
    assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'bad', qualification: caveat, bookObjects: [object], items: [{ key: 'text', type: 'prose', body: { text: 'No organizer authority' } }] }] } }]), /Only a book organizing/);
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
  for (const sameProduction of [true, false]) {
    const ledger = create(assessment), { one, result, objects, survey } = smallMap(ledger);
    const author = ledger.begin({ producer: agentic('organizer'), invocation: survey.invocation.id });
    const object = objects.tag!, definition = { investigram: { local: 'definitions' }, declaration: 'meaning' };
    const assessmentItem = (object: unknown, description: unknown) => ({ key: 'assessment', type: assessment.type, body: { object, description } });
    const owner = { key: 'assessment', qualification: caveat, items: [assessmentItem(object, definition)],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: survey.result.id }, members: [localItem('assessment', 'assessment')] }] };
    for (const item of [assessmentItem(one.id, result.use('map', 'tag')), assessmentItem(one.id, result.use('map', 'assignment'))]) {
      assert.throws(() => ledger.accept([{ production: author, contribution: { investigrams: [{ ...owner, items: [item] }] } }]), /required target and role/);
    }
    const named = { key: 'definitions', qualification: caveat, items: [{ key: 'name', type: 'book-description', body: { name: 'Control', description: 'Concurrent activity' } }],
      declarations: [{ key: 'meaning', operation: 'add', target: { kind: 'book-object', object, role: 'description' }, members: [localItem('definitions', 'name')] }] };
    const receipt = ledger.accept([{ production: author, contribution: { investigrams: [owner, named] } }], { intermediate: sameProduction });
    const ids = receipt.productions[0]!.investigrams;
    const answer = { investigram: ids.assessment!, declaration: 'answer' }, premise = { investigram: ids.definitions!, declaration: 'meaning' };
    const reader = ledger.begin({ producer: agentic('reader'), invocation: survey.invocation.id });
    reader.association(answer);
    const displacer = sameProduction ? author : ledger.begin({ producer: agentic('reviser'), invocation: survey.invocation.id });
    const revised = ledger.accept([{ production: displacer, contribution: { investigrams: [{ key: 'change', qualification: caveat, declarations: [
      { key: 'withdraw', operation: 'withdraw', displaces: [premise], grounds: { text: 'The description was too narrow.' } }] }] } }]);
    const change = { investigram: revised.productions[0]!.investigrams.change!, declaration: 'withdraw' };
    const cause = ledger.status.association(answer).membership;
    assert.deepEqual(cause.map(c => [c.change, c.routes]), [[change, [{ kind: 'declared-dependency',
      item: { investigram: ids.assessment!, item: 'assessment' }, association: premise, meaning }]]]);
    assert.deepEqual(reader.pending().map(c => c.change), [change]);
    assert.deepEqual(reader.deliveries.map(d => d.kind), ['association']);
    const item = { investigram: ids.assessment!, item: 'assessment' };
    const architectureReader = ledger.begin({ producer: agentic('architecture') });
    assert.throws(() => architectureReader.item(item), InvalidAcquisition);
    assert.deepEqual(architectureReader.deliveries, []);
    const delivered = reader.item(item).dependencyDisplacements;
    assert.deepEqual(delivered.map(c => [c.change, c.declaration.operation, c.declaration.grounds!.text, c.owner.qualification]),
      [[change, 'withdraw', 'The description was too narrow.', ledger.investigram(change.investigram).qualification]]);
    assert.deepEqual(reader.deliveries.map(d => d.kind), ['association', 'item', 'declaration']);
    assert.deepEqual(reader.pending().map(value => value.routes), [[{ kind: 'through-entry', association: answer }]]);
    assert.deepEqual(ledger.status.association(answer).producing, []);
    assert.deepEqual(ledger.production(author.id).deliveries, []);
    assert.equal(ledger.standing(answer).state, 'standing');
  }
});

test('assignments and relationship perspectives retain the exact definition while tracking its alternatives', () => {
  const ledger = create(), { one, survey, result, objects } = smallMap(ledger);
  const tag = objects.tag!, target = { kind: 'book-object' as const, object: tag, role: 'description' as const };
  const selected = result.use('map', 'tag');
  const definition = (name: string) => ({ key: 'definition', type: 'book-description', body: { name, description: 'Shared control across calls' } });
  const alternative = submit(ledger, agentic(), [{ key: 'alternative', qualification: caveat, items: [definition('Shared state')],
    declarations: [{ key: 'meaning', operation: 'add', target, members: [localItem('alternative', 'definition')] }] }], { invocation: survey.invocation.id });
  const competing = alternative.use('alternative', 'meaning');
  for (const key of ['assignment', 'edge']) {
    const membership = ledger.status.association(result.use('map', key)).membership;
    assert.deepEqual(membership.map(c => c.change), [competing]);
    const route = membership[0]!.routes[0]!;
    assert.ok(route.kind === 'declared-dependency');
    assert.deepEqual([route.item, route.association, route.via], [result.item('map', key), selected, competing]);
  }
  assert.deepEqual(ledger.status.association(selected).membership, []);
  const designation = submit(ledger, agentic(), [{ key: 'assessment', qualification: caveat,
    declarations: [{ key: 'selected', operation: 'add', target: { kind: 'result', result: survey.result.id }, members:
      ['assignment', 'edge'].map(declaration => ({ kind: 'association', association: result.use('map', declaration) })) }] }], { invocation: survey.invocation.id }).use('assessment', 'selected');
  const reader = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  for (const item of ['assignment', 'edge']) assert.deepEqual(ledger.item(result.item('map', item)).associationDependencies.map(d => d.association), [selected]);
  assert.deepEqual(ledger.status.association(designation).membership, []);
  const rename = submit(ledger, agentic(), [{ key: 'rename', qualification: caveat, items: [definition('Coordination across calls')],
    declarations: [{ key: 'meaning', operation: 'supersede', target, members: [localItem('rename', 'definition')], displaces: [selected], grounds: { text: 'Clarify the name; preserve its meaning.' } }] }], { invocation: survey.invocation.id });
  const renamed = rename.use('rename', 'meaning');
  assert.deepEqual(ledger.status.association(designation).membership.map(cause => cause.change), [renamed]);
  const restricted = ledger.begin({ producer: agentic(), invocation: survey.invocation.id });
  const item = (tag: unknown, definitions: unknown[]) => ({ key: 'invalid', type: 'book-tag-assignment', body: { tag, definitions } });
  for (const invalid of [item(tag, []), item(tag, [result.use('map', 'edge')]), item(one.id, [selected])]) {
    assert.throws(() => ledger.accept([{ production: restricted, contribution: { investigrams: [{ key: 'invalid', qualification: caveat, items: [invalid] }] } }]), InvalidContribution);
  }
  restricted.close();
  const removal = submit(ledger, agentic(), [{ key: 'remove', qualification: caveat, declarations: [{ key: 'all', operation: 'withdraw',
    displaces: [renamed, competing], grounds: { text: 'Retire both standing definitions.' } }] }], { invocation: survey.invocation.id }).use('remove', 'all');
  assert.deepEqual(ledger.status.association(designation).membership.map(cause => cause.change), [renamed, removal]);
  for (const key of ['assignment', 'edge']) {
    const membership = ledger.status.association(result.use('map', key)).membership;
    assert.deepEqual(membership.map(c => c.change), [competing, renamed, removal]);
    assert.deepEqual(ledger.item(result.item('map', key)).associationDependencies.map(d => d.association), [selected]);
  }
  assert.equal(ledger.associations(target, 'current').length, 0);
  assert.equal(ledger.standing(result.use('map', 'assignment')).state, 'standing');
  assert.deepEqual(reader.member(result.use('map', 'assignment'), result.item('map', 'assignment')).item.dependencyDisplacements.map(c => c.change), [renamed]);
});

test('name lookup checks each owner independently for historical architectural outputs from Book producers', t => {
  const ledger = create(), { module, survey, architecture } = mixed(ledger);
  for (const [bookSource, bookNaming] of [[true, false], [false, true], [true, true]] as const) {
    const name = 'Controller ' + bookSource + ' ' + bookNaming;
    const source = historicalOutput(t, ledger, architecture.invocation.id, bookSource ? survey.invocation.id : null, () => [{ key: 'source', qualification: { limitations: [bookSource ? 'Private source' : 'Visible source'] },
      items: [{ key: 'id', type: 'identification', qualification: { limitations: ['Visible item'] },
        ...(bookSource ? { acceptanceContract: 'architectural-survey' } : {}), body: { name, nameOrigin: 'assigned', designation: name } }] }]);
    const item = source.item('source', 'id');
    const classification = bookNaming ? { acceptanceContract: 'architectural-survey' } : {};
    const naming = historicalOutput(t, ledger, architecture.invocation.id, bookNaming ? survey.invocation.id : null, () => [{ key: 'naming', qualification: { limitations: [bookNaming ? 'Private naming' : 'Visible naming'] },
      attributes: [{ key: 'role', entity: module, type: 'concern', label: 'name', meaning: 'Working name', ...classification }],
      declarations: [{ key: 'identify', operation: 'add', ...classification, qualification: { limitations: ['Visible use'] },
        target: { kind: 'entity', entity: module, attribute: { local: 'role' } }, members: [{ kind: 'item', item }] }] }]);
    const association = naming.use('naming', 'identify');
    const owner = ledger.investigram(association.investigram).qualification, itemOwner = ledger.investigram(item.investigram).qualification;
    const specific = { qualification: ledger.declaration(association).qualification, itemQualification: ledger.item(item).qualification };
    const privateUse = submit(ledger, agentic(), [{ key: 'editorial', qualification: { limitations: ['Private editorial use'] },
      attributes: [{ key: 'title', entity: module, type: 'concern', label: 'name', meaning: 'Book title' }],
      declarations: [{ key: 'title', operation: 'add', target: { kind: 'entity', entity: module, attribute: { local: 'title' } },
        members: [{ kind: 'item', item }] }] }], { invocation: survey.invocation.id });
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
    const output = restricted ? { acceptanceContract: 'architectural-survey' } : {};
    historicalOutput(t, ledger, architecture.invocation.id, restricted ? survey.invocation.id : null, () => [{ key: 'alias',
      attributes: [{ key: 'role', entity: module, type: 'concern', label: 'name', meaning: 'Working name', ...output }],
      items: [{ key: 'id', type: 'identification', qualification: caveat, ...output, body: { name, nameOrigin: 'assigned', designation: name } }],
      declarations: [{ key: 'identify', operation: 'add', qualification: caveat, ...output,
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
  const publish = (definition: object, declaration: object) => ledger.accept([{ production: author,
    contribution: { investigrams: [{ key: 'book', qualification: caveat, attributes: [definition], declarations: [declaration] }] } }]);
  assert.throws(() => publish(setup, { ...entry, acceptanceContract: 'architectural-survey' }), /Output contract/);
  assert.throws(() => publish({ ...setup, acceptanceContract: 'architectural-survey' }, entry), /Output contract/);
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
  const add = (key: string, invocation: typeof survey.invocation.id, supplied = false) => submit(ledger, agentic(), [{
    key: 'other', qualification: caveat, declarations: [{ ...entry, target: { ...entry.target, attribute: key },
      ...(supplied ? { acceptanceContract: 'architectural-survey' } : {}) }],
  }], { invocation });
  assert.throws(() => add(book, architecture.invocation.id), /attribute Domain/);
  assert.throws(() => add(architectureKey, survey.invocation.id), /attribute Domain/);
  assert.throws(() => add(architectureKey, survey.invocation.id, true), /Output contract/);
  const second = add(architectureKey, architecture.invocation.id, true);
  assert.equal(ledger.entries(module, architectureKey)[1]!.owner.production, second.handle.id);
  assert.equal(ledger.entries(module, book).length, 1);
  assert.deepEqual(ledger.attributes(module, 'architecture'), visible);
});

test('one visible change through both public and private judgments discloses the restricted route count', t => {
  const ledger = create(), { architecture, survey, result, book: guide } = mixed(ledger);
  const premise = result.use('independent', 'entity-account');
  const page = ledger.registerPage(request('overview', [project], { perspective: 'responsibility' }));
  const hidden = submit(ledger, agentic(), handle => {
    handle.association(premise);
    return [{ key: 'private', qualification: caveat, declarations: [{ key: 'label', operation: 'add',
      target: { kind: 'book-object', object: page.id, role: 'label' }, members: [{ kind: 'item', item: guide.item('guide', 'book') }] }] }];
  }, { invocation: survey.invocation.id }).use('private', 'label');
  const output = historicalOutput(t, ledger, architecture.invocation.id, survey.invocation.id, handle => {
    handle.association(premise);
    handle.association(hidden);
    return [{ key: 'account', qualification: caveat, declarations: [{ key: 'answer', operation: 'add',
      target: { kind: 'result', result: architecture.result.id }, acceptanceContract: 'architectural-survey', qualification: caveat,
      members: [{ kind: 'item', item: result.item('independent', 'architecture') }] }] }];
  }).use('account', 'answer');
  const change = submit(ledger, agentic(), [{ key: 'revision', qualification: caveat, declarations: [
    { key: 'withdraw', operation: 'withdraw', displaces: [premise], grounds: { text: 'Withdraw the public premise.' } }] }],
  { invocation: architecture.invocation.id }).use('revision', 'withdraw');
  const book = ledger.begin({ producer: agentic(), invocation: survey.invocation.id }).association(output);
  const full = ledger.status.association(output).producing;
  assert.deepEqual(book.status.producing, full);
  assert.deepEqual(full.map(cause => cause.routes), [[{ kind: 'exact', association: premise }, { kind: 'through-entry', association: hidden }]]);
  const delivered = ledger.begin({ producer: agentic(), invocation: architecture.invocation.id }).association(output);
  assert.deepEqual(delivered.status.producing, [{ ...full[0], change, routes: [{ kind: 'exact', association: premise }], withheldRoutes: 1 }]);
  assert.deepEqual(delivered.owner.causes, delivered.status.producing);
  assert.ok(!JSON.stringify(delivered).includes(hidden.investigram));
});

test('a dialog notice counts a private route to a visible withdrawal without identifying it', async t => {
  const { conductDialog } = await import('../src/lib/contributions/dialog.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const { ScriptedContributionAgent } = await import('./contribution-agent.js');
  const ledger = create(), { architecture, survey, result } = mixed(ledger);
  const premise = result.use('independent', 'entity-account');
  const grounds = historicalOutput(t, ledger, architecture.invocation.id, survey.invocation.id, handle => {
    handle.association(premise);
    return [{ key: 'organizer', qualification: caveat, declarations: [
      { key: 'remove', operation: 'withdraw', acceptanceContract: 'architectural-survey', qualification: caveat,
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
    () => ({ kind: 'tools', requests: [] }),
    input => {
      assert.deepEqual(input.notices, []);
      return { kind: 'submit', contribution: { investigrams: [], report: { inability: 'Controlled notice exercise only.' } } };
    },
  ]);
  const execution = await conductDialog({ ledger, agent, store: new MemoryProgramRecordStore(), invocation: architecture.invocation.id,
    operation: { id: 'architectural-survey', method: 'test/account@1', objective: 'Inspect retained context.' },
    evidence: { lookup: () => undefined, query: () => assert.fail() }, check: async () => {} });
  assert.equal(execution.outcome.kind, 'accepted');
  const notices = agent.inputs[0]![2]!.notices;
  assert.equal(notices.length, 1);
  const notice = notices[0]!;
  assert.ok(notice.operation === 'withdraw');
  assert.deepEqual(notice.routes, [{ kind: 'exact', association: premise }]);
  assert.deepEqual([notice.omittedRoutes, notice.withheldRoutes], [1, 1]);
  assert.ok(!JSON.stringify(notice).includes(grounds.investigram));
  const receipt = execution.production.deliveries.at(-1)!;
  assert.ok(receipt.kind === 'notice');
  assert.deepEqual([receipt.routes, receipt.omittedRoutes, receipt.withheldRoutes], [notice.routes, 1, 1]);
  assert.deepEqual(ledger.status.production(execution.production.id).map(cause => cause.routes), [[{ kind: 'inherited', from: grounds.investigram }]]);
});
