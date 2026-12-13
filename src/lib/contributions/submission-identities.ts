import { InvalidContribution } from './model.js';
import { list, record, text } from './catalog.js';

type Family = 'inquiry' | 'book-object';
type Dependency = { family: Family; key: string };
type Definition = Dependency & { requires: readonly Dependency[]; resolve: () => void };

function dependencies(family: Family, values: readonly unknown[]): Dependency[] {
  return values.flatMap(value => typeof value === 'string' ? [] : [{
    family, key: text(record(value, ['local'], 'local identity reference').local, 'local identity key'),
  }]);
}

/** Order only the identity definitions. All effects still belong to the enclosing pool commit. */
export class SubmissionIdentities {
  readonly #definitions = new Map<string, Definition>();

  inquiry(key: string, request: unknown, resolve: () => void) {
    const input = record(request, ['operation', 'subjects', 'parameters', 'resultContract'], 'inquiry registration');
    const books = list(input.subjects, 'inquiry subjects').flatMap(subject => {
      if (typeof subject !== 'object' || subject === null || !('kind' in subject) || subject.kind !== 'book-object') return [];
      return [record(subject, ['kind', 'object'], 'book subject').object];
    });
    this.#add({ family: 'inquiry', key, requires: dependencies('book-object', books), resolve });
  }

  book(key: string, object: Record<string, unknown>, resolve: () => void) {
    const requires = object.kind === 'page-node' || object.kind === 'account-node' ? dependencies('inquiry', [object.result])
      : object.kind === 'book-relationship' ? dependencies('book-object', list(object.endpoints, 'relationship endpoints')) : [];
    this.#add({ family: 'book-object', key, requires, resolve });
  }

  #add(definition: Definition) {
    const name = definition.family + ':' + definition.key;
    if (this.#definitions.has(name)) throw new InvalidContribution(`Duplicate ${definition.family} key in submission`);
    this.#definitions.set(name, definition);
  }

  resolve() {
    const ready: Definition[] = [], remaining = new Map<Definition, number>(), users = new Map<Definition, Definition[]>();
    for (const entry of this.#definitions.values()) {
      if (!entry.requires.length) ready.push(entry);
      else remaining.set(entry, entry.requires.length);
      for (const ref of entry.requires) {
        const source = this.#definitions.get(ref.family + ':' + ref.key);
        if (!source) throw new InvalidContribution(`Unknown local ${ref.family} reference: ${ref.key}`);
        const waiting = users.get(source);
        if (waiting) waiting.push(entry); else users.set(source, [entry]);
      }
    }
    for (const entry of ready) {
      entry.resolve();
      for (const user of users.get(entry) ?? []) {
        const count = remaining.get(user)! - 1;
        if (count === 0) ready.push(user);
        remaining.set(user, count);
      }
    }
    if (ready.length !== this.#definitions.size) throw new InvalidContribution('Circular inquiry or book-object identity references');
  }
}
