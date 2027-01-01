import type { ContributionTool, DialogResponse } from './dialog.js';
import type { DiscoveryScope, DiscoveryPage } from './discovery.js';
import type { ContributionLedger } from './ledger.js';
import type { BookNodeId, EstablishmentAddress, Invocation, QueryResultId } from './model.js';
import { binding } from './assessment.js';

/** Optional orientation uses ordinary scoped acquisitions. Only the supplied
 * pages and values can establish receipts, even when the host knows more. */
export async function previewOrganization(ledger: ContributionLedger, invocation: Invocation,
  append: (tool: ContributionTool) => Promise<DialogResponse | null>) {
  const discover = async (scope: DiscoveryScope, limit: number) => {
    const page = await append({ kind: 'discovery', scope, limit });
    return page?.tool === 'contribution' ? (page.value as DiscoveryPage).entries : [];
  };
  const preview = (target: EstablishmentAddress) => append({ kind: 'assessment', target });
  const answers = (informand: QueryResultId) => preview({ informand, attribute: 'answers' });
  const { operation, subjects } = invocation.request;
  if (operation === 'local-book-survey') {
    const subject = subjects[0]!.subject;
    if (subject.kind !== 'book-object') throw new Error('Expected a Local Book Survey node');
    const endpoint = subject.object as BookNodeId;
    await answers(ledger.attribute(endpoint, 'tag-assignment').maintainer!);
    await preview({ informand: endpoint, attribute: 'tag-assignment' });
    await discover({ kind: 'relationships', endpoint }, 8);
    const global = ledger.questions('global-book-survey')[0];
    if (global) await answers(global.result);
  }
  const node = operation === 'node-characterization';
  if (node) await discover({ kind: 'tag-families' }, 8);
  for (const entry of await discover({ kind: 'questions', investigation: 'organizing-focus' }, 6)) {
    const brief = ledger.responsibilities(entry.question!.result).find(value => value.key.startsWith('brief-'));
    if (!brief) continue;
    if (node) await append({ kind: 'definition', ...binding(brief) });
    else await preview(binding(brief));
  }
  if (node) return;
  for (const entry of await discover({ kind: 'book-objects', objectKind: 'tags' }, 8)) {
    await preview({ informand: entry.identity, attribute: 'description' });
  }
}
