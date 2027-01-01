import { canonical, recordId } from '../identity.js';
import type { RecordId } from '../records.js';
import type { Informand } from './attributes.js';
import { record, text } from './catalog.js';
import type { ContributionLedger } from './ledger.js';
import { addressKey, InvalidAcquisition, InvalidContribution, UnauthorizedContribution, UnknownReference } from './model.js';
import type { AssociationAddress, BookObjectId, EntityId, InvestigationDomain, Investigram, InvestigramId, ItemAddress, ProductionId, QueryResultId } from './model.js';

/** A bare ID is always an Entity. Other kinds designate retained identities, never a current lookup. */
export type Referent = EntityId
  | { readonly kind: 'inquiry'; readonly result: QueryResultId }
  | { readonly kind: 'book-object'; readonly object: BookObjectId }
  | { readonly kind: 'attribute'; readonly informand: Informand; readonly attribute: string }
  | { readonly kind: 'assessment'; readonly inquiry: QueryResultId; readonly assessment: RecordId }
  | { readonly kind: 'outcome'; readonly production: ProductionId }
  | { readonly kind: 'execution-report'; readonly report: RecordId }
  | { readonly kind: 'registration'; readonly registration: RecordId }
  | { readonly kind: 'investigram'; readonly investigram: InvestigramId }
  | { readonly kind: 'entry'; readonly association: AssociationAddress }
  | { readonly kind: 'designation'; readonly association: AssociationAddress; readonly interpretation?: string }
  | { readonly kind: 'content'; readonly item: ItemAddress; readonly component: string | null };

export interface ReferenceMatch {
  readonly investigram: InvestigramId;
  readonly item: string | null;
  readonly target: Referent;
}

/** Resolve without acquiring the target. Keep the same kind and access checks in both directions. */
export function retainedReferent(ledger: ContributionLedger, value: unknown, domain: InvestigationDomain): Referent {
  const allowed = (required: InvestigationDomain) => {
    if (domain === 'architecture' && required === 'book') throw new UnauthorizedContribution('Restricted referent');
  };
  const fields = (...keys: string[]) => record(value, ['kind', ...keys], 'referent');
  try {
    if (typeof value === 'string') return ledger.entity(value as EntityId).id;
    const kind = value && typeof value === 'object' && 'kind' in value ? value.kind : null;
    switch (kind) {
      case 'inquiry': {
        const result = ledger.result(text(fields('result').result, 'inquiry') as QueryResultId);
        allowed(ledger.invocation(result.origin).domain);
        return { kind, result: result.id };
      }
      case 'book-object': {
        allowed('book');
        return { kind, object: ledger.bookObject(text(fields('object').object, 'book object') as BookObjectId).id };
      }
      case 'assessment': {
        const raw = fields('inquiry', 'assessment');
        const inquiry = text(raw.inquiry, 'inquiry') as QueryResultId;
        allowed(ledger.invocation(ledger.result(inquiry).origin).domain);
        const assessment = ledger.assessments(inquiry).find(value => value.id === raw.assessment);
        if (!assessment) throw new InvalidContribution('Unknown assessment for inquiry');
        return { kind, inquiry, assessment: assessment.id };
      }
      case 'outcome': {
        const production = ledger.production(text(fields('production').production, 'production') as ProductionId);
        if (!production.invocation || production.concluded === null) throw new InvalidContribution('Expected a concluded inquiry execution');
        allowed(ledger.invocation(production.invocation).domain);
        return { kind, production: production.id };
      }
      case 'execution-report': {
        const report = text(fields('report').report, 'execution report') as RecordId;
        if (!ledger.executionReport(domain, report)) throw new InvalidContribution('Execution report unavailable');
        return { kind, report };
      }
      case 'registration': {
        const registration = text(fields('registration').registration, 'registration') as RecordId;
        allowed(ledger.registration({ registration }).domain);
        return { kind, registration };
      }
      case 'attribute': {
        const raw = fields('informand', 'attribute');
        const attribute = ledger.attribute(text(raw.informand, 'informand') as Informand, text(raw.attribute, 'attribute'));
        allowed(attribute.domain);
        return { kind, informand: attribute.informand, attribute: attribute.key };
      }
      case 'investigram': {
        const owner = ledger.investigram(text(fields('investigram').investigram, 'investigram') as InvestigramId);
        allowed(owner.domain);
        return { kind, investigram: owner.id };
      }
      case 'designation': case 'entry': {
        const ref = kind === 'designation' ? fields('association', 'interpretation') : fields('association');
        const raw = record(ref.association, ['investigram', 'declaration'], 'entry');
        const entry = ledger.association({ investigram: text(raw.investigram, 'investigram') as InvestigramId,
          declaration: text(raw.declaration, 'declaration') });
        allowed(entry.declaration.domain);
        if ((kind === 'designation') !== (entry.declaration.target.kind === 'result')) throw new InvalidContribution('Wrong entry kind');
        if (kind === 'designation' && ref.interpretation !== undefined) {
          const interpretation = text(ref.interpretation, 'interpretation');
          if (!entry.declaration.interpretations?.some(value => value.key === interpretation)) throw new InvalidContribution('Unknown interpretation');
          return { kind, association: entry.address, interpretation };
        }
        return { kind, association: entry.address };
      }
      case 'content': {
        const selection = fields('item', 'component');
        const raw = record(selection.item, ['investigram', 'item'], 'item');
        const item = { investigram: text(raw.investigram, 'investigram') as InvestigramId, item: text(raw.item, 'item') };
        const selected = ledger.item(item);
        allowed(selected.domain);
        const component = selection.component == null ? null : text(selection.component, 'component');
        if (component !== null && !selected.components.includes(component)) throw new InvalidContribution('Unknown component');
        return { kind, item, component };
      }
      default: throw new InvalidContribution('Unknown referent kind');
    }
  } catch (error) {
    if (error instanceof UnknownReference) throw new InvalidContribution('Unknown retained referent');
    throw error;
  }
}

type Scope = 'exact' | 'inclusive';
interface Population {
  readonly target: Referent;
  readonly scope: Scope;
  readonly domain: InvestigationDomain;
  readonly capturedAt: number;
  readonly matches: readonly ReferenceMatch[];
  readonly withheld: number;
}
export interface ReferencePage extends Population {
  readonly offset: number;
  readonly total: number;
  readonly next: string | null;
}

/** Index explicit mentions only. Structural expansion belongs to the selected
 * historical entry and cannot follow evidence, citations or other mentions. */
export class ReferenceIndex {
  readonly #matches = new Map<string, ReferenceMatch[]>();
  readonly #pages = new Map<string, Population>();

  retain(owner: Investigram) {
    const add = (item: string | null, target: Referent) => {
      const key = canonical(target);
      const matches = this.#matches.get(key) ?? [];
      matches.push({ investigram: owner.id, item, target });
      this.#matches.set(key, matches);
    };
    for (const target of owner.referents) add(null, target);
    for (const item of owner.items) for (const target of item.referents) add(item.key, target);
  }

  #select(ledger: ContributionLedger, target: Referent, scope: Scope, domain: InvestigationDomain): Population {
    const targets = new Set([canonical(target)]);
    if (scope === 'inclusive') {
      if (typeof target === 'string' || (target.kind !== 'entry' && target.kind !== 'designation')) {
        throw new InvalidAcquisition('Inclusive discovery requires an entry or answer');
      }
      const pending = [target.association], seen = new Set<string>();
      for (const address of pending) {
        if (seen.has(addressKey(address))) continue;
        seen.add(addressKey(address));
        const { declaration } = ledger.association(address);
        const selection = address === target.association && target.kind === 'designation' ? target.interpretation : undefined;
        if (selection === undefined) targets.add(canonical({ kind: declaration.target.kind === 'result' ? 'designation' : 'entry', association: address }));
        for (const reading of declaration.interpretations ?? []) if (selection === undefined || reading.key === selection) {
          targets.add(canonical({ kind: 'designation', association: address, interpretation: reading.key }));
        }
        const members = selection === undefined ? declaration.members : declaration.interpretations!.find(value => value.key === selection)!.members;
        for (const member of members) {
          if (member.kind === 'association') pending.push(member.association);
          else for (const component of [null, ...ledger.item(member.item).components]) {
            targets.add(canonical({ kind: 'content', item: member.item, component }));
          }
        }
      }
    }
    const matches: ReferenceMatch[] = [];
    let withheld = 0;
    for (const key of targets) for (const match of this.#matches.get(key) ?? []) {
      const source = match.item === null ? ledger.investigram(match.investigram) : ledger.item({ investigram: match.investigram, item: match.item });
      if (domain === 'architecture' && source.domain === 'book') withheld++;
      else matches.push(match);
    }
    return ledger.capture({ target, scope, domain, capturedAt: ledger.position, matches, withheld });
  }

  page(ledger: ContributionLedger, input: Referent, domain: InvestigationDomain, scope: Scope,
    options: { limit?: number; continuation?: string }): ReferencePage {
    const limit = options.limit ?? 100;
    if (!['exact', 'inclusive'].includes(scope) || !Number.isSafeInteger(limit) || limit < 1 || limit > 1000) {
      throw new InvalidAcquisition('Invalid reference search');
    }
    let target: Referent;
    try { target = retainedReferent(ledger, input, domain); }
    catch (error) {
      if (error instanceof InvalidContribution) throw new InvalidAcquisition('Unavailable referent');
      throw error;
    }
    let population: Population, id: string, offset = 0;
    if (options.continuation !== undefined) {
      const cursor = /^(.*)@(\d+)$/.exec(options.continuation);
      id = cursor?.[1] ?? '';
      offset = Number(cursor?.[2]);
      const prior = this.#pages.get(id);
      if (!prior || prior.domain !== domain || prior.scope !== scope || canonical(prior.target) !== canonical(target)
        || !Number.isSafeInteger(offset) || offset >= prior.matches.length) throw new InvalidAcquisition('Invalid reference continuation');
      population = prior;
    } else {
      population = this.#select(ledger, target, scope, domain);
      id = recordId(ledger.session, 'reference-population', [domain, scope, target, ledger.position]);
      if (population.matches.length > limit) this.#pages.set(id, population);
    }
    const total = population.matches.length, end = offset + limit;
    return ledger.capture({ ...population, matches: population.matches.slice(offset, end), offset, total, next: end < total ? id + '@' + end : null });
  }
}
