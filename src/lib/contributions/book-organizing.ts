import { methods } from '../identity.js';
import { list, record, text } from './catalog.js';
import type { ContentTypeContract } from './catalog.js';
import type { ResultContract } from './outcomes.js';
import type { ContributionOperationCatalog } from './operations.js';
import { organizingPrinciples } from './book-accounts.js';

export interface SurveyCoverage {
  readonly coverage: string;
  readonly limitations: readonly string[];
  readonly unresolvedLeads: readonly string[];
  readonly stoppingReason: string;
}
const strings = (value: unknown, field: string) => list(value, field).map(entry => text(entry, field));
export const organizingContent: readonly ContentTypeContract[] = [
  { type: 'book-survey-coverage', domain: 'book', method: 'postcode/book-survey-coverage@1', meaning: 'Qualified coverage of the survey as of submission, not a copy of its map.',
    accept(body) {
      const value = record(body, ['coverage', 'limitations', 'unresolvedLeads', 'stoppingReason'], 'survey coverage');
      return { body: { coverage: text(value.coverage, 'coverage'), limitations: strings(value.limitations, 'limitations'),
        unresolvedLeads: strings(value.unresolvedLeads, 'unresolved leads'), stoppingReason: text(value.stoppingReason, 'stopping reason') }, entities: [], content: [], components: [] };
    } },
];
export const organizingResults: readonly ResultContract[] = organizingContent.map(content => ({ id: `postcode/${content.type}-answer@1`, requirements: [
  { kind: 'designated-answer', description: 'An explicit qualified answer for this organizing inquiry.' },
  { kind: 'content', type: content.type, description: content.meaning },
] }));
export const surveyContract = organizingResults[0]!;

const survey = {
  audience: 'agent-facing', domain: 'book', authority: 'book-organizer',
  registrations: ['architectural-survey', 'organizing-focus', 'node-characterization'],
  evaluations: ['architectural-survey', 'organizing-focus', 'node-characterization'],
  maintenance: { answers: 'required', dynamic: false }, resultContracts: [surveyContract.id],
  guidance: [
    organizingPrinciples,
    'Assess how much exploration was warranted, what you examined, what development it justifies and what remains open. Use eligible architectural evidence. Coverage, vocabulary, placements and earlier reports give leads only. Check what others actually accepted before describing their work.',
    'Before every evaluate check remaining.shared.calls, including this exchange. A nested investigation can take ten or more calls before control returns. Avoid calling back into a waiting inquiry. With ten or fewer shared calls prefer direct evidence, existing work and useful registrations. Leave expensive investigations as explicit leads. Reserve your last two calls for submitting qualified coverage and a possible repair.',
    'As useful, send progress in a separate exchange after receiving the material: {kind:"execution-report",report:{kind:"book-survey",territory:string,perspectives:[string],limitations:[string],acquisitions:[number]}}. Include at least one perspective. Use only numeric acquisition indices delivered in this execution. Use [] for acquisitions if none apply. Only independent registrations, reports, advice and completed nested work survive interruption. Publish one final book-survey-coverage item with body { coverage: string, limitations: [string], unresolvedLeads: [string], stoppingReason: string } and designate it as your answer.',
  ].join('\n'),
} as const;

export function organizingOperations(destinations: readonly string[]): ContributionOperationCatalog {
  return {
    'global-book-survey': { ...survey, destinations, id: 'global-book-survey', subject: 'project',
      method: `${methods.contributionDialog} postcode/global-book-survey@5`,
      objective: 'Survey the configured project. Develop a useful guide across pages, pursuing important gaps within the shared allowance. Explain what the project-wide exploration warrants.' },
    'local-book-survey': { ...survey, destinations, id: 'local-book-survey', subject: 'node',
      method: `${methods.contributionDialog} postcode/local-book-survey@5`,
      objective: 'Survey the architectural territory around this node and develop useful context wherever it leads. Start from its represented question even when no answer or global guide exists.' },
  };
}
