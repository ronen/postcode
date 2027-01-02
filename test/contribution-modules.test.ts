import { publishAssessments } from './assessment-helpers.js';
import { observe } from './contribution-helpers.js';
import { assess } from './assessment-helpers.js';
import { delegatedRevision, controlledHost, maintainedHost, organizing, policy, revision } from './method-revisions.js';
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { entityModule, moduleEntity, sessionLedger } from '../src/lib/contributions/modules.js';
import { InvalidContribution, UnauthorizedContribution } from '../src/lib/contributions/model.js';
import { evaluateModules, recordModuleEvaluation } from '../src/lib/evaluation.js';
import { methods, recordId } from '../src/lib/identity.js';
import type { ClaimContextRecord, ModuleClaim, ModuleRecord, RecordId } from '../src/lib/records.js';
import { moduleExports, resolveModuleExports } from '../src/lib/exports/content.js';
import { discover } from './helpers.js';
import { normalizeSession } from './comparison.js';

const fixture = (name: string) => path.resolve('fixtures', name, 'tsconfig.json');
const suffix = (id: string) => id.slice(id.lastIndexOf(':') + 1);
const caveat = { limitations: ['Controlled interpretation; not mechanically established.'] };
const agent = { mechanism: 'agentic' as const, method: 'test/investigation@1', agent: { model: 'scripted' } };

test('module discovery contributes one common Entity per module, resolving to and from its module record', async () => {
  const { store, evaluation, claims } = await discover(fixture('module-population'));
  const ledger = sessionLedger(store, evaluation.session);
  assert.equal(sessionLedger(store, evaluation.session), ledger);
  assert.equal(evaluation.modules.length > 2, true);
  assert.equal(ledger.entities().length, evaluation.modules.length);
  for (const id of evaluation.modules) {
    const module = store.get(id) as ModuleRecord, claim = store.get(module.claim) as ModuleClaim, context = store.get(claim.context) as ClaimContextRecord;
    const entity = moduleEntity(store, id)!;
    // One identity, never the native key, with the correspondence available in both directions.
    assert.notEqual(entity, id);
    assert.deepEqual([ledger.entity(entity).entityKind, entityModule(store, evaluation.session, entity)], ['module', id]);
    const [identification, ...others] = ledger.identifications(entity);
    assert.deepEqual(others, []);
    const item = ledger.item(identification!.declaration.members[0]!.kind === 'item' ? identification!.declaration.members[0]!.item : assert.fail());
    // The finding carries the discovery method's own name, handle and qualification, and references its retained claim.
    assert.deepEqual(item.body, { claim: claim.id, name: claim.information.name, handle: claim.information.handle, handleProvenance: claim.information.handleProvenance });
    assert.deepEqual([item.qualification?.status, item.qualification?.method, item.qualification?.guarantee, item.qualification?.limitations, item.qualification?.contexts, item.evidence],
      ['mechanically-derived', module.method, context.guarantee, context.limitations, [context.id], [claim.id]]);
    // The finding and its organizing use have separate producers; method-specific access follows the finding.
    const finder = ledger.production(ledger.investigram(item === undefined ? assert.fail() : identification!.declaration.members[0]!.kind === 'item' ? identification!.declaration.members[0]!.item.investigram : assert.fail()).production);
    const organizer = ledger.production(identification!.owner.production);
    assert.deepEqual([finder.producer.method, organizer.producer.method, identification!.declaration.qualification ?? identification!.owner.qualification?.status],
      [module.method, methods.moduleIdentificationPolicy, 'organizing-policy']);
    assert.deepEqual(ledger.identifications(entity, { method: module.method }).map(entry => entry.address), [identification!.address]);
    assert.deepEqual(ledger.identifications(entity, { method: methods.moduleIdentificationPolicy }), []);
  }
  // Names and handles locate their Entities; anonymity is preserved, not invented.
  const named = claims.find(claim => claim.information.name !== null)!;
  assert.deepEqual(ledger.lookupName(named.information.name!).matches.map(match => entityModule(store, evaluation.session, match.entity)), [named.subject]);
  assert.equal(ledger.lookupName(named.information.name!).matches[0]!.name.origin, 'system-under-study');
  // Discovery consumed no retained contributions: host identity mapping is not a delivery.
  assert.deepEqual(ledger.productions().flatMap(production => production.deliveries), []);
});

test('only the predefined name use identifies a module for its discovery method', async () => {
  const { store, evaluation } = await discover(fixture('exports'), [], controlledHost);
  const ledger = sessionLedger(store, evaluation.session), id = evaluation.modules[0]!, entity = moduleEntity(store, id)!;
  const method = (store.get(id) as ModuleRecord).method;
  const [name] = ledger.entries(entity, 'name'), members = name!.declaration.members;
  const production = ledger.begin({ producer: agent, invocation: observe(ledger) });
  production.association(name!.address, { content: true });
  publishAssessments(ledger, [{ production, contribution: { investigrams: [{
    key: 'interpretation', qualification: caveat,
    attributes: [{ key: 'description', type: 'concern', label: 'name', meaning: 'Name used by downstream readers', entity, itemType: 'module-identification' },
      { key: 'working', type: 'concern', label: 'name', meaning: 'Working name', entity }],
    declarations: [
      { key: 'also', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'description' } }, members },
      { key: 'working', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'working' } }, members },
    ],
  }] } }]);
  assert.ok(ledger.identifications(entity).some(entry => entry.address.declaration === 'working'));
  assert.deepEqual(ledger.identifications(entity, { method }), [name]);
  assert.deepEqual(ledger.identifications(entity, { method, standing: 'current' }), [name]);
});

test('equivalent recomputation reuses the established findings and never renews a withdrawn identification', async () => {
  const { store, evaluation, analysis } = await discover(fixture('exports'), [], controlledHost);
  const ledger = sessionLedger(store, evaluation.session);
  const module = evaluation.modules[0]!, entity = moduleEntity(store, module)!, use = ledger.identifications(entity)[0]!.address;
  const discoveryMethod = (store.get(module) as ModuleRecord).method;
  const identifying = () => ledger.entities().filter(item => item.entityKind === 'module').flatMap(item => ledger.identifications(item.id, { standing: 'all' })).length;
  observe(ledger);
  const before = [ledger.position, ledger.entities().length, identifying()];
  // The agent can add a separate interpretation. Only the delegated policy may withdraw the finding.
  const handle = ledger.begin({ producer: agent, invocation: observe(ledger) });
  handle.entityContext(entity);
  const withdrawal = { key: 'withdraw', operation: 'withdraw', displaces: [use], grounds: { text: 'The file name does not describe the responsibility.' } };
  assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'attempt', qualification: caveat,
    declarations: [withdrawal] }] } }]), /maintaining inquiry/);
  assert.equal(ledger.position, before[0]);
  publishAssessments(ledger, [{ production: handle, contribution: { investigrams: [{ key: 'i', qualification: caveat,
    items: [{ key: 'id', type: 'identification', body: { name: 'Barrel', nameOrigin: 'assigned', designation: 'Re-exporting entry module' } }],
    attributes: [{ key: 'name', entity, type: 'concern', label: 'name', meaning: 'Identifying description', itemType: 'identification' }],
    declarations: [{ key: 'identify', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'name' } }, members: [{ kind: 'item', item: { investigram: { local: 'i' }, item: 'id' } }] }] }] } },
    { production: revision(ledger, [use]), contribution: { investigrams: [{ key: 'policy', qualification: organizing, declarations: [withdrawal] }] } }]);
  const after = [ledger.position, ledger.entities().length, identifying()];
  // New evaluations with further requirements re-examine the same modules through the provider.
  const exports = evaluateModules(store, analysis, ['exports', 'documentation']);
  evaluateModules(store, analysis, ['composition']);
  assert.notEqual(exports.id, evaluation.id);
  // Expansion contributes new findings and symbol identities once; module identification is unchanged.
  const exported = ledger.position;
  assert.ok(exported > after[0]!, 'New export, symbol, documentation and composition findings were retained');
  const entitiesAfterExpansions = ledger.entities().length;
  evaluateModules(store, analysis, ['exports', 'documentation']); evaluateModules(store, analysis, ['exports']);
  assert.deepEqual([ledger.position, ledger.entities().length, identifying()], [exported, entitiesAfterExpansions, after[2]]);
  assert.deepEqual(after, [before[0]! + 1, before[1], before[2]! + 1]);
  // The exact Entity and the method's own finding remain, with the withdrawal available as standing.
  assert.equal(moduleEntity(store, module), entity);
  assert.deepEqual(ledger.identifications(entity).map(entry => ledger.production(entry.owner.production).producer.method), ['test/investigation@1']);
  assert.deepEqual(ledger.identifications(entity, { method: discoveryMethod }).map(entry => [entry.address, ledger.standing(entry.address).state]), [[use, 'displaced']]);
  const claim = store.get((store.get(module) as ModuleRecord).claim) as ModuleClaim;
  assert.equal(ledger.lookupName(claim.information.handle).matches.length, 0);
  const history = ledger.lookupName(claim.information.handle, { history: true }).matches;
  assert.deepEqual(history.map(match => [match.entity, match.standing.state, match.name.origin]),
    claim.information.name === claim.information.handle ? [[entity, 'displaced', 'system-under-study']] : []);
  // The deterministic handle and module claim are untouched by the interpreted identification.
  assert.equal((store.get(claim.id) as ModuleClaim).information.handle, claim.information.handle);
});

test('common module identities and identifying findings are independent of the order in which evaluations arrive', async () => {
  const describe = async (expansionsFirst: boolean) => {
    const { store, evaluation, analysis } = await discover(fixture('exports'), [], controlledHost);
    if (expansionsFirst) evaluateModules(store, analysis, ['exports']);
    const ledger = sessionLedger(store, evaluation.session);
    return evaluation.modules.map(id => {
      const entity = moduleEntity(store, id)!, item = ledger.identifications(entity)[0]!.declaration.members[0]!;
      const body = ledger.item(item.kind === 'item' ? item.item : assert.fail()).body as { name: string | null; handle: string };
      return [suffix(id), suffix(entity), body.name, body.handle];
    });
  };
  const [first, second] = [await describe(false), await describe(true)];
  assert.deepEqual(first, second);
  assert.equal(new Set(first.map(item => item[1])).size, first.length);
});

test('a mechanical qualification can name only a Claim context of its own producing method', async () => {
  const { store, evaluation } = await discover(fixture('exports'), [], controlledHost);
  const ledger = sessionLedger(store, evaluation.session);
  const module = store.get(evaluation.modules[0]!) as ModuleRecord, claim = store.get(module.claim) as ModuleClaim;
  const submit = (method: string, context: RecordId) => {
    const handle = ledger.begin({ producer: { mechanism: 'mechanical', method, agent: null } });
    return () => ledger.accept([{ production: handle, contribution: { investigrams: [{ key: 'k', items: [{ key: 'p', type: 'prose', body: { text: 'x' },
      qualification: { status: 'mechanically-derived', contexts: [context] } }] }] } }]);
  };
  const rejected = (error: unknown) => error instanceof InvalidContribution && /Claim context of the producing method/.test(error.message);
  // Another method cannot adopt the discovery context, and a record of another kind is not a context at all.
  assert.throws(submit('test/other-method@1', claim.context), rejected);
  assert.throws(submit(module.method, claim.id), rejected);
  assert.doesNotThrow(submit(module.method, claim.context));
});

async function exportsSession(order: 'direct' | 'contributions-first' | 'contributions-after' = 'direct') {
  const { store, evaluation, analysis, claims } = await discover(fixture('exports'), [], controlledHost);
  const barrel = claims.find(claim => claim.information.handle === 'barrel')!.subject, other = claims.find(claim => claim.information.handle === 'origin')!.subject;
  const ledger = sessionLedger(store, evaluation.session), entity = moduleEntity(store, barrel)!;
  // Independent contributions: an interpreted identification and topical account of the same module, and an account of another.
  const independent = () => {
    for (const [key, target] of [['other', moduleEntity(store, other)!], ['same', entity]] as const) {
      const handle = ledger.begin({ producer: agent, invocation: observe(ledger) });
      handle.entityContext(target);
      publishAssessments(ledger, [{ production: handle, contribution: { investigrams: [{ key, qualification: caveat,
        items: [{ key: 'id', type: 'identification', body: { name: `Interpreted ${key}`, nameOrigin: 'assigned', designation: 'An interpreted identification' } },
          { key: 'p', type: 'prose', body: { text: 'An interpreted account.' } }],
        attributes: [{ key: 'name', entity: target, type: 'concern', label: 'name', meaning: 'Identifying description', itemType: 'identification' },
          { key: 'exports', entity: target, type: 'concern', label: 'exports', meaning: 'Exports' }],
        declarations: [{ key: 'identify', operation: 'add', target: { kind: 'entity', entity: target, attribute: { local: 'name' } }, members: [{ kind: 'item', item: { investigram: { local: key }, item: 'id' } }] },
          { key: 'topic', operation: 'add', target: { kind: 'entity', entity: target, attribute: { local: 'exports' } }, members: [{ kind: 'item', item: { investigram: { local: key }, item: 'p' } }] }] }] } }]);
    }
  };
  if (order === 'contributions-first') independent();
  const evaluate = () => evaluateModules(store, analysis, ['exports', 'documentation']);
  if (order === 'contributions-after') { evaluate(); independent(); }
  const answer = () => moduleExports(store, evaluate(), [barrel], 'exports');
  return { store, analysis, session: evaluation.session, ledger, barrel, entity, answer };
}

test('an exports answer is assembled from the methods\' retained findings without creating producer exposure', async () => {
  const { store, ledger, barrel, entity, answer } = await exportsSession();
  const productions = ledger.productions().length;
  const projection = answer(), content = resolveModuleExports(store, projection);
  const { naming, surface } = projection.contributions;
  // The module naming is the discovery method's identifying finding; the export listing is the export method's finding.
  assert.deepEqual([projection.contributions.entity, naming.length, naming[0]!.standing, naming[0]!.displacements, surface?.uses.map(use => use.standing)], [entity, 1, 'standing', [], ['standing']]);
  const named = ledger.item(naming[0]!.item).body as { name: string | null; handle: string; claim: RecordId };
  assert.deepEqual([named.handle, named.claim], [content.module.record.information.handle, content.module.record.id]);
  const listed = ledger.item(surface!.item);
  assert.deepEqual((listed.body as { exports: RecordId[] }).exports, projection.exports);
  assert.deepEqual([listed.qualification?.status, listed.evidence, content.exports.length > 0], ['mechanically-derived', projection.exports, true]);
  // Mechanical semantic content survives the wrapper: the export claims and their qualification are the provider's own records.
  for (const exported of content.exports) assert.equal(exported.claim.record.subject, barrel);
  // The export producer analysed source independently and the assembly only read retained information: nothing was delivered to anyone.
  assert.ok(ledger.productions().length > productions, 'Provider expansion creates its source findings');
  assert.deepEqual(ledger.productions().flatMap(production => production.deliveries), []);
  const afterProduction = ledger.productions().length;
  const again = answer();
  assert.equal(again.id, projection.id);
  assert.equal(ledger.productions().length, afterProduction);
});

test('a withdrawn use of a method\'s finding is captured by a fresh answer, shown with it, and never renewed or applied to the earlier answer', async () => {
  const { store, analysis, ledger, entity, answer } = await exportsSession();
  // Establish the complete expansion population before testing equivalent recomputation.
  evaluateModules(store, analysis, ['exports', 'documentation', 'composition']);
  const before = answer(), use = before.contributions.naming[0]!.association, exportsUse = before.contributions.surface!.uses[0]!.association;
  // Authorization is independent of delivery and checked for every target.
  const handle = revision(ledger, [use]);
  const naming = handle.inventory({ kind: 'entity', entity, attribute: 'name' }, 'current-only');
  assert.deepEqual(naming.listed, [use]);
  handle.association(use, { content: true });
  assert.equal(handle.member(exportsUse, before.contributions.surface!.item).item.qualification?.status, 'mechanically-derived');
  publishAssessments(ledger, [{ production: handle, contribution: { investigrams: [{ key: 'w', qualification: organizing, declarations: [
    { key: 'name', operation: 'withdraw', displaces: [use], grounds: { text: 'The file name does not describe the responsibility.' } },
  ] }] } }, { production: revision(ledger, [exportsUse]), contribution: { investigrams: [{ key: 'w2', qualification: organizing, declarations: [
    { key: 'exports', operation: 'withdraw', displaces: [exportsUse], grounds: { text: 'The listing omits the dynamic registrations.' } }] }] } }]);
  assert.deepEqual(ledger.production(handle.id).deliveries.filter(d => !d.purposes.includes('historical-review')).map(delivery => delivery.kind), ['scope', 'association', 'item', 'association', 'item']);
  const position = ledger.position, associations = ledger.associations({ kind: 'entity', entity, role: 'any' }, 'all').length;
  // Equivalent provider recomputation after the displacement adds no association.
  evaluateModules(store, analysis, ['exports']); evaluateModules(store, analysis, ['exports', 'documentation', 'composition']);
  assert.deepEqual([ledger.position, ledger.associations({ kind: 'entity', entity, role: 'any' }, 'all').length], [position, associations]);
  // The fresh answer returns the same findings with the withdrawal as captured status; the earlier answer is unchanged.
  const after = answer();
  assert.notEqual(after.id, before.id);
  assert.deepEqual([after.exports, after.contributions.naming[0]!.item, after.contributions.surface!.item], [before.exports, before.contributions.naming[0]!.item, before.contributions.surface!.item]);
  assert.deepEqual(after.contributions.naming[0]!.displacements.map(change => [change.operation, change.grounds]), [['withdraw', 'The file name does not describe the responsibility.']]);
  assert.equal(after.contributions.surface!.uses[0]!.standing, 'displaced');
  assert.deepEqual((store.get(before.id) as typeof before).contributions, before.contributions);
  assert.equal(before.contributions.naming[0]!.standing, 'standing');
  const nativeUse = after.native.findings.find(finding => finding.record && finding.uses.length
    && store.get(finding.record).kind === 'claim' && (store.get(finding.record) as { information: { type: string } }).information.type === 'export')!.uses[0]!;
  publishAssessments(ledger, [{ production: revision(ledger, [nativeUse]), contribution: { investigrams: [{ key: 'native', qualification: organizing,
    declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [nativeUse], grounds: { text: 'Independent individual-export use withdrawn.' } }] }] } }]);
  assert.match(JSON.stringify(answer().native.support.changes), /Independent individual-export use withdrawn/);
  assert.equal(before.native.support.changes.length, 0);
});

test('exports preserve exact findings while capturing the actual assessment history in each order', async () => {
  // The same mechanical findings, with independent contributions accepted before them, after them, or not at all.
  const sessions = [await exportsSession('direct'), await exportsSession('contributions-first'), await exportsSession('contributions-after')];
  const [direct, ...reordered] = sessions.map(item => {
    const projection = item.answer(), content = resolveModuleExports(item.store, projection);
    return { item, projection: normalizeSession(projection), content: normalizeSession(content, item.session) };
  });
  // The ledgers really differ in arrival order and in what else stands for the module.
  assert.notEqual(direct!.item.ledger.position, reordered[0]!.item.ledger.position);
  assert.equal(reordered[0]!.item.ledger.identifications(reordered[0]!.item.entity).length, 2);
  // Publications before the expansion change registration identities and positions.
  // The same provider items, uses, resolved claims and order must still be selected.
  for (const other of reordered) {
    const findings = (value: typeof other) => {
      const { exports, documentation, contexts, contributions, native } = value.projection;
      return { exports, documentation, contexts, naming: contributions.naming, surface: contributions.surface, findings: native.findings };
    };
    assert.deepEqual(findings(other), findings(direct!));
  }
  assert.notEqual(reordered[0]!.projection.id, direct!.projection.id);
  assert.deepEqual(reordered[1]!.projection, direct!.projection);
  assert.deepEqual(reordered[1]!.content, direct!.content);
  // Unrelated accumulated work and another standing identification did not broaden or reorder the method's answer.
  assert.equal(direct!.projection.contributions.naming.length, 1);
  assert.equal(direct!.projection.contributions.surface!.uses.length, 1);
});

test('export displacement snapshots retain separately qualified evidence and support through later changes', async () => {
  const run = async () => {
    const { store, ledger, analysis, barrel, entity, answer } = await exportsSession();
    const before = answer(), original = structuredClone(before);
    const naming = before.contributions.naming[0]!.association, surface = before.contributions.surface!.uses[0]!.association;
    // A controlled partial evaluation uses one real claim. The normal adapter must
    // have established both findings before the organizing policy gets its grant.
    const discovery = analysis.discover(store, ['exports']);
    const expansion = discovery.expansions!.find(value => value.requirement === 'exports' && value.modules.includes(barrel))!;
    assert.ok(before.exports.length > 1 && expansion.claims.includes(before.exports[0]!));
    const limited = { ...discovery, expansions: [{ ...expansion, modules: [barrel], claims: [before.exports[0]!],
      materialization: 'partial' as const, reason: 'Controlled single-claim surface.' }] };
    const basis = recordModuleEvaluation(store, limited);
    const partial = () => moduleExports(store, basis, [barrel], 'exports');
    const replacement = partial().contributions.surface!;
    assert.deepEqual(replacement.uses, [], 'The later partial finding does not displace the full one');
    assert.notDeepEqual(replacement.item, before.contributions.surface!.item);
    assert.deepEqual(partial().exports, before.exports.slice(0, 1));
    assert.equal(resolveModuleExports(store, partial()).complete, false);
    assert.equal(answer().id, before.id);
    const producer = revision(ledger, [surface], recordId(ledger.session, 'production', 'qualified-export-displacement'));
    const namer = revision(ledger, [naming], recordId(ledger.session, 'production', 'qualified-name-displacement'));
    // Even a byte-for-byte copy in this production is outside the grant.
    assert.throws(() => ledger.accept([{ production: producer, contribution: { investigrams: [{
      key: 'copy', qualification: organizing,
      items: [{ key: 'new', type: 'module-exports', body: ledger.item(replacement.item).body }],
      declarations: [{ key: 'replace', operation: 'supersede', target: { kind: 'entity', entity, attribute: 'exports' },
        displaces: [surface], members: [{ kind: 'item', item: { investigram: { local: 'copy' }, item: 'new' } }],
        grounds: { text: 'Attempt to publish a newly supplied replacement.' } }],
    }] } }]), UnauthorizedContribution);
    assert.equal(ledger.standing(surface).state, 'standing');
    const reason = ledger.begin({ producer: agent, invocation: observe(ledger),
      id: recordId(ledger.session, 'production', 'qualified-export-premise') });
    reason.supplied([before.exports[0]!]);
    const supportOwner = publishAssessments(ledger, [{ production: reason, contribution: { investigrams: [{
      key: 'scenario', qualification: caveat,
      attributes: [{ key: 'comparison', type: 'concern', entity, label: 'Comparison', meaning: 'Hypothetical premise' }],
      items: [{ key: 'grounds', type: 'prose', body: { text: 'SUPPORT_BODY: the comparison uses one hypothetical scenario.' },
        qualification: { limitations: ['SUPPORT_LIMIT: not a mechanically established fact.'] }, evidence: [before.exports[0]!] }],
      declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'comparison' } },
        members: [{ kind: 'item', item: { investigram: { local: 'scenario' }, item: 'grounds' } }] }],
    }] } }]).productions[0]!.investigrams.scenario!;
    for (const handle of [namer, producer]) handle.association({ investigram: supportOwner, declaration: 'use' }, { content: true });
    namer.supplied([before.exports[0]!]);
    const grounds = [{ investigram: supportOwner, item: 'grounds' }];
    const accepted = publishAssessments(ledger, [{ production: producer, contribution: { investigrams: [{ key: 'change',
      qualification: { ...organizing, scope: 'hypothetical comparison only', limitations: ['OWNER_LIMIT: this organizing judgment is hypothetical.'] },
      declarations: [{ key: 'replace-exports', operation: 'supersede', target: { kind: 'entity', entity, attribute: 'exports' }, displaces: [surface],
        members: [{ kind: 'item', item: before.contributions.surface!.item }],
        qualification: { ...organizing, limitations: ['EXPORT_LIMIT: replacement use is conditional.'] },
        grounds: { text: 'Compare another export account.', support: grounds } }] }] } },
      { production: namer, contribution: { investigrams: [{ key: 'naming', qualification: organizing,
        declarations: [{ key: 'withdraw-name', operation: 'withdraw', displaces: [naming],
          qualification: { ...organizing, scope: 'naming only', limitations: ['DECLARATION_LIMIT: applies only to the hypothetical naming use.'] },
          grounds: { text: 'Compare the name in the hypothetical scenario.', evidence: [before.exports[0]!], support: grounds } }] }] } }]);
    const owner = accepted.productions[0]!.investigrams.change!;
    const selected = answer(), fixed = structuredClone(selected), support = selected.contributions.support;
    assert.deepEqual(support.owners.find(item => item.investigram === owner)?.producer, producer.producer);
    assert.equal(support.owners.find(item => item.investigram === owner)?.qualification?.scope, 'hypothetical comparison only');
    assert.equal(support.changes.find(item => item.address.declaration === 'withdraw-name')?.declaration.qualification?.scope, 'naming only');
    assert.ok(support.evidence.some(record => record.id === before.exports[0]));
    assert.ok(support.evidence.some(record => record.kind === 'claim-context'));
    assert.ok(support.items.some(item => item.address.item === 'grounds' && item.item.qualification?.limitations.includes('SUPPORT_LIMIT: not a mechanically established fact.')));
    const change = support.changes.find(item => item.address.declaration === 'replace-exports')!;
    assert.ok(change.declaration.operation === 'supersede');
    assert.deepEqual(change.declaration.members, [{ kind: 'item', item: before.contributions.surface!.item }]);
    assert.deepEqual(change.declaration.qualification?.limitations, ['EXPORT_LIMIT: replacement use is conditional.']);
    assert.deepEqual(selected.contributions.surface!.uses.map(use => use.association), [surface, change.address]);
    assert.ok(ledger.item(replacement.item).qualification?.limitations.some(text => text.includes(limited.expansions[0]!.reason)));
    for (const capture of [support, selected.native.support]) {
      assert.ok(!capture.items.some(item => item.address.investigram === replacement.item.investigram));
      assert.ok(!capture.owners.some(value => value.investigram === replacement.item.investigram));
    }
    assert.ok(selected.native.support.items.some(item => item.address.investigram === before.contributions.surface!.item.investigram));
    const displacement = support.changes.find(item => item.address.declaration === 'withdraw-name')!.declaration.grounds!;
    assert.deepEqual(displacement.evidence, [before.exports[0]]);
    assert.deepEqual(displacement.support, grounds);
    const later = revision(ledger, [{ investigram: owner, declaration: 'replace-exports' }]);
    publishAssessments(ledger, [{ production: later, contribution: { investigrams: [{ key: 'later', qualification: organizing, declarations: [{ key: 'w', operation: 'withdraw',
      displaces: [{ investigram: owner, declaration: 'replace-exports' }], grounds: { text: 'Later withdrawal of the replacement use.' } }] }] } }]);
    assert.deepEqual(resolveModuleExports(store, selected).projection, fixed);
    assert.deepEqual(resolveModuleExports(store, before).projection, original);
    const position = ledger.position;
    recordModuleEvaluation(store, limited);
    evaluateModules(store, analysis, ['exports']);
    assert.equal(ledger.position, position);
    assert.equal(ledger.standing(surface).state, 'displaced');
    assert.deepEqual(ledger.entries(entity, 'exports'), []);
    assert.equal(before.contributions.support.changes.length, 0);
    const fresh = answer();
    assert.notEqual(fresh.id, selected.id);
    assert.equal(fresh.contributions.support.changes.find(item => item.address.declaration === 'replace-exports')?.standing?.state, 'displaced');
    return normalizeSession(fixed);
  };
  assert.deepEqual(await run(), await run(), 'qualified displacement captures and identities are repeatable across Sessions');
});

test('fresh exports disclose reconsideration of the displacing production without reversing its displacement or revising an exact answer', async () => {
  const { store, ledger, entity, answer } = await exportsSession();
  const initial = answer(), naming = initial.contributions.naming[0]!.association, surface = initial.contributions.surface!.uses[0]!.association;
  const premise = publishAssessments(ledger, [{ production: ledger.begin({ producer: agent, invocation: observe(ledger) }), contribution: { investigrams: [{ key: 'premise', qualification: caveat,
    items: [{ key: 'p', type: 'prose', body: { text: 'A limited organizing premise.' } }],
    attributes: [{ key: 'organizing-premise', entity, type: 'concern', label: 'organizing-premise', meaning: 'Organizing premise' }],
    declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'organizing-premise' } },
      members: [{ kind: 'item', item: { investigram: { local: 'premise' }, item: 'p' } }] }] }] } }]);
  const premiseUse = { investigram: premise.productions[0]!.investigrams.premise!, declaration: 'use' };
  const revisions = [naming, surface].map(entry => {
    const displacer = revision(ledger, [entry]);
    displacer.association(premiseUse);
    const withdrawn = publishAssessments(ledger, [{ production: displacer, contribution: { investigrams: [{ key: 'w', qualification: organizing,
      declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [entry], grounds: { text: 'Organizing judgment based on the received premise.' } }] }] } }]);
    return { owner: withdrawn.productions[0]!.investigrams.w!, displacer };
  });
  const earlier = answer(), fixed = structuredClone(earlier);
  for (const { owner } of revisions) assert.deepEqual(earlier.contributions.support.owners.find(item => item.investigram === owner)!.producing, []);
  const changed = publishAssessments(ledger, [{ production: ledger.begin({ producer: agent, invocation: observe(ledger) }), contribution: { investigrams: [{ key: 'change', qualification: caveat,
    declarations: [{ key: 'withdraw-premise', operation: 'withdraw', displaces: [premiseUse],
      qualification: { limitations: ['CAUSE_LIMIT: concerns only the organizing premise.'] }, grounds: { text: 'The organizing premise was withdrawn.' } }] }] } }]);
  const cause = { investigram: changed.productions[0]!.investigrams.change!, declaration: 'withdraw-premise' };
  const fresh = answer();
  assert.notEqual(fresh.id, earlier.id);
  for (const [index, use] of [fresh.contributions.naming[0]!, fresh.contributions.surface!.uses[0]!].entries()) {
    const { owner, displacer } = revisions[index]!;
    assert.equal(use.standing, 'displaced');
    const change = use.displacements[0]!;
    assert.deepEqual(change.change, { investigram: owner, declaration: 'withdraw' });
    const changedOwner = fresh.contributions.support.owners.find(item => item.investigram === owner)!;
    assert.equal(changedOwner.production, displacer.id);
    assert.deepEqual(changedOwner.producing.map(item => item.change), [cause]);
    assert.equal(fresh.contributions.support.changes.find(item => item.address.investigram === cause.investigram && item.address.declaration === cause.declaration)!.declaration.grounds?.text, 'The organizing premise was withdrawn.');
    assert.deepEqual(changedOwner.producing[0]!.routes, [{ kind: 'exact', association: premiseUse }]);
  }
  assert.deepEqual(ledger.status.investigram(initial.contributions.surface!.item.investigram).producing, []);
  assert.equal(ledger.standing(surface).state, 'displaced');
  assert.equal(fresh.contributions.support.changes.some(item => item.address.investigram === cause.investigram && item.address.declaration === cause.declaration), true);
  assert.deepEqual(resolveModuleExports(store, earlier).projection, fixed);
  assert.equal(answer().id, fresh.id);
});

test('reusing the exact provider item under a like-labelled interpretation cannot change the method answer', async () => {
  const { ledger, entity, answer } = await exportsSession();
  const before = answer(), surface = before.contributions.surface!;
  const producer = ledger.begin({ producer: agent, invocation: observe(ledger) });
  producer.association(surface.uses[0]!.association, { content: true });
  const acceptance = publishAssessments(ledger, [{ production: producer, contribution: { investigrams: [{
    key: 'challenge', qualification: caveat,
    attributes: [{ key: 'other', type: 'concern', entity, label: 'Exports', meaning: 'Runtime registrations outside the compiler surface' }],
    declarations: [{ key: 'reuse', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'other' } },
      members: [{ kind: 'item', item: surface.item }] }],
  }] } }]);
  const key = acceptance.productions[0]!.attributes!.other!;
  assert.notEqual(key, 'exports');
  assert.equal(ledger.entries(entity, key).length, 1);
  assert.deepEqual(answer(), before);
});

test('a runtime-registration account is discoverable alongside exports with independent revision and explicit comparisons', async () => {
  const { submit } = await import('./contribution-helpers.js');
  const { ledger, entity, answer } = await exportsSession();
  const before = answer(), snapshot = structuredClone(before), reserved = before.contributions.surface!.uses[0]!.association;
  const reader = () => ledger.begin({ producer: agent });
  const early = reader(), exportsOnly = reader();
  early.catalogue(entity);
  exportsOnly.association(reserved);
  const account = submit(ledger, agent, [{ key: 'runtime', qualification: caveat,
    attributes: [{ key: 'dynamic', label: 'Runtime registrations', type: 'concern', meaning: 'Registrations missed by static exports', entity }],
    items: [{ key: 'text', type: 'prose', body: { text: 'Runtime registration needs investigation.' } }],
    declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'dynamic' } },
      members: [{ kind: 'item', item: { investigram: { local: 'runtime' }, item: 'text' } }] }] }]);
  const starter = reader(), dynamic = reader();
  const definition = starter.entityContext(entity).catalogue.entries.find(entry => entry.label === 'Runtime registrations')!;
  const target = { kind: 'entity' as const, entity, attribute: definition.key };
  const use = starter.inventory(target, 'current-only', {}).listed[0]!;
  assert.deepEqual(use, account.use('runtime', 'use'));
  dynamic.association(use);
  const revision = submit(ledger, agent, [{ key: 'challenge', qualification: caveat, items: [
    { key: 'text', type: 'prose', body: { text: 'Registration at startup.' } }],
    declarations: [{ key: 'update', operation: 'supersede', target, displaces: [use], grounds: { text: 'Narrow the proposed mechanism.' },
      members: [{ kind: 'item', item: { investigram: { local: 'challenge' }, item: 'text' } }] }] }]).use('challenge', 'update');
  const targets = [reserved, revision].map(association => ({ kind: 'entry' as const, association }));
  const comparison = submit(ledger, agent, [{ key: 'comparison', qualification: caveat,
    items: [{ key: 'scope', type: 'prose', referents: targets, body: { text: 'The accounts imply different available registrations.' } }] }]);
  for (const target of targets) {
    assert.equal(ledger.status.association(target.association).standing.state, 'standing');
    assert.deepEqual(reader().references(target).matches, [{ ...comparison.item('comparison', 'scope'), target }]);
  }
  assert.deepEqual(early.pending().map(c => c.change), [{ informand: entity, attribute: definition.key }]);
  assert.deepEqual(exportsOnly.pending(), []);
  for (const observer of [starter, dynamic]) assert.deepEqual(observer.pending().map(c => c.change), [revision]);
  const fresh = answer();
  assert.deepEqual(fresh.contributions.surface!.item, before.contributions.surface!.item);
  assert.deepEqual(fresh.contributions.support.metadata, before.contributions.support.metadata);
  assert.deepEqual(before, snapshot);
});

for (const [a, b] of [['partial', 'full'], ['full', 'partial'], ['failed', 'full'], ['full', 'failed'], ['partial', 'different'], ['reassessed', 'full'], ['withdrawn', 'partial'], ['withdrawn', 'full']] as const) {
  test('maintained exports keep the exact finding and a single qualified use across ' + a + '-' + b, async () => {
    const { store, analysis, claims, evaluation } = await discover(fixture('exports'), [], maintainedHost);
    const ledger = sessionLedger(store, evaluation.session);
    const barrel = claims.find(claim => claim.information.handle === 'barrel')!.subject;
    const entity = moduleEntity(store, barrel)!;
    const discovery = analysis.discover(store, ['exports']);
    const original = discovery.expansions!.find(value => value.requirement === 'exports' && value.modules.includes(barrel))!;
    const all = original.claims.filter(id => {
      const claim = store.get(id);
      return claim.kind === 'claim' && claim.subject === barrel && claim.information.type === 'export';
    });
    assert.ok(all.length > 1);
    const run = (state: typeof a | typeof b) => {
      const complete = state === 'full' || state === 'different';
      const claims = state === 'different' ? all.slice(1) : state === 'full' ? all : !complete && state !== 'failed' ? all.slice(0, 1) : [];
      const expansion = { ...original, modules: [barrel], claims,
        materialization: state === 'failed' ? 'none' as const : complete ? 'full' as const : 'partial' as const,
        execution: state === 'failed' ? 'failed' as const : 'completed' as const, reason: complete ? null : 'Controlled ' + state };
      const basis = recordModuleEvaluation(store, { ...discovery, expansions: [expansion] });
      const projection = moduleExports(store, basis, [barrel], 'exports');
      const surface = projection.contributions.surface!;
      assert.deepEqual(projection.exports, expansion.claims);
      assert.equal(resolveModuleExports(store, projection).complete, complete);
      return { projection, surface, basis };
    };
    const before = run(a === 'withdrawn' ? (b === 'partial' ? 'full' : 'partial') : a);
    const first = ledger.entries(entity, 'exports');
    const individual = ledger.attribute(entity, 'export').maintainer!;
    if (a === 'failed') {
      assert.equal(ledger.assessment(individual), undefined);
      assert.deepEqual(ledger.entries(entity, 'export'), []);
    }
    const inquiry = ledger.attribute(entity, 'exports').maintainer!;
    if (a === 'reassessed') {
      const original = first[0]!;
      const { target, members } = original.declaration;
      const owners = [{ key: 'reconsider', qualification: organizing, declarations: [{ key: 'replace', operation: 'supersede' as const,
        target, members, displaces: [original.address], grounds: { text: 'The incomplete listing warrants only this narrower interpretation.' } }] }];
      const initial = ledger.assessment(inquiry)!;
      const independent = ledger.begin({ producer: policy });
      assert.throws(() => ledger.accept([{ production: independent, contribution: { investigrams: owners } }]), UnauthorizedContribution);
      const producer = delegatedRevision(ledger, original.address);
      const publish = (assessment: unknown) => ledger.accept([{ production: producer, contribution: { investigrams: owners, assessment } }]);
      const reviewed = assess(producer, owners, 'Only the selected claim is established. No further answer is needed.');
      const blind = delegatedRevision(ledger, original.address);
      assert.throws(() => ledger.accept([{ production: blind, contribution: { investigrams: owners, assessment: reviewed } }]), /review material/);
      assert.throws(() => publish({ ...reviewed, previous: null }), /prior publication/);
      assert.throws(() => publish({ ...reviewed, values: reviewed.values.slice(1) }), /Missing assessment/);
      assert.equal(ledger.assessment(inquiry), initial);
      publish(reviewed);
      const revised = ledger.assessment(inquiry)!;
      assert.equal(revised.previous, initial.id);
      assert.equal(revised.evaluation, initial.evaluation);
      assert.equal(revised.production, producer.id);
      assert.notEqual(revised.production, ledger.investigram(before.surface.item.investigram).production);
      assert.equal(ledger.production(revised.production).producer.method, methods.moduleExportsPolicy);
      assert.equal(ledger.standing(original.address).state, 'displaced');
    }
    if (a === 'withdrawn') {
      const old = first[0]!;
      const withdraw = delegatedRevision(ledger, old.address);
      const owners = [{ key: 'review', qualification: organizing, declarations: [{ key: 'withdraw', operation: 'withdraw' as const,
        displaces: [old.address], grounds: { text: 'Check that the change of reporting scope was intentional.' } }] }];
      ledger.accept([{ production: withdraw, contribution: { investigrams: owners, assessment: assess(withdraw, owners, 'Awaiting scope verification.') } }]);
      const empty = ledger.assessment(inquiry)!;
      const later = run(b);
      assert.notDeepEqual(before.surface.item, later.surface.item);
      assert.deepEqual(ledger.entries(entity, 'exports'), []);
      assert.equal(ledger.assessment(inquiry), empty);
      assert.deepEqual(run(b).surface.item, later.surface.item);
      assert.deepEqual(ledger.entries(entity, 'exports'), []);
      const readopt = delegatedRevision(ledger, old.address);
      const uses = [{ key: 'policy', qualification: organizing, declarations: [{ key: 'restore', operation: 'add' as const,
        target: old.declaration.target, members: old.declaration.members, grounds: { text: 'The original scope matches the requested module.' } }] }];
      const restore = (assessment?: unknown) => ledger.accept([{ production: readopt, contribution: { investigrams: uses, assessment } }]);
      assert.throws(() => restore(), /Missing whole-inquiry assessment/);
      restore(assess(readopt, uses, 'The policy verified the scope of the original listing.'));
      assert.equal(ledger.assessment(inquiry)!.previous, empty.id);
      assert.equal(ledger.standing(old.address).state, 'displaced');
      assert.deepEqual(ledger.entries(entity, 'exports')[0]!.declaration.members, old.declaration.members);
      return;
    }
    const after = run(b);
    if (a === 'failed') {
      assert.ok(ledger.assessment(individual));
      assert.equal(ledger.entries(entity, 'export').length, all.length);
    }
    if (a === 'reassessed') {
      const history = ledger.assessments(inquiry);
      assert.equal(history.length, 3);
      assert.equal(history[2]!.previous, history[1]!.id);
      assert.notEqual(history[2]!.evaluation, history[1]!.evaluation);
      assert.equal(ledger.standing(history[1]!.values.find(value => value.target.attribute === 'exports')!.entries[0]!).state, 'displaced');
    }
    assert.equal(first.length, a === 'failed' ? 0 : 1);
    assert.notDeepEqual(before.surface.item, after.surface.item);
    const current = ledger.entries(entity, 'exports');
    assert.equal(current.length, 1);
    const standing = a === 'full' || b === 'different' ? before : after;
    assert.deepEqual(current[0]!.declaration.members, [{ kind: 'item', item: standing.surface.item }]);
    for (const { projection, surface } of [before, after]) {
      assert.ok(projection.contributions.support.items.some(record => record.address.investigram === surface.item.investigram));
      assert.deepEqual(resolveModuleExports(store, projection).projection.contributions.surface, surface);
    }
    if (a === 'partial' && b === 'full') {
      assert.equal(ledger.standing(first[0]!.address).state, 'displaced');
      assert.equal(before.surface.uses[0]!.standing, 'standing');
      assert.equal(moduleExports(store, before.basis, [barrel], 'exports').contributions.surface!.uses[0]!.standing, 'displaced');
    }
    const count = ledger.productions().length;
    assert.deepEqual(run(b).surface.item, after.surface.item);
    assert.equal(ledger.productions().length, count);
  });
}
