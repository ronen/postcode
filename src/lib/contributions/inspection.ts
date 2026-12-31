import { identityReference, methods, recordId } from '../identity.js';
import type { ProgramRecordStore, RecordContext, RecordId } from '../records.js';
import { answerSupportIdentity } from './support-identity.js';
import { answerSupport } from './answer-support.js';
import type { AnswerSupport } from './answer-support.js';
import type { Attribute } from './attributes.js';
import type { ContributionLedger } from './ledger.js';
import { addressKey, itemKey } from './model.js';
import type { AssociationAddress, Invocation, ItemAddress } from './model.js';
import { designatedItems } from './outcomes.js';
import { availableSubject } from './subjects.js';
import type { ExactSubject } from './subjects.js';

/** Inspection is a fixed selection of exact content and explicit associated uses, not a new investigation. */
export interface ContributionInspection extends RecordContext {
  readonly kind: 'contribution-inspection-projection';
  readonly lens: 'inspect';
  readonly parameters: Readonly<Record<string, never>>;
  readonly subjects: readonly ExactSubject[];
  readonly mechanical: RecordId | null;
  /** Defining requests of directly selected inquiries, including unevaluated registrations. */
  readonly questions?: readonly Invocation[];
  readonly attributes: readonly Attribute[];
  readonly uses: readonly AssociationAddress[];
  readonly items: readonly ItemAddress[];
  readonly support: AnswerSupport;
  /** Investigations with concluded productions on these subjects; excludes registration-only inquiries. Implies neither delivery nor reliance. */
  readonly investigations: readonly Invocation[];
  readonly coverage: 'all-retained-associated-uses' | 'exact-selection';
}
export interface ContributionInspectionContent { readonly projection: ContributionInspection }
export function selectContributionInspection(store: ProgramRecordStore, ledger: ContributionLedger, subjects: readonly ExactSubject[], mechanical: RecordId | null = null): ContributionInspection {
  if (!subjects.length || subjects.some(subject => !availableSubject(ledger, subject))) throw new Error('Expected retained exact inspection subjects');
  const support = answerSupport(store, ledger), uses = new Map<string, AssociationAddress>(), items = new Map<string, ItemAddress>();
  const item = (address: ItemAddress) => { items.set(itemKey(address), address); support.item(address); };
  const use = (address: AssociationAddress) => { uses.set(addressKey(address), address); support.use(address); designatedItems(ledger, address).forEach(item); };
  const attributes = new Set<Attribute>();
  for (const subject of subjects) {
    // Client inspection has access to both Domains. Capture definitions even
    // when their last entry was withdrawn, or no entry was ever published.
    const definitions = subject.kind === 'entity' ? ledger.attributes(subject.entity, 'book')
      : subject.kind === 'book-object' ? ledger.attributes(subject.object, 'book')
      : subject.kind === 'result' ? ledger.attributes(subject.result, 'book')
      : subject.kind === 'investigram' ? ledger.definedBy(subject.investigram) : [];
    definitions.forEach(value => attributes.add(value));
    switch (subject.kind) {
      case 'result': ledger.designations(subject.result, 'all').forEach(entry => use(entry.address)); break;
      case 'book-object': ledger.associations({ kind: 'book-object', object: subject.object, role: 'any' }, 'all').forEach(entry => use(entry.address)); break;
      case 'entity': ledger.associations({ kind: 'entity', entity: subject.entity, role: 'any' }, 'all').forEach(entry => use(entry.address)); break;
      case 'content': item(subject.item); break;
      case 'designation': {
        uses.set(addressKey(subject.association), subject.association);
        support.use(subject.association);
        designatedItems(ledger, subject.association, subject.interpretation).forEach(item);
        const reading = ledger.association(subject.association).declaration.interpretations?.find(value => value.key === subject.interpretation);
        if (reading) {
          for (const key of reading.options) support.metadata({ investigram: subject.association.investigram, metadata: 'option', key });
          for (const key of reading.illustrations) support.metadata({ investigram: subject.association.investigram, metadata: 'illustration', key });
        }
        break;
      }
      case 'investigram': {
        const owner = ledger.investigram(subject.investigram);
        support.owner(owner.id);
        owner.items.forEach(value => item({ investigram: owner.id, item: value.key }));
        owner.declarations.forEach(value => value.operation === 'withdraw' ? support.change({ investigram: owner.id, declaration: value.key }) : use({ investigram: owner.id, declaration: value.key }));
        for (const [kind, entries] of [['option', owner.options], ['illustration', owner.illustrations]] as const) {
          entries.forEach(value => support.metadata({ investigram: owner.id, metadata: kind, key: value.key }));
        }
        break;
      }
    }
  }
  const questions = subjects.flatMap(subject => subject.kind === 'result' ? [ledger.invocation(ledger.result(subject.result).origin)] : []);
  const payload: Omit<ContributionInspection, 'id'> = store.capture({ kind: 'contribution-inspection-projection', session: ledger.session,
    method: ledger.maintained ? methods.maintenanceInspection : methods.contributionInspection, lens: 'inspect', parameters: {}, subjects, mechanical, ...(questions.length ? { questions } : {}), attributes: [...attributes], uses: [...uses.values()], items: [...items.values()],
    support: support.finish(), investigations: [...new Map(subjects.flatMap(subject => subject.kind === 'result' ? ledger.executionsOf(subject.result) : ledger.investigationsOf(subject)).map(invocation => [invocation.id, invocation])).values()],
    coverage: subjects.every(subject => subject.kind === 'entity') ? 'all-retained-associated-uses' : 'exact-selection' });
  // Immutable exact references identify selected content. Hash captured standing,
  // not operational input-exclusion metadata or literal source text rewritten as IDs.
  const ref = (id: RecordId | null) => identityReference(ledger.session, id);
  const address = <T extends { investigram: ItemAddress['investigram'] }>(value: T) => ({ ...value, investigram: ref(value.investigram) });
  const identity = { kind: payload.kind, method: payload.method, lens: payload.lens, parameters: payload.parameters,
    subjects: subjects.map(subject => subject.kind === 'result' ? { ...subject, result: ref(subject.result) } : subject.kind === 'book-object' ? { ...subject, object: ref(subject.object) } : subject.kind === 'entity' ? { ...subject, entity: ref(subject.entity) }
      : subject.kind === 'investigram' ? { ...subject, investigram: ref(subject.investigram) }
        : subject.kind === 'content' ? { ...subject, item: address(subject.item) } : { ...subject, association: address(subject.association) }),
    attributes: payload.attributes.map(value => value.maintainer ? [ref(value.informand), value.key, ref(value.maintainer)] : [ref(value.informand), value.key]),
    mechanical: ref(mechanical), uses: payload.uses.map(address), items: payload.items.map(address),
    support: answerSupportIdentity(ledger.session, payload.support), investigations: payload.investigations.map(value => ref(value.id)), coverage: payload.coverage };
  const answer = { ...payload, id: recordId(ledger.session, payload.kind, [identityReference(ledger.session, ledger.session), identity]) };
  store.put([answer]);
  return store.get(answer.id) as ContributionInspection;
}
export function resolveContributionInspection(store: Pick<ProgramRecordStore, 'get'>, projection: ContributionInspection): ContributionInspectionContent {
  const retained = store.get(projection.id);
  if (retained.kind !== 'contribution-inspection-projection') throw new Error('Expected a retained contribution inspection');
  return { projection: retained };
}
