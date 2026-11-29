/** Focused M3 validation through internal investigation execution, not a public account operation.
 * node scripts/book-organization/run-account-trial.mjs spec.json
 * Spec: { id, project, output, budget, architectureModule?: generated module handle, stages?: ["architecture", "rationale", "organizer", "legacy"] }.
 * Output must be new; budget is an existing finite request ledger. No destination is evaluated.
 */
import assert from 'node:assert/strict';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { openTypeScriptProject } from '../../_build/src/lib/typescript/project.js';
import { GitExecutionOwner } from '../../_build/src/lib/git-execution.js';
import { MemoryProgramRecordStore } from '../../_build/src/lib/memory-store.js';
import { evidenceAccess } from '../../_build/src/lib/evidence-access.js';
import { sessionLedger, moduleEntity } from '../../_build/src/lib/contributions/modules.js';
import { contributionOperations, resultContract } from '../../_build/src/lib/contributions/operations.js';
import { contributionEvaluation } from '../../_build/src/lib/contributions/evaluation.js';
import { selectContributionAnswer } from '../../_build/src/lib/contributions/answers.js';
import { assessFulfillment } from '../../_build/src/lib/contributions/outcomes.js';
import { InvestigationUsage } from '../../_build/src/lib/investigation/usage.js';
import { productionChatGPTCredentials } from '../../_build/src/lib/application/accounts.js';
import { chatGPTDialogAgent } from '../../_build/src/lib/investigation/openai/contribution-protocol.js';
import { methods } from '../../_build/src/lib/identity.js';
import { requestBudget } from '../module-investigation/request-budget.mjs';

const spec = JSON.parse(readFileSync(process.argv[2], 'utf8'));
for (const key of ['id', 'project', 'output', 'budget']) assert.ok(typeof spec[key] === 'string' && path.isAbsolute(spec[key]) === (key !== 'id'));
mkdirSync(spec.output, { recursive: false, mode: 0o700 });
const save = (name, value) => writeFileSync(path.join(spec.output, name), JSON.stringify(value, null, 2) + '\n', { mode: 0o600 });
const append = (name, value) => appendFileSync(path.join(spec.output, name), JSON.stringify(value) + '\n', { mode: 0o600 });
const operations = { ...contributionOperations,
  'trial-destination': { id: 'trial-destination', audience: 'human-facing', domain: 'architecture', subject: 'project', method: 'trial/prospective-destination@1',
    objective: 'A prospective explanation of the configured project; this trial registers its question but supplies no explanation implementation.',
    parameters: { perspective: { meaning: 'Explain division of responsibilities or the cooperation among participants.', choices: ['responsibilities', 'interactions'] } }, resultContracts: [null] },
  'trial-organizer': { id: 'trial-organizer', audience: 'agent-facing', domain: 'book', subject: 'project', authority: 'book-organizer', outputs: ['architectural-survey', 'organizing-rationale'],
    resultContracts: [null], method: `${methods.contributionDialog} trial/account-authoring@1`,
    objective: 'Validate organizing contributions on this small project. Inspect enough captured evidence to register and answer an architectural-survey inquiry for the project. Inspect existing prospective pages and tag vocabulary, retain a useful organizing-rationale account for relevant book objects, and create or reuse a tag with qualified meaning if useful. Use the supplied trial-destination perspectives for any new prospective pages. Submit at least one coherent contribution with continue: true, then inspect its receipt and finish with a final report. Keep architectural claims and declaration grounds distinct from book placement judgments. This is a focused mechanism/account trial, not a full book survey; do not evaluate destination inquiries.' },
};
const budget = requestBudget(spec.budget), git = new GitExecutionOwner(), controller = new AbortController();
const interrupt = () => controller.abort(new Error('Trial interrupted'));
process.once('SIGINT', interrupt);
let stage, ordinal, store, ledger;
try {
  const opened = await openTypeScriptProject({ configPath: spec.project, excludedOutputDirectories: [spec.output] }, git.run);
  assert.equal(opened.status, 'opened');
  store = new MemoryProgramRecordStore(); ledger = sessionLedger(store, opened.session, operations);
  const evidence = evidenceAccess(store, opened.analysis, opened.session);
  const check = async () => { if (controller.signal.aborted) throw controller.signal.reason; if (await opened.changed()) throw new Error('Captured project input changed'); };
  const inventory = { selected: [] };
  let inventoryPage = evidence.query({ kind: 'modules' });
  inventory.selected.push(...inventoryPage.selected);
  while (inventoryPage.page?.next) { inventoryPage = evidence.query({ kind: 'modules', cursor: inventoryPage.page.next }); inventory.selected.push(...inventoryPage.selected); }
  const project = { kind: 'scope', scope: 'configured-project' };
  const request = (operation, subjects = [project], parameters = {}) => ({ operation, subjects: subjects.map(subject => ({ role: null, subject })), context: [], parameters, resultContract: operations[operation].resultContracts?.[0] ?? null });
  const page = ledger.registerPage(request('trial-destination', [project], { perspective: 'responsibilities' }));
  const second = ledger.registerPage(request('trial-destination', [project], { perspective: 'interactions' }));
  const seeded = ledger.invoke(request('trial-organizer'));
  const producer = ledger.begin({ producer: { mechanism: 'agentic', method: 'trial/controlled-organization@1', agent: { provider: 'postcode-trial', model: 'controlled-fixture', configuration: {}, origin: 'scripted' } }, invocation: seeded.invocation.id });
  const limitations = { limitations: ['Controlled trial setup: prospective questions and an editorial tag, not architectural findings or historical motives.'] };
  ledger.accept([{ production: producer, contribution: { investigrams: [{ key: 'seed', qualification: limitations,
    bookObjects: [{ key: 'tag', kind: 'book-tag' }], items: [{ key: 'tag', type: 'book-description', body: { name: 'Shared state', description: 'A perspective for questions about state shared across calls; selecting it does not prove that every subject has state.' } },
      { key: 'assignment', type: 'book-tag-assignment', body: { tag: { local: 'tag' } } }], declarations: [
      { key: 'description', operation: 'add', target: { kind: 'book-object', object: { local: 'tag' }, role: 'description' }, members: [{ kind: 'item', item: { investigram: { local: 'seed' }, item: 'tag' } }] },
      { key: 'assignment', operation: 'add', target: { kind: 'book-object', object: page.id, role: 'tag-assignment' }, members: [{ kind: 'item', item: { investigram: { local: 'seed' }, item: 'assignment' } }] },
    ] }] } }]);
  save('spec.json', spec); save('declarations.json', operations); save('methods.json', methods);
  save('initial.json', { pages: [page, second], objects: ledger.bookObjects(), contributions: ledger.investigrams() });
  const hosted = chatGPTDialogAgent(await (await productionChatGPTCredentials()).session(), {
    fetch: async (url, options) => {
      assert.equal(String(url), 'https://api.openai.com/v1/responses');
      ordinal = budget.reserve(spec.id); if (ordinal === null) throw new Error('Trial request cap reached');
      try { const response = await fetch(url, options); budget.record(ordinal, { status: 'headers', stage, httpStatus: response.status }); return response; }
      catch (error) { budget.record(ordinal, { status: 'transport-failed', stage }); throw error; }
    },
    onExchange: exchange => { append('exchanges.jsonl', { stage, ...exchange }); if (ordinal) budget.record(ordinal, { status: 'response', stage, usage: exchange.response?.usage ?? null }); },
  });
  const agent = { identity: hosted.identity, open() { const conversation = hosted.open(); return { close: () => conversation.close(),
    exchange(input, signal, usage) { append('inputs.jsonl', { stage, input }); return conversation.exchange(input, signal, usage); } }; } };
  const evaluate = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(), { agent, operations,
    bounds: { milliseconds: 240000, calls: 24, toolCalls: 96, characters: 2000000 }, onReport: report => append('attempts.jsonl', { stage, report }) }, check, controller.signal);
  for (stage of spec.stages ?? ['architecture', 'rationale', 'organizer', 'legacy']) {
    const operation = stage === 'architecture' ? 'architectural-survey' : stage === 'rationale' ? 'organizing-rationale' : stage === 'organizer' ? 'trial-organizer' : 'functionality';
    const modules = inventory.selected.filter(id => store.lookup(id)?.kind === 'module');
    const module = spec.architectureModule ? modules.find(id => store.lookup(store.lookup(id).claim)?.information.handle === spec.architectureModule) : modules[0];
    if ((stage === 'architecture' && spec.architectureModule) || stage === 'legacy') assert.ok(module, 'Requested module must be in the captured inventory');
    const subjects = stage === 'rationale' ? [{ kind: 'book-object', object: page.id }, { kind: 'book-object', object: second.id }]
      : stage === 'legacy' || stage === 'architecture' && spec.architectureModule ? [{ kind: 'entity', entity: moduleEntity(store, module) }] : [project];
    const inquiry = request(operation, subjects);
    const result = await evaluate.evaluate(inquiry, operations[operation], resultContract(inquiry.resultContract), { fresh: true, subject: opened.session });
    save(`${stage}.json`, { request: inquiry, ...result });
    save(`${stage}-answer.json`, selectContributionAnswer(store, ledger, { lens: operation, subject: opened.session, parameters: {}, result: result.result, contract: resultContract(inquiry.resultContract) }));
    console.log(JSON.stringify({ stage, outcome: result.execution?.outcome.kind, fulfillment: result.attemptResult?.fulfillment?.status, calls: result.execution?.usage.length }));
  }
  await check();
  save('retained.json', { objects: ledger.bookObjects(), questions: Object.keys(operations).flatMap(operation => ledger.questions(operation)), contributions: ledger.investigrams(), productions: ledger.productions(),
    accounts: ['architectural-survey', 'organizing-rationale'].flatMap(operation => ledger.questions(operation).map(question => ({ question, fulfillment: assessFulfillment(ledger, resultContract(operations[operation].resultContracts[0]), question.result) }))) });
  save('evidence.json', [...new Set(ledger.productions().flatMap(production => production.evidence))].map(id => store.lookup(id)).filter(Boolean));
} finally {
  budget.close(); process.removeListener('SIGINT', interrupt); controller.abort(); await git.close(); store?.releaseOwnership();
}
