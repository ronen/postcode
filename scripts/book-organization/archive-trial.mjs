/** Archive a completed trial and render supplied captures without reacquiring program material.
 * node scripts/book-organization/archive-trial.mjs raw-directory artifact-directory basis.json [assessment.txt]
 * Raw input includes machine-facing source evidence. HTML exposes only the renderer's selected fields.
 */
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { bookPresentation, presentationMethod } from './render.mjs';
import { arrangeContributionAnswer } from '../../_build/scripts/structured-accounts/support/answers.js';
const [raw, output, basisFile, assessmentFile] = process.argv.slice(2).map(value => path.resolve(value));
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const lines = file => readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map(line => JSON.parse(line));
mkdirSync(output, { recursive: true });
const save = (name, value) => writeFileSync(path.join(output, name), JSON.stringify(value, null, 2) + '\n');
const spec = read(path.join(raw, 'spec.json')), budget = read(spec.budget);
const inputs = lines(path.join(raw, 'inputs.jsonl')), exchanges = lines(path.join(raw, 'exchanges.jsonl')), attempts = lines(path.join(raw, 'attempts.jsonl'));
const stages = [...new Set(inputs.map(input => input.stage))];
const requests = budget.requests.filter(request => request.run === spec.id);
const laterAdjustment = (budget.adjustments ?? []).filter(value => value.afterRequests >= requests[0]?.ordinal).sort((a, b) => a.afterRequests - b.afterRequests)[0];
const requestCap = laterAdjustment?.from ?? budget.ceiling;
assert.equal(requests.filter(request => request.status === 'response').length, exchanges.length, 'Every recorded response must have its captured exchange; other reservations remain explicitly recorded failures');
const usage = Object.fromEntries(stages.map(stage => {
  const calls = requests.filter(request => request.stage === stage), usage = calls.map(call => call.usage ?? {});
  return [stage, { requests: calls.length, inputTokens: usage.reduce((n, u) => n + (u.input_tokens ?? 0), 0), outputTokens: usage.reduce((n, u) => n + (u.output_tokens ?? 0), 0), totalTokens: usage.reduce((n, u) => n + (u.total_tokens ?? 0), 0), cachedInputTokens: usage.reduce((n, u) => n + (u.input_tokens_details?.cached_tokens ?? 0), 0) }];
}));
const startup = [];
for (const { stage, input } of inputs) {
  const attempt = input.attempt;
  if (startup.some(value => value.stage === stage && value.attempt === attempt)) continue;
  const request = exchanges.find(exchange => exchange.stage === stage && (!exchange.attempt || exchange.attempt === attempt))?.request;
  startup.push({ stage, attempt, request: input.request, instructions: input.instructions, evaluationRepertoire: input.evaluationRepertoire,
    transport: request ? { model: request.model, reasoning: request.reasoning, tools: request.tools } : null, initialRemaining: input.remaining });
}
const repairs = inputs.flatMap((row, index) => row.input.responses.filter(value => value.tool === 'invalid-submission' || value.tool === 'unavailable').map(response => ({ stage: row.stage, attempt: row.input.attempt, requestOrdinal: requests[index]?.ordinal, response })));
const acceptedSubmissions = inputs.flatMap((row, index) => row.input.responses.filter(value => value.tool === 'accepted-submission').map(response => ({ stage: row.stage, attempt: row.input.attempt, deliveredBeforeRequestOrdinal: requests[index]?.ordinal, acceptance: response.acceptance })));
const turns = exchanges.map((exchange, index) => {
  const calls = exchange.response.output.filter(value => value.type === 'function_call').map(({ name, arguments: args, call_id }) => ({ name, arguments: args, callId: call_id }));
  // Preserve the captured wire-to-domain bindings actually used in these calls,
  // so registration ordering can be audited against exact retained object IDs.
  const references = (exchange.references?.bindings ?? []).filter(binding => calls.some(call => call.arguments.includes(JSON.stringify(binding.handle))));
  return { stage: exchange.stage, attempt: exchange.attempt, requestOrdinal: exchange.ordinal ?? requests[index]?.ordinal, responseId: exchange.response.id, model: exchange.response.model, status: exchange.response.status, error: exchange.response.error, calls, references };
});
const portableSpec = { ...spec }; for (const field of ['project', 'output', 'budget']) delete portableSpec[field];
const catalog = existsSync(path.join(raw, 'catalog.json')) ? read(path.join(raw, 'catalog.json')) : { operations: read(path.join(raw, 'declarations.json')) };
const work = Object.fromEntries(stages.filter(stage => existsSync(path.join(raw, `${stage}-work.json`))).map(stage => [stage, read(path.join(raw, `${stage}-work.json`))]));
save('execution.json', { id: spec.id, basis: read(basisFile), spec: portableSpec, methods: read(path.join(raw, 'methods.json')), catalog, requestCap, requests, usage, startup, turns, repairs, acceptedSubmissions, attempts, work });
const answers = {}, inspections = {}, supports = {}, results = {}, maps = {}, accepted = {}, nested = {};
const canonical = value => JSON.stringify(value);
const capture = (table, value) => {
  const key = 'artifact:' + createHash('sha256').update(canonical(value)).digest('hex'); table[key] = value; return key;
};
for (const stage of stages) {
  const result = read(path.join(raw, `${stage}.json`));
  if (result.answer?.content?.value?.projection) {
    const projection = result.answer.content.value.projection; answers[projection.id] = projection;
    results[stage] = { ...result, answer: { projection: projection.id } };
  } else {
    const answerFile = path.join(raw, `${stage}-answer.json`);
    if (existsSync(answerFile)) { const projection = read(answerFile); answers[projection.id] = projection; }
    results[stage] = result;
  }
  const nestedFile = path.join(raw, `${stage}-nested.json`);
  if (existsSync(nestedFile)) nested[stage] = read(nestedFile).map(value => ({ ...value, support: capture(supports, value.support) }));
  const acceptedFile = path.join(raw, `${stage}-accepted.json`);
  if (existsSync(acceptedFile)) accepted[stage] = read(acceptedFile).filter(value => value.change.targets.some(target => target.kind === 'result')).map(value => ({ change: value.change, support: capture(supports, value.support) }));
}
for (const file of readdirSync(raw).filter(file => file.endsWith('-map.json'))) {
  const value = read(path.join(raw, file));
  const packed = { ...value, pages: value.pages.map(page => ({ ...page, node: capture(inspections, page.node) })), tags: value.tags.map(tag => capture(inspections, tag)), relationships: value.relationships.map(edge => capture(inspections, edge)) };
  const restored = { ...packed, pages: packed.pages.map(page => ({ ...page, node: inspections[page.node] })), tags: packed.tags.map(tag => inspections[tag]), relationships: packed.relationships.map(edge => inspections[edge]) };
  assert.deepEqual(restored, value); maps[file.replace('.json', '')] = packed;
}
const questionsFile = path.join(raw, 'questions.json');
let directAccounts = {};
if (existsSync(path.join(raw, 'retained.json'))) {
  const retained = read(path.join(raw, 'retained.json')), initial = read(path.join(raw, 'initial.json'));
  const productions = retained.productions.filter(value => value.producer.mechanism === 'agentic');
  const ids = new Set(productions.map(value => value.id));
  const contributions = retained.contributions.filter(value => ids.has(value.production));
  directAccounts = {
    internalRetained: { ...retained, productions, contributions },
    controlledInitial: { ...initial, contributions: initial.contributions.filter(value => ids.has(value.production)) },
    archiveCoverage: { notice: 'Direct account and controlled setup productions/contributions are retained exactly. Unrelated mechanical ledger records are omitted; exact selected answer support remains in answers. This is review evidence, not a restorable Session.', omittedMechanicalProductions: retained.productions.length - productions.length, omittedMechanicalContributions: retained.contributions.length - contributions.length },
  };
}
const artifactFormat = Object.keys(maps).length ? 'Result answers reference exact projections in answers; map nodes/tags/relationships reference exact inspections; accepted result declarations and independent nested findings reference exact supports. Artifact keys are deduplication only. Map reconstruction is checked. Other map declarations are captured in map inspections and operational reports.'
  : 'The answers table contains the captured projections. Where available, controlledInitial and internalRetained contain the setup and subsequent contributions. This archive contains no map snapshots.';
save('retained.json', { artifactFormat, results, answers, maps, inspections, accepted, nested, supports, ...directAccounts, ...(existsSync(questionsFile) ? { questions: read(questionsFile) } : {}) });
const labels = {};
// Labels come from the very same delivered mechanical records, never a later source read.
const records = new Map(), entities = new Map(), labelEvidence = [];
for (const input of inputs) for (const response of input.input.responses) {
  if (response.tool !== 'evidence') continue;
  for (const record of response.response.records ?? []) records.set(record.id, record);
  for (const pair of response.entities ?? []) entities.set(pair.entity, pair.record);
}
for (const [entity, recordId] of entities) {
  const record = records.get(recordId), claim = records.get(record?.claim);
  const label = claim?.information?.handle ?? claim?.information?.name;
  if (typeof label !== 'string' || !label) continue;
  labels[entity] = label;
  labelEvidence.push({ entity, record, claim, context: records.get(claim.context) });
}
for (const support of [...Object.values(answers).map(answer => answer.support), ...Object.values(supports)]) {
  for (const bearer of support.bearers) {
    const names = bearer.identifications.flatMap(address => {
      const use = support.uses.find(use => canonical(use.address) === canonical(address));
      return (use?.declaration.members ?? []).flatMap(member => member.kind === 'item' ? support.items.find(value => canonical(value.address) === canonical(member.item))?.identifyingNames.map(name => name.text) ?? [] : []);
    });
    if (names.length) labels[bearer.entity] = [...new Set(names)].join(' / ');
  }
}
save('presentation-basis.json', { notice: 'Captured mechanical navigation labels, not inferred architectural roles. Support names, where supplied, take precedence. No program source is reacquired for rendering.', labels, labelEvidence });
const view = bookPresentation(), sections = [];
let presentationNames = new Map(Object.entries(labels));
for (const name of ['initial-map', ...stages.flatMap(stage => [`${stage}-before-map`, `${stage}-map`])]) {
  if (!maps[name]) continue;
  const packed = maps[name], map = { ...packed, pages: packed.pages.map(page => ({ ...page, node: inspections[page.node] })), tags: packed.tags.map(tag => inspections[tag]), relationships: packed.relationships.map(edge => inspections[edge]) };
  const rendered = view.map(map, { title: name.replaceAll('-', ' '), repertoire: spec.repertoire ?? [], entityLabels: labels });
  sections.push(rendered.html); presentationNames = rendered.names;
}
for (const [id, answer] of Object.entries(answers)) sections.push(view.answer(answer, `${answer.lens}: retained answer`, presentationNames));
const renderedAccounts = new Set();
for (const value of [...Object.values(accepted).flat(), ...Object.values(nested).flat()]) {
  if (value.item) continue; // Partial findings have no answer designation.
  const address = value.designation ?? { investigram: value.change.investigram, declaration: value.change.declaration };
  const support = supports[value.support];
  const accountUses = support.uses.filter(use => canonical(use.address) === canonical(address));
  if (!accountUses.some(use => use.declaration.members.some(member => member.kind === 'item' && ['architectural-survey', 'organizing-rationale', 'organizing-focus', 'node-characterization'].includes(support.items.find(value => canonical(value.address) === canonical(member.item))?.item.type)))) continue;
  if (renderedAccounts.has(value.support)) continue; renderedAccounts.add(value.support);
  sections.push(view.account({ ...support, uses: accountUses }, value.designation ? 'Independent account' : 'Survey-retained account', presentationNames));
}
const assessment = assessmentFile ? readFileSync(assessmentFile, 'utf8').trim() : null;
writeFileSync(path.join(output, 'results.html'), view.document(spec.id, sections, assessment));
save('exposed-fields.json', { presentationMethod, notice: 'This is actual emitted field inventory, not automatic certification of semantic adequacy. Source-bearing evidence is retained separately and not rendered.', fields: view.exposed });
// Use the established qualified diagram Presentation for the actual breaker answer.
const local = results.local?.answer?.projection;
if (local) {
  const arranged = arrangeContributionAnswer({ projection: answers[local] }, 'Retained breaker behavior');
  for (const [i, alternative] of arranged.alternatives.entries()) for (const [j, diagram] of alternative.diagrams.entries()) {
    writeFileSync(path.join(output, `breaker-${i + 1}-${j + 1}.svg`), diagram.svg);
    writeFileSync(path.join(output, `breaker-${i + 1}-${j + 1}.txt`), diagram.text + '\n');
  }
}
console.log(JSON.stringify({ id: spec.id, usage, maps: Object.keys(maps).length, answers: Object.keys(answers).length, exposedFields: view.exposed.length }));
