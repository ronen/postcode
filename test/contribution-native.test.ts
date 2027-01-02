import { publishAssessments } from './assessment-helpers.js';
import { observe } from './contribution-helpers.js';
import { recordId } from '../src/lib/identity.js';
import { nativeCoverage } from '../src/lib/contributions/native-coverage.js';
import { contributionOperations } from '../src/lib/contributions/operations.js';
import { blockedInput } from '../src/lib/contributions/required-inputs.js';
import { temporaryDirectory } from './temporary-directory.js';
import { controlledHost, organizing, revision } from './method-revisions.js';
import { entityRecord } from '../src/lib/contributions/subjects.js';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import type { TestContext } from 'node:test';
import { evaluateModules } from '../src/lib/evaluation.js';
import { evaluateDependencies } from '../src/lib/dependencies/evaluate.js';
import { evaluateDependencyOrganization } from '../src/lib/dependencies/organization.js';
import { dependencyChildren, dependencyParents, dependencyStructure } from '../src/lib/dependencies/projections.js';
import { evaluateOrganization } from '../src/lib/organization/evaluate.js';
import { inspectOrganization, organization } from '../src/lib/organization/projections.js';
import { modules } from '../src/lib/projections.js';
import { contributeNativeFindings, nativeEntity, nativeFindingRecords, nativeItem } from '../src/lib/contributions/native.js';
import { selectNativeContributions } from '../src/lib/contributions/native-selection.js';
import { sessionLedger } from '../src/lib/contributions/modules.js';
import { addressKey, InvalidContribution, itemKey, UnauthorizedContribution } from '../src/lib/contributions/model.js';
import type { AssociationAddress } from '../src/lib/contributions/model.js';
import type { EvaluationRecord, RecordId } from '../src/lib/records.js';
import { discover } from './helpers.js';

const agent = { mechanism: 'agentic' as const, method: 'test/native-review@1', agent: { model: 'controlled' } };
const qualification = { limitations: ['Controlled organizing judgment; no change to provider guarantees.'] };

async function dependencyFixture(t: TestContext) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'postcode-native-dependencies-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  cpSync(path.resolve('fixtures/dependency-journey'), root, { recursive: true });
  writeFileSync(path.join(root, 'README.md'), 'Recorded repository documentation.\n');
  appendFileSync(path.join(root, 'src/entry.ts'), "\nimport './missing.js';\n");
  execFileSync('git', ['init', '--quiet', root]);
  const found = await discover(path.join(root, 'tsconfig.json'), [], controlledHost);
  const dependency = evaluateDependencies(found.store, found.analysis);
  const basis = found.store.get(dependency.moduleEvaluation) as EvaluationRecord;
  const layout = evaluateOrganization(found.store, basis);
  return { ...found, dependency, layout };
}

test('dependency children and parents exclude comparisons of unrelated organization classifications', async t => {
  const { store, dependency, layout } = await dependencyFixture(t);
  const expansion = evaluateDependencyOrganization(store, dependency, layout), ledger = sessionLedger(store, dependency.session);
  const module = dependency.relationships.map(id => store.get(id)).find(record => record.kind === 'claim'
    && record.information.type === 'dependency')!;
  assert.ok(module.kind === 'claim' && module.information.type === 'dependency');
  const parentSubject = module.information.child;
  const answers = [dependencyChildren(store, dependency, [module.subject], expansion.id), dependencyParents(store, dependency, [parentSubject], expansion.id)];
  assert.ok(answers.every(answer => answer.relationships.length > 0));
  const selectedEdges = new Set(answers.flatMap(answer => answer.relationships));
  const unrelated = expansion.claims.filter(id => { const claim = store.get(id); return claim.kind === 'claim' && !selectedEdges.has(claim.subject); });
  assert.ok(unrelated.length >= 2, 'Fixture has classifications outside both selections');
  const production = ledger.begin({ producer: agent, invocation: observe(ledger) });
  publishAssessments(ledger, [{ production, contribution: { investigrams: [{ key: 'report', qualification,
    items: [{ key: 'unrelated', type: 'prose', referents: unrelated.slice(0, 2).map(id => ({ kind: 'content', item: nativeItem(store, id)!, component: null })),
      body: { text: 'Unrelated classifications disagree.' } }] }] } }]);
  const fresh = [dependencyChildren(store, dependency, [module.subject], expansion.id), dependencyParents(store, dependency, [parentSubject], expansion.id)];
  for (const [index, answer] of fresh.entries()) {
    assert.equal(answer.id, answers[index]!.id);
    assert.doesNotMatch(JSON.stringify(answer.contributions.support), /Unrelated classifications/);
    const classifications = answer.contributions.findings.flatMap(finding => {
      const record = finding.record && store.get(finding.record);
      return record && record.kind === 'claim' && record.information.type === 'dependency-organization' ? [record.subject] : [];
    });
    assert.deepEqual(new Set(classifications), new Set(answer.relationships));
  }
  const whole = dependencyStructure(store, dependency, expansion.id);
  assert.doesNotMatch(JSON.stringify(whole.contributions.support), /Unrelated classifications/);
  for (const id of unrelated.slice(0, 2)) {
    const item = nativeItem(store, id)!;
    assert.ok(whole.contributions.support.items.some(entry => itemKey(entry.address) === itemKey(item)));
    assert.equal(ledger.references({ kind: 'content', item, component: null }, 'architecture', 'exact', {}).total, 1);
  }
});

test('dependency organization delivers only the exact retained findings it reads', async t => {
  const { store, dependency, layout } = await dependencyFixture(t);
  const expansion = evaluateDependencyOrganization(store, dependency, layout), ledger = sessionLedger(store, dependency.session);
  const output = nativeItem(store, expansion.claims[0]!)!;
  const production = ledger.production(ledger.investigram(output.investigram).production);
  const delivered = new Set(production.deliveries.flatMap(value => value.kind === 'item' ? [itemKey(value.item)] : []));
  const expected = new Set<string>();
  const input = (id: RecordId) => { const key = itemKey(nativeItem(store, id)!); expected.add(key); assert.ok(delivered.has(key)); };
  dependency.relationships.forEach(input);
  for (const type of ['group', 'group-containment', 'artifact-placement', 'module-placement']) {
    const claims = layout.claims.filter(id => { const claim = store.get(id); return claim.kind === 'claim' && claim.information.type === type; });
    assert.ok(claims.length, type);
    claims.forEach(input);
  }
  for (const type of ['group-properties', 'group-documentation']) {
    const claims = layout.claims.filter(id => { const claim = store.get(id); return claim.kind === 'claim' && claim.information.type === type; });
    assert.ok(claims.length, type);
    for (const id of claims) assert.ok(!delivered.has(itemKey(nativeItem(store, id)!)), type);
  }
  let nonEdges = 0;
  for (const id of dependency.occurrences) {
    const occurrence = store.get(id);
    assert.ok(occurrence.kind === 'dependency-occurrence');
    if (occurrence.targetStatus !== 'resolved') nonEdges++;
    else input(id);
    assert.equal(delivered.has(itemKey(nativeItem(store, id)!)), occurrence.targetStatus === 'resolved');
  }
  assert.ok(nonEdges, 'Unresolved request is present but not delivered');
  assert.deepEqual(delivered, expected, 'References within a supplied record do not deliver extra findings');
});

test('a deriving producer refuses an input whose common finding was never contributed', async () => {
  const { store, analysis, evaluation } = await discover(path.resolve('fixtures/exports/tsconfig.json'), [], controlledHost);
  const raw = analysis.discover(store, ['exports', 'documentation']);
  const findings = nativeFindingRecords(store, raw.expansions!.flatMap(value => value.claims));
  const assertion = findings.find(value => value.kind === 'recorded-assertion')!;
  const symbol = findings.find(value => value.kind === 'claim' && value.information.type === 'symbol')!;
  assert.ok(assertion && symbol);
  const ledger = sessionLedger(store, evaluation.session), before = [ledger.position, ledger.productions().length, ledger.investigrams().length];
  assert.throws(() => contributeNativeFindings(store, evaluation.session, [assertion.id], [evaluation.modules[0]!, symbol.id]), /Expected contributed native input/);
  assert.deepEqual([ledger.position, ledger.productions().length, ledger.investigrams().length], before);
});

test('organization inspection renders module concerns once and retains both structured captures', async t => {
  const { store, dependency, layout } = await dependencyFixture(t);
  const basis = store.get(dependency.moduleEvaluation) as EvaluationRecord, subject = basis.modules[0]!;
  const ledger = sessionLedger(store, dependency.session), use = ledger.identifications(nativeEntity(store, subject)!)[0]!.address;
  const production = revision(ledger, [use]);
  publishAssessments(ledger, [{ production, contribution: { investigrams: [{ key: 'withdraw', qualification: organizing,
    declarations: [{ key: 'use', operation: 'withdraw', displaces: [use], grounds: { text: 'Controlled module identification withdrawal.' } }] }] } }]);
  const projection = inspectOrganization(store, layout, [subject]);
  assert.match(JSON.stringify(projection.contributions.support.changes), /Controlled module identification withdrawal/);
  const detail = store.get(projection.moduleProjection!);
  assert.equal(detail.kind, 'projection');
  assert.match(JSON.stringify(detail.contributions.support.changes), /Controlled module identification withdrawal/);
});

test('maintained expansions and organization assess exactly the tasks each retained pass covered', async t => {
  const root = temporaryDirectory(t, 'postcode-native-coverage-');
  mkdirSync(path.join(root, 'src'));
  writeFileSync(path.join(root, 'tsconfig.json'), JSON.stringify({ compilerOptions: { noLib: true, types: [] }, include: ['src'] }));
  writeFileSync(path.join(root, 'README.md'), 'Project guide');
  writeFileSync(path.join(root, 'src/barrel.ts'), "export { value } from './value.js';");
  writeFileSync(path.join(root, 'src/value.ts'), '/** A documented export. */\nexport const value = 1;');
  writeFileSync(path.join(root, 'src/broken.ts'), 'export const broken = ;');
  execFileSync('git', ['init', '--quiet', root]);
  const { store, analysis, evaluation, claims } = await discover(path.join(root, 'tsconfig.json'), [],
    (store, session) => sessionLedger(store, session, contributionOperations));
  const ledger = sessionLedger(store, evaluation.session);
  const module = (name: string) => claims.find(claim => claim.information.handle?.endsWith(name))!.subject;
  const barrel = module('barrel'), value = module('value'), broken = module('broken');
  const entity = (id: RecordId) => nativeEntity(store, id)!;
  const inquiry = (id: RecordId, key: string) => ledger.attribute(entity(id), key).maintainer!;
  const assessment = (id: RecordId, key: string) => ledger.assessment(inquiry(id, key));
  const input = (id: RecordId, attribute: string) => ({ kind: 'current' as const, target: { informand: entity(id), attribute } });
  const reader = ledger.invoke({ operation: 'functionality', subjects: [{ role: null, subject: { kind: 'entity', entity: entity(barrel) } }],
    context: [], parameters: {}, resultContract: null, inputs: [input(barrel, 'module-composition'), input(value, 'module-placement')] }).invocation;
  assert.equal(blockedInput(ledger, reader)?.input.target.attribute, 'module-composition');
  const expansion = evaluateModules(store, analysis, ['composition', 'exports']);
  const passes = store.evaluations(evaluation.session).filter(record => record.basis === expansion.id);
  for (const id of [barrel, value]) {
    const pass = passes.find(record => record.requirement === 'composition' && record.modules.includes(id))!;
    const judgment = assessment(id, 'module-composition')!;
    assert.equal(judgment.evaluation, pass.id);
    assert.equal(ledger.settlement(judgment.inquiry).status, 'settled');
    assert.equal(ledger.entries(entity(id), 'module-composition').length, id === barrel ? 1 : 0);
    assert.equal(ledger.entries(entity(id), 'export').length, 1);
    assert.equal(assessment(id, 'documentation-association'), undefined);
  }
  assert.equal(assessment(broken, 'module-composition'), undefined);
  const exported = passes.find(record => record.requirement === 'exports' && record.modules.includes(value))!;
  const claim = store.get(exported.claims![0]!);
  assert.ok(claim.kind === 'claim' && claim.information.type === 'export' && claim.information.symbol);
  const symbol = claim.information.symbol;
  assert.equal(assessment(symbol, 'documentation-association'), undefined);
  const docs = evaluateModules(store, analysis, ['documentation']);
  const documented = assessment(symbol, 'documentation-association')!;
  assert.ok(store.evaluations(evaluation.session).some(record => record.basis === docs.id && record.id === documented.evaluation));
  assert.equal(ledger.entries(entity(symbol), 'documentation-association').length, 1);
  assert.equal(ledger.assessments(documented.inquiry).length, 1);
  assert.equal(assessment(value, 'export')!.evaluation, exported.id);
  assert.equal(blockedInput(ledger, reader)?.input.target.attribute, 'module-placement');
  const layout = evaluateOrganization(store, evaluation);
  assert.equal(blockedInput(ledger, reader), undefined);
  assert.equal(assessment(value, 'module-placement')!.evaluation, layout.id);
  assert.ok(layout.groups.length >= 2);
  // A partial layout can already contain positive findings. Even these
  // groups cannot establish task coverage before the pass is complete.
  const partial = recordId(layout.session, 'organization-evaluation', 'controlled partial layout');
  store.put([{ ...layout, id: partial, materialization: 'partial', reason: 'Incomplete layout inspection.' }]);
  const incomplete = store.get(partial);
  assert.equal(incomplete.kind, 'organization-evaluation');
  assert.deepEqual([...nativeCoverage(store, incomplete)], []);
  for (const group of layout.groups) {
    const direct = assessment(group, 'group-containment')!;
    assert.equal(direct.evaluation, layout.id);
    assert.equal(assessment(group, 'group-properties')!.evaluation, layout.id);
    assert.notEqual(assessment(group, 'group-properties')!.inquiry, direct.inquiry);
    for (const key of ['group-containment', 'artifact-placement', 'group-documentation', 'group-properties']) {
      if (key !== 'group-properties') assert.equal(inquiry(group, key), direct.inquiry);
      const selected = ledger.entries(entity(group), key);
      const expected = layout.claims.filter(id => {
        const record = store.get(id);
        return record.kind === 'claim' && record.subject === group && record.information.type === key;
      });
      assert.deepEqual(selected.map(entry => entry.declaration.members[0]), expected.map(id => ({ kind: 'item', item: nativeItem(store, id) })));
    }
  }
  const position = ledger.position;
  evaluateOrganization(store, evaluation);
  evaluateModules(store, analysis, ['composition', 'exports']);
  assert.equal(ledger.position, position);
});

test('all module expansions retain exact symbols, exports, assertions and composition through contributions', async () => {
  const { store, analysis, evaluation } = await discover(path.resolve('fixtures/exports/tsconfig.json'), [], controlledHost);
  const complete = evaluateModules(store, analysis, ['exports', 'documentation', 'composition']);
  const ledger = sessionLedger(store, evaluation.session), answer = modules(store, complete);
  const retained = store.get(answer.id);
  assert.equal(retained.kind, 'projection');
  for (const evidence of retained.contributions.support.evidence) assert.equal(evidence, store.get(evidence.id));
  for (const entry of retained.contributions.support.items) assert.equal(entry.item, ledger.item(entry.address));
  const records = nativeFindingRecords(store, answer.expansions.claims);
  for (const type of ['symbol', 'export', 'documentation-association', 'module-composition']) {
    assert.ok(records.some(value => value.kind === 'claim' && value.information.type === type), type);
  }
  assert.ok(records.some(value => value.kind === 'recorded-assertion'));
  for (const record of records) {
    const address = nativeItem(store, record.id)!;
    const item = ledger.item(address);
    if (record.kind === 'claim' && record.information.type === 'module') continue;
    assert.deepEqual(item.body, { record: record.id, finding: record });
    assert.equal((item.body as { finding: unknown }).finding, record, 'Native content shares the owned provider statement');
    assert.deepEqual(item.evidence, [record.id]);
    assert.ok(answer.contributions.support.items.some(item => itemKey(item.address) === itemKey(address)));
    if (record.kind === 'recorded-assertion') assert.equal(item.qualification!.status, 'recorded-assertion');
    if (record.kind === 'claim' && record.information.type === 'symbol') {
      const entity = nativeEntity(store, record.subject)!;
      assert.equal(ledger.entity(entity).entityKind, 'symbol');
      assert.equal(entityRecord(store, ledger, entity), record.subject);
      assert.ok(ledger.identifications(entity).length);
    }
  }
  assert.deepEqual(ledger.productions().flatMap(production => production.deliveries), [], 'Compiler recomputation and answer construction deliver no retained inputs');
  const before = [ledger.position, ledger.entities().length, ledger.productions().length];
  evaluateModules(store, analysis, ['exports']); evaluateModules(store, analysis, ['exports', 'documentation', 'composition']);
  assert.deepEqual([ledger.position, ledger.entities().length, ledger.productions().length], before);
  assert.equal(modules(store, complete).id, answer.id);
});

test('native contracts reject fabricated provider statements atomically', async () => {
  const { store, analysis, evaluation } = await discover(path.resolve('fixtures/exports/tsconfig.json'), [], controlledHost);
  const complete = evaluateModules(store, analysis, ['exports']);
  const ledger = sessionLedger(store, evaluation.session), answer = modules(store, complete);
  const native = answer.contributions.support.items.find(value => value.item.type === 'native-finding')!;
  const production = ledger.begin({ producer: agent, invocation: observe(ledger) }), position = ledger.position;
  assert.throws(() => ledger.accept([{ production, contribution: { investigrams: [{ key: 'fake', qualification,
    items: [{ key: 'fake', type: 'native-finding', body: { ...(native.item.body as object), finding: { kind: 'claim', information: 'invented' } } }] }] } }]), InvalidContribution);
  assert.equal(ledger.position, position);
  ledger.abandon(production, 'Controlled invalid submission');
});

test('mechanical selections expose exact displacement without changing earlier captures', async () => {
  const { store, analysis, evaluation } = await discover(path.resolve('fixtures/exports/tsconfig.json'), [], controlledHost);
  const complete = evaluateModules(store, analysis, ['exports', 'documentation', 'composition']);
  const ledger = sessionLedger(store, evaluation.session), before = modules(store, complete);
  const selected = before.contributions.findings.find(value => value.record && store.get(value.record).kind === 'claim'
    && (store.get(value.record) as { information: { type: string } }).information.type === 'module-composition')!;
  assert.ok(selected.uses.length);
  const production = revision(ledger, selected.uses);
  publishAssessments(ledger, [{ production, contribution: { investigrams: [{ key: 'review', qualification: organizing, declarations: [
    { key: 'withdraw', operation: 'withdraw', displaces: selected.uses, grounds: { text: 'Use is withdrawn for the controlled account.' } },
  ] }] } }]);
  const after = modules(store, complete), concerns = after.contributions.support;
  assert.notEqual(after.id, before.id);
  assert.deepEqual(after.claims, before.claims);
  assert.ok(concerns.uses.some(value => selected.uses.some(use => addressKey(use) === addressKey(value.address)) && value.status.standing.state === 'displaced'));
  assert.match(JSON.stringify(concerns), /Use is withdrawn/);
  assert.deepEqual(before.contributions.support.changes, []);
  const count = ledger.position;
  evaluateModules(store, analysis, ['composition']);
  assert.equal(ledger.position, count, 'Equivalent native computation does not reassert a withdrawn use');
  assert.equal(modules(store, complete).id, after.id);
});

test('successive revisions of an individual export require both grants and preserve the exact original claim', async () => {
  const { store, analysis, evaluation, claims } = await discover(path.resolve('fixtures/exports/tsconfig.json'), [], controlledHost);
  const complete = evaluateModules(store, analysis, ['exports', 'documentation']);
  const ledger = sessionLedger(store, evaluation.session);
  const barrel = claims.find(claim => claim.information.handle === 'barrel')!.subject;
  const entity = nativeEntity(store, barrel)!;
  const initial = ledger.entries(entity, 'export');
  const [old, left, right] = initial;
  assert.ok(old && left && right);
  const findings = [old, left, right].map(entry => {
    const [member] = entry.declaration.members;
    assert.ok(member?.kind === 'item');
    return member.item;
  });
  assert.equal(new Set(findings.map(itemKey)).size, 3);
  const claim = ledger.item(findings[0]!).evidence[0]!;
  const select = () => selectNativeContributions(store, evaluation.session, [claim]);
  const before = modules(store, complete), fixed = structuredClone(before);
  const replace = (key: string, next: typeof left, grants: AssociationAddress[], prior = old.address) => {
    const production = revision(ledger, grants);
    const accepted = publishAssessments(ledger, [{ production, contribution: { investigrams: [{ key, qualification: organizing,
      declarations: [{ key: 'revise', operation: 'supersede', target: old.declaration.target, members: next.declaration.members,
        displaces: [prior], grounds: { text: `Prefer the ${key} claim for this comparison.` } }] }] } }]);
    return { investigram: accepted.productions[0]!.investigrams[key]!, declaration: 'revise' };
  };
  assert.throws(() => replace('source-only', left, [old.address]), UnauthorizedContribution);
  assert.throws(() => replace('destination-only', left, [left.address]), UnauthorizedContribution);
  assert.deepEqual(ledger.entries(entity, 'export'), initial);
  const a = replace('left', left, [old.address, left.address]);
  assert.throws(() => replace('right', right, [old.address, right.address]), /standing entry/);
  const b = replace('right', right, [a, right.address], a);
  const competing = modules(store, complete), captured = structuredClone(competing);
  assert.notEqual(competing.id, before.id);
  assert.deepEqual(ledger.standing(old.address).displacedBy, [a]);
  const narrow = select();
  assert.deepEqual(narrow.findings.find(value => value.record === claim)?.uses, [old.address]);
  assert.deepEqual(narrow.support.changes.map(change => change.address), [a, b]);
  for (const [index, replacement] of [a, b].entries()) {
    const item = findings[index + 1]!;
    assert.ok(!narrow.support.items.some(value => itemKey(value.address) === itemKey(item)));
    const entry = competing.contributions.findings.find(value => itemKey(value.item) === itemKey(item));
    assert.ok(entry?.uses.some(use => addressKey(use) === addressKey(replacement)));
    assert.equal(ledger.standing(replacement).state, index ? 'standing' : 'displaced');
  }
  publishAssessments(ledger, [{ production: revision(ledger, [b]), contribution: { investigrams: [{ key: 'retire', qualification: organizing,
    declarations: [{ key: 'last', operation: 'withdraw', displaces: [b], grounds: { text: 'End both controlled comparisons.' } }] }] } }]);
  const position = ledger.position, after = modules(store, complete);
  assert.notEqual(after.id, competing.id);
  evaluateModules(store, analysis, ['exports']);
  assert.equal(ledger.standing(old.address).state, 'displaced');
  assert.deepEqual(ledger.entries(entity, 'export'), initial.slice(1));
  assert.deepEqual(store.get(before.id), fixed);
  assert.deepEqual(store.get(competing.id), captured);
  assert.equal(modules(store, complete).id, after.id);
  assert.equal(ledger.position, position);
});

test('organization and dependency families preserve qualified findings and actual retained-input exposure', async t => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'postcode-native-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  cpSync(path.resolve('fixtures/organization'), root, { recursive: true });
  execFileSync('git', ['init', '--quiet', root]);
  const { store, analysis, evaluation } = await discover(path.join(root, 'tsconfig.json'), [], controlledHost);
  const dependency = evaluateDependencies(store, analysis, ['exports', 'documentation', 'composition']);
  const basis = store.get(dependency.moduleEvaluation) as EvaluationRecord;
  const layout = evaluateOrganization(store, basis), expansion = evaluateDependencyOrganization(store, dependency, layout);
  const ledger = sessionLedger(store, evaluation.session);
  const selected = organization(store, layout, 'repository'), edges = dependencyStructure(store, dependency, expansion.id);
  for (const id of [...layout.claims, ...dependency.relationships, ...dependency.occurrences, ...dependency.coverage, ...expansion.claims]) {
    assert.ok(nativeItem(store, id), `Missing common contribution for ${id}`);
  }
  for (const id of layout.groups) {
    const entity = nativeEntity(store, id)!;
    assert.equal(ledger.entity(entity).entityKind, 'group');
    assert.equal(entityRecord(store, ledger, entity), id);
    assert.equal(ledger.identifications(entity).length, 1);
  }
  const placement = layout.claims.map(id => store.get(id)).find(record => record.kind === 'claim' && record.information.type === 'module-placement')!;
  const placementOwner = ledger.investigram(nativeItem(store, placement.id)!.investigram);
  const deliveries = ledger.production(placementOwner.production).deliveries;
  assert.ok(deliveries.some(delivery => delivery.kind === 'item'));
  assert.ok(deliveries.every(delivery => delivery.kind !== 'scope'), 'A fixed module population is not an evolving inventory');
  for (const id of dependency.relationships) {
    const relationship = store.get(id);
    assert.ok(relationship.kind === 'claim' && relationship.information.type === 'dependency');
    const address = nativeItem(store, id)!;
    assert.deepEqual(new Set(ledger.item(address).referents), new Set([nativeEntity(store, relationship.subject), nativeEntity(store, relationship.information.child)]));
    assert.deepEqual(ledger.production(ledger.investigram(nativeItem(store, id)!.investigram).production).deliveries, []);
  }
  const use = selected.contributions.findings.find(value => value.record === placement.id)!.uses[0]!;
  const change = revision(ledger, [use]);
  publishAssessments(ledger, [{ production: change, contribution: { investigrams: [{ key: 'review', qualification: organizing,
    declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [use], grounds: { text: 'Controlled placement-use withdrawal.' } }] }] } }]);
  const position = ledger.position;
  assert.equal(evaluateOrganization(store, basis).id, layout.id);
  assert.equal(evaluateDependencyOrganization(store, dependency, layout).id, expansion.id);
  assert.equal(ledger.position, position);
  // A different module requirement set creates another provider evaluation, but the
  // same placement/properties must reuse their original contribution and displaced use.
  const recomputedBasis = evaluateModules(store, analysis, ['exports']);
  const recomputedLayout = evaluateOrganization(store, recomputedBasis);
  assert.notEqual(recomputedLayout.id, layout.id);
  assert.equal(ledger.position, position);
  const equivalentPlacement = recomputedLayout.claims.map(id => store.get(id)).find(value => value.kind === 'claim'
    && value.information.type === 'module-placement' && value.subject === (placement as { subject: typeof value.id }).subject)!;
  assert.deepEqual(nativeItem(store, equivalentPlacement.id), nativeItem(store, placement.id));
  const next = organization(store, layout, 'repository');
  assert.notEqual(next.id, selected.id);
  assert.ok(next.contributions.support.uses.some(value => addressKey(value.address) === addressKey(use) && value.status.standing.state === 'displaced'));
  assert.equal(selected.contributions.support.uses.find(value => addressKey(value.address) === addressKey(use))!.status.standing.state, 'standing');
  assert.equal(dependencyStructure(store, dependency, expansion.id).id, edges.id, 'Unrelated organizing-use withdrawal does not alter bare finding inputs');
  const groupUse = selected.contributions.support.uses.find(value => value.declaration.target.kind === 'entity'
    && ledger.entity(value.declaration.target.entity).entityKind === 'group' && value.declaration.target.attribute === 'name'
    && value.declaration.members.some(member => member.kind === 'item' && selected.contributions.support.items.find(item => itemKey(item.address) === itemKey(member.item))!.identifyingNames.length > 0))!;
  const oldName = ledger.item(groupUse.declaration.members[0]!.kind === 'item' ? groupUse.declaration.members[0]!.item : assert.fail()).body as { finding: { information: { name: string | null } } };
  if (oldName.finding.information.name) {
    const withdraw = revision(ledger, [groupUse.address]);
    publishAssessments(ledger, [{ production: withdraw, contribution: { investigrams: [{ key: 'name', qualification: organizing,
      declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [groupUse.address as AssociationAddress], grounds: { text: 'Historical name control.' } }] }] } }]);
    assert.ok(ledger.lookupName(oldName.finding.information.name, { history: true }).matches.some(match => match.standing.state === 'displaced'));
  }
});
