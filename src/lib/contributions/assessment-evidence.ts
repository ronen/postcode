import type { Assessment } from './assessment.js';
import type { ProductionHandle } from './production.js';
import { addressKey, itemKey, InvalidContribution } from './model.js';
import type { AssociationAddress, ContentItem, Declaration, Grounds, Investigram, SubmissionProblem } from './model.js';

/** Recheck both new and confirmed judgments. Merely seeing a source during
 * review or receiving the text of a citation cannot substantiate a claim. */
export function validateAssessmentEvidence(handle: ProductionHandle, assessment: Assessment, owners: readonly Investigram[],
  declared: (address: AssociationAddress) => Declaration, survives: (entry: AssociationAddress) => boolean,
  problems: SubmissionProblem[], withheld: Map<string, string>) {
  const ledger = handle.ledger;
  const gap = (reason: string) => problems.push({ kind: 'coverage', result: assessment.inquiry, reason });
  const evidence = new Set(handle.evidence);
  const entries = new Set<string>(), received = new Set<string>();
  for (const delivery of handle.deliveries) {
    if (!delivery.purposes.includes('support')) continue;
    if (delivery.kind === 'association') entries.add(addressKey(delivery.association));
    if (delivery.kind === 'item' && delivery.route && delivery.coverage === 'complete' && !delivery.component) {
      received.add(itemKey(delivery.item));
    }
  }
  const local = new Map<string, ContentItem>();
  const sources = new Map<string, Grounds | Pick<ContentItem, 'support' | 'evidence'>>();
  for (const owner of owners) {
    for (const item of owner.items) local.set(itemKey({ investigram: owner.id, item: item.key }), item);
    for (const change of owner.declarations) if (change.grounds) {
      sources.set('grounds ' + addressKey({ investigram: owner.id, declaration: change.key }), change.grounds);
    }
  }
  const selected = assessment.values.flatMap(value => value.entries);
  const own = new Set(selected.map(addressKey));
  const requireEntry = (address: AssociationAddress) => {
    if (!survives(address) || (!own.has(addressKey(address)) && !entries.has(addressKey(address)))) {
      gap('Current reference requires an eligible standing entry on the resulting assessment');
    }
  };
  for (const address of selected) {
    const declaration = declared(address);
    if (declaration.operation === 'withdraw') throw new InvalidContribution('Cannot assess a withdrawal as standing');
    if (declaration.grounds) sources.set('grounds ' + addressKey(address), declaration.grounds);
    for (const member of declaration.members) {
      if (member.kind === 'association') { requireEntry(member.association); continue; }
      const key = itemKey(member.item);
      if (local.has(key)) continue;
      const producer = ledger.production(ledger.investigram(member.item.investigram).production);
      if (producer.invocation && ledger.invocation(producer.invocation).result === assessment.inquiry) {
        local.set(key, ledger.item(member.item));
      } else if (!received.has(key)) gap('Acquire the selected external item as evidence');
    }
  }

  for (const [key, item] of local) {
    sources.set(key, item);
    for (const dependency of item.associationDependencies) requireEntry(dependency.association);
  }
  const checking = new Set<string>(), checked = new Set<string>();
  const check = (key: string) => {
    if (checked.has(key)) return;
    if (checking.has(key)) throw new InvalidContribution('Circular local citations cannot supply evidence');
    checking.add(key);
    const source = sources.get(key)!;
    const missing = (reason: string) => {
      // An unsupported citation cannot survive through partial retention.
      if (local.has(key)) withheld.set(key, reason);
      gap(reason);
    };
    for (const id of source.evidence) if (!evidence.has(id)) missing('Reacquire cited program evidence');
    for (const citation of source.support) {
      const ref = itemKey(citation);
      if (local.has(ref)) check(ref);
      else if (!received.has(ref)) missing('Acquire cited material as eligible evidence in this execution');
    }
    checking.delete(key);
    checked.add(key);
  };
  for (const key of sources.keys()) check(key);
}
