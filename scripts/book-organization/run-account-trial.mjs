/** Focused account validation through internal investigation execution, not a public account operation.
 * node scripts/book-organization/run-account-trial.mjs spec.json
 * Spec: { id, project, output, budget, architectureModule?: generated module handle, stages?: ["architecture", "focus", "node", "focus-again", "node-again", "organizer", "legacy"] }.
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
import { isFocusedInvestigation } from '../../_build/src/lib/contributions/book-assessment.js';
import { assessFulfillment } from '../../_build/src/lib/contributions/outcomes.js';
import { InvestigationUsage } from '../../_build/src/lib/investigation/usage.js';
import { productionChatGPTCredentials } from '../../_build/src/lib/application/accounts.js';
import { chatGPTDialogAgent } from '../../_build/src/lib/investigation/openai/contribution-protocol.js';
import { methods } from '../../_build/src/lib/identity.js';
import { requestBudget } from '../module-investigation/request-budget.mjs';

const spec = JSON.parse(readFileSync(process.argv[2], 'utf8'));
for (const key of ['id', 'project', 'output', 'budget']) assert.ok(typeof spec[key] === 'string' && path.isAbsolute(spec[key]) === (key !== 'id'));
if (spec.focusBrief !== undefined) assert.ok(typeof spec.focusBrief === 'string' && spec.focusBrief.trim());
mkdirSync(spec.output, { recursive: false, mode: 0o700 });
const save = (name, value) => writeFileSync(path.join(spec.output, name), JSON.stringify(value, null, 2) + '\n', { mode: 0o600 });
const append = (name, value) => appendFileSync(path.join(spec.output, name), JSON.stringify(value) + '\n', { mode: 0o600 });
const operations = { ...contributionOperations,
  'trial-destination': { id: 'trial-destination', maintenance: { answers: 'required', dynamic: false }, audience: 'human-facing', domain: 'architecture', subject: 'project', method: 'trial/prospective-destination@1',
    objective: 'A prospective explanation of the configured project; this trial registers its question but supplies no explanation implementation.',
    parameters: { perspective: { meaning: 'Explain division of responsibilities or the cooperation among participants.', choices: ['responsibilities', 'interactions', ...(spec.cancellationPage ? ['cancellation and signal ownership across policy boundaries'] : [])] } }, resultContracts: [null] },
  'global-book-survey': { ...contributionOperations['global-book-survey'], destinations: ['trial-destination'] },
};
const budget = requestBudget(spec.budget), git = new GitExecutionOwner(), controller = new AbortController();
const interrupt = () => controller.abort(new Error('Trial interrupted'));
process.once('SIGINT', interrupt);
let stage, attempt, ordinal, store, ledger;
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
  const cancellation = spec.cancellationPage ? ledger.registerPage(request('trial-destination', [project],
    { perspective: 'cancellation and signal ownership across policy boundaries' })) : null;
  const subjectNode = cancellation ?? page;
  const placementBrief = cancellation ? ' A separate prospective page now asks how cancellation and signal ownership cross policy boundaries. Assess what vocabulary makes that specific concern discoverable alongside the two overviews.' : '';
  if ('alternativePlacement' in spec || 'placementContext' in spec) throw new Error('Supply the organizing concern only. Focus and characterization must make their own assessments.');
  const seeded = ledger.invoke(request('global-book-survey'));
  const producer = ledger.begin({ producer: { mechanism: 'agentic', method: 'trial/controlled-organization@1', agent: { provider: 'postcode-trial', model: 'controlled-fixture', configuration: {}, origin: 'scripted' } }, invocation: seeded.invocation.id });
  const brief = ledger.establishBrief(producer, (spec.focusBrief ?? 'Help readers distinguish ownership of state from collaboration between components.') + placementBrief);
  const setup = { focus: brief.maintainer, node: ledger.attribute(subjectNode.id, 'description').maintainer };
  ledger.abandon(producer, 'Prospective page and brief registrations only.');
  save('spec.json', spec); save('declarations.json', operations); save('methods.json', methods);
  save('initial.json', { pages: cancellation ? [page, second, cancellation] : [page, second], objects: ledger.bookObjects(), contributions: ledger.investigrams() });
  const hosted = chatGPTDialogAgent(await (await productionChatGPTCredentials()).session(), {
    fetch: async (url, options) => {
      assert.equal(String(url), 'https://api.openai.com/v1/responses');
      ordinal = budget.reserve(spec.id); if (ordinal === null) throw new Error('Trial request cap reached');
      try { const response = await fetch(url, options); budget.record(ordinal, { status: 'headers', stage, httpStatus: response.status }); return response; }
      catch (error) { budget.record(ordinal, { status: 'transport-failed', stage }); throw error; }
    },
    onExchange: exchange => { append('exchanges.jsonl', { stage, attempt, ordinal, ...exchange }); if (ordinal) budget.record(ordinal, { status: 'response', stage, usage: exchange.response?.usage ?? null }); },
  });
  const agent = { identity: hosted.identity, open() { const conversation = hosted.open(); return { close: () => conversation.close(),
    exchange(input, signal, usage) { attempt = input.attempt; append('inputs.jsonl', { stage, input }); return conversation.exchange(input, signal, usage); } }; } };
  const usage = new InvestigationUsage();
  const evaluate = contributionEvaluation(store, ledger, evidence, usage, { agent, operations,
    bounds: { milliseconds: 600000, calls: 24, toolCalls: 96, characters: 2000000 }, onReport: report => append('attempts.jsonl', { stage, report }) }, check, controller.signal);
  const stages = { architecture: 'architectural-survey', focus: 'organizing-focus', node: 'node-characterization',
    'focus-again': 'organizing-focus', 'node-again': 'node-characterization', organizer: 'global-book-survey', legacy: 'functionality' };
  for (stage of spec.stages ?? Object.keys(stages)) {
    assert.ok(Object.hasOwn(stages, stage), 'Unknown account trial stage');
    const operation = stages[stage];
    const modules = inventory.selected.filter(id => store.lookup(id)?.kind === 'module');
    const module = spec.architectureModule ? modules.find(id => store.lookup(store.lookup(id).claim)?.information.handle === spec.architectureModule) : modules[0];
    if ((stage === 'architecture' && spec.architectureModule) || stage === 'legacy') assert.ok(module, 'Requested module must be in the captured inventory');
    const subjects = stage.startsWith('focus') ? [] : stage.startsWith('node') ? [{ kind: 'book-object', object: subjectNode.id }]
      : stage === 'legacy' || stage === 'architecture' && spec.architectureModule ? [{ kind: 'entity', entity: moduleEntity(store, module) }] : [project];
    const inquiry = request(operation, subjects);
    const before = usage.calls().length;
    const result = await evaluate.evaluate(inquiry, operations[operation], resultContract(inquiry.resultContract), { fresh: true, subject: opened.session, ...(isFocusedInvestigation(operation) ? { result: setup[stage.split('-')[0]] } : {}) });
    save(`${stage}.json`, { request: inquiry, ...result });
    save(`${stage}-answer.json`, selectContributionAnswer(store, ledger, { lens: operation, subject: opened.session, parameters: {}, result: result.result, contract: resultContract(inquiry.resultContract) }));
    console.log(JSON.stringify({ stage, outcome: result.execution?.outcome.kind, fulfillment: result.attemptResult?.fulfillment?.status, calls: usage.calls().length - before }));
    if (result.execution?.outcome.kind !== 'accepted' || inquiry.resultContract && assessFulfillment(ledger, resultContract(inquiry.resultContract), result.result).status !== 'fulfilled') throw new Error('Trial stage did not return its required assessment: ' + stage);
  }
  await check();
  save('retained.json', { objects: ledger.bookObjects(), questions: Object.keys(operations).flatMap(operation => ledger.questions(operation)), contributions: ledger.investigrams(), productions: ledger.productions(),
    accounts: ['architectural-survey', 'organizing-focus', 'node-characterization'].flatMap(operation => ledger.questions(operation).map(question => ({ question, fulfillment: assessFulfillment(ledger, resultContract(operations[operation].resultContracts[0]), question.result) }))) });
  save('evidence.json', [...new Set(ledger.productions().flatMap(production => production.evidence))].map(id => store.lookup(id)).filter(Boolean));
} finally {
  budget.close(); process.removeListener('SIGINT', interrupt); controller.abort(); await git.close(); store?.releaseOwnership();
}
