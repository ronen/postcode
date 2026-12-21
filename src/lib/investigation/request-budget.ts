import { untilAborted } from '../execution-wait.js';
import { performance } from 'node:perf_hooks';
import type { InvestigationBounds } from './bounds.js';

export interface RequestCeiling extends InvestigationBounds {
  /** Admission, evaluations (including reuse and refusal), tools and submissions. */
  readonly steps: number;
}

export const sharedCeiling: RequestCeiling = Object.freeze({
  milliseconds: 1_200_000, calls: 96, toolCalls: 384, characters: 6_000_000, steps: 768,
});

export type RequestSpending = {
  readonly spent: RequestCeiling;
  readonly stopped: keyof RequestCeiling | null;
};

export class SharedStop extends Error {
  constructor(readonly dimension: keyof RequestCeiling) {
    super('Shared request budget exhausted (' + dimension + ').');
  }
}

export function captureCeiling(value: RequestCeiling): RequestCeiling {
  for (const key of Object.keys(sharedCeiling) as (keyof RequestCeiling)[]) {
    if (!Number.isSafeInteger(value[key]) || value[key] < 1) throw new Error('Invalid shared request ceiling');
  }
  if (value.milliseconds > 2_147_483_647) throw new Error('Shared deadline exceeds timer range');
  return Object.freeze({ ...value });
}

/** One monotonic clock across every wait. Synchronous work stops at cooperative boundaries. */
export class RequestBudget {
  private readonly counts = { calls: 0, toolCalls: 0, characters: 0, steps: 1 };
  private readonly start = performance.now();
  private stop?: SharedStop;
  constructor(readonly ceiling: RequestCeiling) {}

  get elapsed() { return performance.now() - this.start; }
  get remaining(): RequestCeiling {
    const left = (key: keyof typeof this.counts) => Math.max(0, this.ceiling[key] - this.counts[key]);
    return { milliseconds: Math.max(0, this.ceiling.milliseconds - this.elapsed),
      calls: left('calls'), toolCalls: left('toolCalls'), characters: left('characters'), steps: left('steps') };
  }

  snapshot(): RequestSpending {
    return Object.freeze({ spent: Object.freeze({ ...this.counts, milliseconds: this.elapsed }), stopped: this.stop?.dimension ?? null });
  }

  exhaust(dimension: keyof RequestCeiling): never {
    this.stop ??= new SharedStop(dimension);
    throw this.stop;
  }

  check() {
    if (this.stop) throw this.stop;
    if (this.elapsed >= this.ceiling.milliseconds) this.exhaust('milliseconds');
    if (this.counts.characters > this.ceiling.characters) this.exhaust('characters');
  }

  /** Bound asynchronous participant selection, outside the dialog's own timer. */
  async wait<T>(action: () => Promise<T>, signal: AbortSignal): Promise<T> {
    this.check();
    const deadline = new AbortController();
    const timer = setTimeout(() => {
      this.stop ??= new SharedStop('milliseconds');
      deadline.abort(this.stop);
    }, Math.ceil(this.remaining.milliseconds));
    try { return await untilAborted(action, AbortSignal.any([signal, deadline.signal])); }
    finally { clearTimeout(timer); }
  }

  /** Check shared capacity before an individual guard, without charging work that might be refused. */
  require(key: keyof typeof this.counts, amount = 1) {
    this.check();
    if (this.counts[key] + amount > this.ceiling[key]) this.exhaust(key);
  }

  step() {
    this.require('steps');
    this.counts.steps++;
  }

  /** Commit both dimensions together, only once the whole event fits. */
  tool() {
    this.require('steps');
    this.require('toolCalls');
    this.counts.steps++;
    this.counts.toolCalls++;
  }

  dispatch(characters: number) {
    this.require('calls');
    this.require('characters', characters);
    this.counts.calls++;
    this.counts.characters += characters;
  }

  /** A reply that won the wait counts in full before checking the deadline and volume. */
  receive(characters: number) { this.counts.characters += characters; }
}
