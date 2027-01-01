import { surveyContract } from '../src/lib/contributions/book-organizing.js';
import { bookAccountResults } from '../src/lib/contributions/book-accounts.js';
import type { ContributionOperationCatalog } from '../src/lib/contributions/operations.js';
import type { InvocationRequest } from '../src/lib/contributions/model.js';

const maintenance = { dynamic: false, answers: 'required' } as const;
const account = { audience: 'agent-facing', domain: 'book', authority: 'book-account', maintenance } as const;
export const operations: ContributionOperationCatalog = {
  'global-book-survey': { id: 'global-book-survey', audience: 'agent-facing', domain: 'book', subject: 'project', method: 'test/global@1',
    authority: 'book-organizer', registrations: ['architectural-survey', 'organizing-focus', 'node-characterization'],
    destinations: ['guide'], objective: 'Assess coverage of the project.', resultContracts: [surveyContract.id], maintenance },
  'local-book-survey': { id: 'local-book-survey', audience: 'agent-facing', domain: 'book', subject: 'node', method: 'test/local@1',
    authority: 'book-organizer', registrations: ['architectural-survey', 'organizing-focus', 'node-characterization'],
    destinations: ['guide'], objective: 'Assess coverage around one node.', resultContracts: [surveyContract.id], maintenance },
  guide: { id: 'guide', audience: 'human-facing', domain: 'architecture', subject: 'project', method: 'test/guide@1',
    objective: 'Explain isolation.', resultContracts: [null], maintenance },
  'architectural-survey': { ...account, id: 'architectural-survey', method: 'test/architecture@1', subject: 'architecture-set',
    domain: 'architecture', maintenance: { ...maintenance, dynamic: true }, objective: 'Investigate isolation.', resultContracts: [bookAccountResults[0]!.id] },
  'organizing-focus': { ...account, id: 'organizing-focus', identity: 'explicit', method: 'test/focus@1', subject: 'none',
    objective: 'Explain the organizing principle.', resultContracts: [bookAccountResults[1]!.id] },
  'node-characterization': { ...account, registrations: ['local-book-survey'], id: 'node-characterization', method: 'test/characterize@1', subject: 'node',
    objective: 'Place this page.', resultContracts: [bookAccountResults[2]!.id] },
};
export const project = { kind: 'scope', scope: 'configured-project' } as const;
export const request = (operation: string): InvocationRequest => ({ operation, subjects: [{ role: null, subject: project }],
  parameters: {}, context: [], resultContract: operations[operation]!.resultContracts![0]! });
