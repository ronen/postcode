import { entryReceipts, missingSelection } from './entry-receipts.js';
import { replaced } from './settlement.js';
import type { Attribution } from './assessment.js';
import { list, record, text } from './catalog.js';
import type { ProductionHandle } from './production.js';
import type { RecordId } from '../records.js';
import { addressKey, itemKey, InvalidContribution } from './model.js';
import type { AssociationAddress, ContentItem, Declaration, Investigram, ItemAddress, QueryResultId, RejectedCitation, SubmissionProblem } from './model.js';

export function attributionKey(target: Attribution['target']) {
  return 'item' in target ? itemKey(target) : 'grounds ' + addressKey(target);
}

/** A replacement changes only the attribution at a reviewed address. The
 * immutable item or declaration still records its original citations. */
function changes(input: unknown, itemRef: (value: unknown) => ItemAddress, resolves: (id: RecordId) => boolean) {
  const result = new Map<string, Attribution>();
  if (input === undefined) return result;
  for (const value of list(input, 'citation replacements')) {
    const raw = record(value, ['target', 'support', 'evidence'], 'citation replacement');
    const ref = record(raw.target, ['investigram', 'item', 'declaration'], 'citation target');
    const investigram = text(ref.investigram, 'investigram') as ItemAddress['investigram'];
    if (('item' in ref) === ('declaration' in ref)) throw new InvalidContribution('Expected an item or entry grounds');
    const target = 'item' in ref ? { investigram, item: text(ref.item, 'item') } : { investigram, declaration: text(ref.declaration, 'entry') };
    const support = list(raw.support, 'cited items').map(itemRef);
    const evidence = list(raw.evidence, 'program evidence').map(value => {
      const id = text(value, 'record') as RecordId;
      if (!resolves(id)) throw new InvalidContribution('Unknown program evidence reference');
      return id;
    });
    if (result.has(attributionKey(target))) throw new InvalidContribution('Duplicate citation replacement');
    result.set(attributionKey(target), { target, support, evidence });
  }
  return result;
}

/** Check all new content, including partial retention candidates. Only the
 * selected judgments and their local citation closure carry forward. */
export function validateAssessmentEvidence(handle: ProductionHandle, inquiry: QueryResultId, selected: readonly AssociationAddress[],
  owners: readonly Investigram[], replacements: unknown, itemRef: (value: unknown) => ItemAddress,
  resolves: (id: RecordId) => boolean, declared: (address: AssociationAddress) => Declaration, survives: (entry: AssociationAddress) => boolean,
  problems: SubmissionProblem[], withheld: Map<string, string>): Attribution[] {
  const ledger = handle.ledger;
  const gap = (reason: string, rejectedCitation?: RejectedCitation) =>
    problems.push({ kind: 'coverage', result: inquiry, reason, ...(rejectedCitation ? { rejectedCitation } : {}) });
  const evidence = new Set(handle.evidence);
  const received = new Set<string>();
  const deliveries = handle.deliveries, earlier = replaced(deliveries);
  const supporting = deliveries.filter((delivery, index) => !earlier.has(index) && delivery.purposes.includes('support'));
  const entries = entryReceipts(supporting);
  for (const delivery of supporting) {
    if (delivery.kind === 'item' && delivery.route && delivery.coverage === 'complete' && !delivery.component) {
      received.add(itemKey(delivery.item));
    }
  }
  const own = new Set(selected.map(addressKey));
  const requireEntry = (address: AssociationAddress) => {
    const local = own.has(addressKey(address));
    if (!survives(address)) {
      problems.push({ kind: 'coverage', result: inquiry, missing: { kind: 'entry', entry: address },
        reason: 'Current reference requires an eligible standing entry on the resulting assessment' });
      return;
    }
    if (local) return;
    if (!entries.has(addressKey(address))) {
      problems.push({ kind: 'coverage', result: inquiry, missing: { kind: 'entry', entry: address },
        reason: `Acquire standing entry ${JSON.stringify(address.declaration)} as eligible support.` });
      return;
    }
    if (ledger.association(address).declaration.target.kind !== 'result') return;
    const missing = missingSelection(entries, address, entry => ledger.association(entry).declaration);
    if (!missing) return;
    const entry = JSON.stringify(missing.entry.declaration);
    const reason = missing.kind === 'member'
      ? `Adopting the whole answer requires the complete item ${JSON.stringify(missing.item.item)} through entry ${entry} as support. An excerpt is insufficient. If the member cannot fit in one response, the answer cannot be adopted whole.`
      : missing.interpretation !== undefined
        ? `To adopt the whole answer, acquire interpretation ${JSON.stringify(missing.interpretation)} of entry ${entry} and its members as support.`
        : `To adopt the whole answer, acquire nested entry ${entry} and its members as support.`;
    problems.push({ kind: 'coverage', result: inquiry, reason, missing });
  };
  const prior = new Map(ledger.assessment(inquiry)?.citations.map(value => [attributionKey(value.target), value]));
  const edits = changes(replacements, itemRef, resolves);
  const current = new Map<string, Attribution>(), submitted = new Map<string, Attribution>();
  const include = (target: Attribution['target'], source: Pick<ContentItem, 'support' | 'evidence'>) => {
    submitted.set(attributionKey(target), { target, evidence: source.evidence, support: source.support });
  };
  for (const owner of owners) {
    for (const item of owner.items) {
      include({ investigram: owner.id, item: item.key }, item);
      for (const dependency of item.associationDependencies) requireEntry(dependency.association);
    }
    for (const change of owner.declarations) if (change.grounds) {
      include({ investigram: owner.id, declaration: change.key }, change.grounds);
    }
  }

  const reaffirm = (target: Attribution['target']) => {
    const id = attributionKey(target);
    if (current.has(id)) return;
    let source = submitted.get(id) ?? prior.get(id);
    // Only an explicit selection can bring back an earlier, unassessed item.
    // Recheck its original attribution unless the investigator replaces it.
    if (!source && 'item' in target) {
      const earlier = ledger.earlierItem(inquiry, target);
      if (earlier) source = { target, support: earlier.support, evidence: earlier.evidence };
    }
    if (!source) {
      if (!received.has(id)) problems.push({ kind: 'coverage', result: inquiry,
        missing: 'item' in target ? { kind: 'external-item', item: target } : { kind: 'entry', entry: target },
        reason: 'item' in target ? 'Acquire the selected external item as evidence through a supporting entry or member.'
          : 'Acquire the selected entry grounds as evidence.' });
      return;
    }
    const value = edits.get(id) ?? source;
    if (!submitted.has(id)) {
      edits.delete(id);
      if ('item' in target) for (const dependency of ledger.item(target).associationDependencies) requireEntry(dependency.association);
    }
    current.set(id, value);
    for (const citation of value.support) if (submitted.has(itemKey(citation)) || prior.has(itemKey(citation))) reaffirm(citation);
  };
  for (const address of selected) {
    const declaration = declared(address);
    if (declaration.operation === 'withdraw') throw new InvalidContribution('Cannot assess a withdrawal as standing');
    if (declaration.grounds) reaffirm(address);
    for (const member of declaration.members) {
      if (member.kind === 'association') requireEntry(member.association);
      else reaffirm(member.item);
    }
  }
  if (edits.size) throw new InvalidContribution('Replace citations only on prior items or grounds still used in the resulting assessment. Omit unused targets after withdrawal or supersession. Cite new material directly on its items and grounds.');

  const localKeys = new Map(owners.map(owner => [owner.id, owner.key]));
  const checking = new Set<string>(), checked = new Set<string>();
  const check = (id: string, source: Attribution) => {
    if (checked.has(id)) return;
    if (checking.has(id)) throw new InvalidContribution('Circular local citations cannot supply evidence');
    checking.add(id);
    const missing = (reason: string, rejectedCitation?: RejectedCitation) => {
      if ('item' in source.target) withheld.set(id, reason);
      gap(reason, rejectedCitation);
    };
    // Proposed owners have no retained handles. Identify them by submission-local key.
    const key = localKeys.get(source.target.investigram);
    const target = key === undefined ? source.target : { ...source.target, investigram: { local: key } };
    for (const record of source.evidence) if (!evidence.has(record)) {
      missing('Reacquire cited program evidence.', { record, target });
    }
    for (const citation of source.support) {
      const ref = itemKey(citation), local = current.get(ref) ?? submitted.get(ref);
      if (local) {
        check(ref, local);
        if (!submitted.has(ref)) withheld.set(id, 'Requires an unpublished reaffirmation');
      } else if (!received.has(ref)) {
        missing('Acquire cited material as eligible evidence through a supporting entry or member. Otherwise remove only the rejected citation at the indicated target and justify that judgment independently. A direct item lookup or guidance cannot supply support.',
          { citedItem: citation, target });
      }
    }
    checking.delete(id);
    checked.add(id);
  };
  for (const [id, value] of current) check(id, value);
  for (const [id, value] of submitted) check(id, value);
  return [...current.values()];
}
