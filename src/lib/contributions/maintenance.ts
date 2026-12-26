import { freezeOwned } from '../immutable.js';
import type { Attribute } from './attributes.js';
import type { InvestigationContract } from './investigations.js';
import { addressKey, InvalidContribution, targetKey, UnauthorizedContribution } from './model.js';
import type { AssociationAddress, AssociationTarget, Declaration, QueryResultId } from './model.js';

/** One registration per subject and task. The policy may serve several tasks in one pass. */
export function methodOperation(kind: string, attribute: string): string {
  const task = attribute === 'dependency-occurrence' ? 'dependency'
    : attribute === 'artifact-placement' || attribute === 'group-documentation' ? 'group-containment' : attribute;
  return 'method/' + kind + '/' + task;
}

export function methodContract(id: string): InvestigationContract {
  return freezeOwned({ id, audience: 'agent-facing', domain: 'architecture', cardinality: 'one', subjects: ['entity'],
    parameters: {}, resultContracts: [null], maintenance: { answers: 'may-be-empty', dynamic: false } });
}

/** Check transitions from committed standing, never from an earlier row of the pool.
 * Method uses also need the exact host grant and finding checks in acceptance. */
export class StandingChanges {
  readonly #successors = new Set<string>();
  readonly #displaced = new Set<string>();

  constructor(
    private readonly definition: (target: AssociationTarget) => Attribute,
    private readonly prior: (address: AssociationAddress) => AssociationTarget,
    private readonly displacements: (address: AssociationAddress) => readonly (AssociationAddress | null)[],
    private readonly standing: (target: AssociationTarget) => readonly AssociationAddress[],
  ) {}

  preserves(address: AssociationAddress) { return !this.#displaced.has(addressKey(address)); }

  /** A historical target may accompany its current successor. Follow only
   * supersessions, including compatible moves. Withdrawals end that path. */
  #checkSuccessors(targets: readonly AssociationAddress[]) {
    const named = new Set(targets.map(addressKey)), seen = new Set<string>();
    const pending = [...targets];
    for (const address of pending) {
      const key = addressKey(address);
      if (seen.has(key)) continue;
      seen.add(key);
      const displacedBy = this.displacements(address);
      if (!displacedBy.length && !named.has(key)) {
        throw new InvalidContribution('Replacement must supersede the standing entry in the successor chain');
      }
      for (const successor of displacedBy) if (successor) pending.push(successor);
    }
  }

  check(change: Declaration, producer: QueryResultId | null) {
    let responsibility: QueryResultId | undefined;
    const authorized = (target: AssociationTarget) => {
      const attribute = this.definition(target);
      const policy = attribute.origin.kind === 'predefined' && attribute.origin.policy;
      // A provider batch has no agent invocation. Its exact authority is checked
      // independently on each method finding and each displaced use.
      const providerBatch = policy && producer === null;
      if (!attribute.maintainer || (!providerBatch && producer !== attribute.maintainer)) {
        throw new UnauthorizedContribution('Only the maintaining inquiry can change this attribute');
      }
      if (responsibility && responsibility !== attribute.maintainer) {
        throw new UnauthorizedContribution('One declaration cannot decide for different maintainers');
      }
      responsibility = attribute.maintainer;
      return attribute;
    };
    if (change.operation !== 'add') for (const address of change.displaces) {
      authorized(this.prior(address));
      const key = addressKey(address);
      if (this.#displaced.has(key)) throw new InvalidContribution('Conflicting dispositions for one entry');
      this.#displaced.add(key);
    }
    if (change.operation === 'withdraw') return;
    const destination = authorized(change.target);
    if (change.operation === 'supersede') this.#checkSuccessors(change.displaces);
    if (destination.type === 'collection') return;
    const key = targetKey(change.target);
    if (this.#successors.has(key)) throw new InvalidContribution('Competing entries for one concern');
    this.#successors.add(key);
    for (const current of this.standing(change.target)) {
      if (change.operation !== 'supersede' || !change.displaces.some(old => addressKey(old) === addressKey(current))) {
        throw new InvalidContribution('Replacement must supersede the standing entry');
      }
    }
  }
}
