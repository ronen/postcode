import { InvalidContribution, UnauthorizedContribution, itemKey } from './model.js';
import type { Investigram, ItemAddress, PartialRetention, Production, ProductionFailure, SubmissionProblem } from './model.js';
import type { ContributionLedger } from './ledger.js';
import type { ProductionHandle } from './production.js';

/** Issued only after validation and authorization of the entire pool. */
export class SubmissionShortfall extends InvalidContribution {
  constructor(readonly problems: readonly SubmissionProblem[],
    readonly retain: (submission: number, failure: ProductionFailure) => readonly Production[]) {
    super(problems.map(problem => problem.reason).join(' '));
  }
}

/** Displacement and establishment never run here. Remove dependents of every excluded item. */
export function closedContent(owners: readonly Investigram[], limitation: (owner: Investigram, item: Investigram['items'][number]) => string | undefined,
  references: ReadonlyMap<string, readonly ItemAddress[]>) {
  const dependents = new Map<string, ItemAddress[]>(), excluded = new Map<string, PartialRetention['excluded'][number]>();
  const exclude = (address: ItemAddress, reason: string) => excluded.set(itemKey(address), { address, reason });
  for (const owner of owners) for (const item of owner.items) {
    const address = { investigram: owner.id, item: item.key }, reason = limitation(owner, item);
    if (reason) exclude(address, reason);
    for (const ref of [...item.support, ...item.dependencies, ...(references.get(itemKey(address)) ?? [])]) {
      const key = itemKey(ref), users = dependents.get(key);
      if (users) users.push(address); else dependents.set(key, [address]);
    }
  }
  for (const { address } of excluded.values()) for (const user of dependents.get(itemKey(address)) ?? []) {
    if (!excluded.has(itemKey(user))) exclude(user, 'Depends on excluded content: ' + itemKey(address));
  }
  return { owners: owners.flatMap(owner => {
    const items = owner.items.filter(item => !excluded.has(itemKey({ investigram: owner.id, item: item.key })));
    return items.length ? [{ ...owner, items, declarations: [], options: [], illustrations: [], inconsistencies: [] }] : [];
  }), excluded: [...excluded.values()] };
}

/** One bounded repair conversation. A successful interim commit consumes all earlier candidates. */
export class SubmissionRepairs {
  readonly problems: string[] = [];
  constructor(readonly limit: number) {
    if (!Number.isSafeInteger(limit) || limit < 0) throw new Error('Invalid submission repair budget');
  }
  get exhausted() { return this.problems.length > this.limit; }
  #count = 0;
  #eligible: { rejection: SubmissionShortfall; submission: number } | undefined;

  accepted() { this.#count++; this.#eligible = undefined; }

  reject(error: InvalidContribution): Extract<ProductionFailure, { kind: 'contract-shortfall' | 'invalid-submission' }> {
    this.#count++;
    this.problems.push(error.message);
    if (error instanceof SubmissionShortfall) {
      this.#eligible = { rejection: error, submission: this.#count };
      return { kind: 'contract-shortfall', problems: error.problems };
    }
    return { kind: 'invalid-submission', problems: [...this.problems], ...(error instanceof UnauthorizedContribution ? { category: 'authority' as const } : {}) };
  }

  get eligible() { return this.#eligible !== undefined; }

  finish(ledger: ContributionLedger, handle: ProductionHandle, failure: ProductionFailure, reason: string = failure.kind): Production {
    if (this.#eligible) {
      const { rejection, submission } = this.#eligible;
      const production = rejection.retain(submission, failure).find(p => p.id === handle.id);
      if (!production) throw new Error('Requested production is absent from the retained submission');
      return production;
    }
    return ledger.abandon(handle, reason, failure);
  }
}
