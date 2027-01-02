/** Isolated, explicitly sequenced trials through the application contribution contracts. */
import assert from 'node:assert/strict';
import { applicationCatalog } from '../../_build/src/lib/application/catalog.js';
import { sessionLedger, moduleEntity } from '../../_build/src/lib/contributions/modules.js';
import { contributionEvaluation } from '../../_build/src/lib/contributions/evaluation.js';
import { resultContract } from '../../_build/src/lib/contributions/operations.js';
import { InvestigationUsage } from '../../_build/src/lib/investigation/usage.js';
import { openTypeScriptProject } from '../../_build/src/lib/typescript/project.js';
import { evaluateModules } from '../../_build/src/lib/evaluation.js';
import { MemoryProgramRecordStore } from '../../_build/src/lib/memory-store.js';
import { evidenceAccess } from '../../_build/src/lib/evidence-access.js';

export async function laboratory({ configPath, agent, phase, record }, extra = {}) {
  const opened = await openTypeScriptProject({ configPath });
  assert.equal(opened.status, 'opened');
  const check = async () => assert.equal(await opened.changed(), false);
  const store = new MemoryProgramRecordStore(), operations = { ...applicationCatalog.operations, ...extra };
  opened.retainOpeningBasis(store);
  const ledger = sessionLedger(store, opened.session, operations);
  const evidence = evidenceAccess(store, opened.analysis, opened.session);
  const modules = Object.fromEntries(evaluateModules(store, opened.analysis).modules.map(id =>
    [store.get(store.get(id).claim).information.handle, { id, entity: moduleEntity(store, id) }]));
  record({ modules, extra });
  const evaluation = contributionEvaluation(store, ledger, evidence, new InvestigationUsage(),
    { agent, operations, onReport: report => record({ report }) }, check, new AbortController().signal);
  const question = (operation, subjects = [], parameters = {}) => ({ operation,
    subjects: subjects.map(subject => ({ role: null, subject })), parameters, context: [],
    resultContract: operations[operation].resultContracts[0] });
  const entities = (...names) => names.map(name => ({ kind: 'entity', entity: modules[name].entity }));
  const project = { kind: 'scope', scope: 'configured-project' };
  const start = (invocation, label) => ledger.begin({ producer: { mechanism: 'agentic',
    agent: { provider: 'postcode-test', model: label, configuration: {}, origin: 'scripted' },
    method: 'trial/' + label + '@1' }, invocation: invocation.id });
  const organizer = () => start(ledger.invoke(question('global-book-survey', [project])).invocation, 'register');
  function inspect(id) {
    const domain = ledger.invocation(ledger.result(id).origin).domain;
    return { id, status: ledger.settlement(id), assessment: ledger.assessment(id), entries: ledger.designations(id),
      history: ledger.advisoryHistory(id, domain).entries };
  }
  async function run(label, request, options = {}) {
    phase(label);
    const start = performance.now();
    const evaluated = await evaluation.evaluate(request, operations[request.operation], resultContract(request.resultContract),
      { subject: opened.session, ...options });
    const { result, attemptResult, execution, blocked, reused } = evaluated;
    const production = execution?.production;
    record({ request, options, result, attemptResult, blocked, reused, production, inspection: inspect(result),
      owners: production?.investigrams.map(id => ledger.investigram(id)), elapsed: performance.now() - start });
    console.log(label, blocked?.reason ?? attemptResult?.outcome.kind, ledger.settlement(result).status);
    return result;
  }
  return { ledger, store, operations, check, evidence, modules, entities, question, project, start, organizer, inspect, run };
}

/** Script only the objector, including its actual reads, for repeatable interruptions. */
export async function interrupt(lab, request, steps, record) {
  const { conductDialog } = await import('../../_build/src/lib/contributions/dialog.js');
  const { ledger, store, operations, evidence, check } = lab;
  const invocation = ledger.invoke(request, { fresh: true }).invocation;
  let turn = 0;
  const execution = await conductDialog({ ledger, store, check, evidence, operations, invocation: invocation.id,
    operation: { ...operations[request.operation], contract: resultContract(request.resultContract) },
    agent: { identity: { provider: 'postcode-test', model: 'objector', origin: 'scripted', configuration: {} },
      open: () => ({ close() {}, async exchange(input) {
        const next = steps[turn++];
        const requests = typeof next === 'function' ? next(input) : next;
        record({ controlled: true, input, requests });
        if (requests?.kind === 'submit') return requests;
        return requests ? { kind: 'tools', requests } : { kind: 'ended' };
      } }) } });
  record({ controlled: true, execution });
  return execution;
}
