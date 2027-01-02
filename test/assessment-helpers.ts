import { binding, type AssessmentProposal } from '../src/lib/contributions/assessment.js';
import { canonical } from '../src/lib/identity.js';
import type { SubmittedInvestigram } from '../src/lib/contributions/model.js';
import type { ProductionHandle } from '../src/lib/contributions/production.js';

/** Scripted investigator for standing tests. Confirm every previously reviewed
 * entry except those explicitly displaced by the proposed changes. */
export function assess(handle: ProductionHandle, owners: readonly SubmittedInvestigram[], grounds: string): AssessmentProposal {
  const { definitions, assessment } = handle.ledger.review(handle);
  const displaced = new Set(owners.flatMap(owner => owner.declarations?.flatMap(change =>
    change.operation === 'add' ? [] : change.displaces.map(canonical)) ?? []));
  const explanation = { grounds, scope: 'Controlled examination of the selected subject', limitations: ['Fixture only'] };
  return { previous: assessment?.id ?? null, acknowledged: true, values: [
    ...definitions.map(definition => {
      const target = binding(definition);
      const prior = assessment?.values.find(value => canonical(value.target) === canonical(target));
      return { target, ...explanation, confirm: prior?.entries.filter(address => !displaced.has(canonical(address))) ?? [] };
    }),
    ...owners.flatMap(owner => owner.bookObjects?.flatMap(value => ['label', 'description'].map(key =>
      ({ target: { local: value.key + '/' + key }, ...explanation, confirm: [] }))) ?? []),
    ...owners.flatMap(owner => owner.attributes?.map(value => ({ target: { local: value.key }, ...explanation, confirm: [] })) ?? []),
  ] };
}

/** Complete a scripted review for each independent participant in a controlled publication. */
export function publishAssessments(ledger: ProductionHandle['ledger'], work: readonly {
  production: ProductionHandle; contribution: { investigrams: readonly unknown[]; assessment?: unknown };
}[]) {
  return ledger.accept(work.map(({ production, contribution }) => ({
    production, contribution: { ...contribution, assessment: contribution.assessment ??
      assess(production, contribution.investigrams as readonly SubmittedInvestigram[], 'Controlled publication') },
  })));
}
