import { InvalidContribution } from './model.js';
import { list, record, text } from './catalog.js';
import type { ContentTypeContract } from './catalog.js';

/** Atomic organizing values. Qualification and support remain in the common item/use contracts. */
export const bookContentContracts: readonly ContentTypeContract[] = [
  { type: 'book-description', method: 'postcode/book-description@1', domain: 'book',
    meaning: 'Qualified name and meaning of a book object.',
    accept(body) {
      const value = record(body, ['name', 'description'], 'book description');
      return { body: { name: text(value.name, 'name'), description: text(value.description, 'description') }, entities: [], content: [], components: [] };
    } },
  { type: 'book-tag-assignment', method: 'postcode/book-tag-assignment@1', domain: 'book',
    meaning: 'One independently revisable assignment of an existing tag to a map node.',
    accept(body, resolve) {
      const value = record(body, ['tag'], 'tag assignment'), tag = resolve.bookObject(value.tag);
      if (tag.kind !== 'book-tag') throw new InvalidContribution('An assignment must reference a BookMapTag');
      return { body: { tag: tag.id }, entities: [], content: [], components: [] };
    } },
  { type: 'book-relationship-assertion', method: 'postcode/book-relationship-assertion@1', domain: 'book',
    meaning: 'A complete broader-than assertion: direction, perspectives and grounds revised as one unit.',
    accept(body, resolve) {
      const value = record(body, ['type', 'broader', 'narrower', 'perspectives', 'grounds'], 'relationship assertion');
      const broader = resolve.bookObject(value.broader), narrower = resolve.bookObject(value.narrower);
      if (value.type !== 'broader-than' || !['page-node', 'account-node'].includes(broader.kind) || !['page-node', 'account-node'].includes(narrower.kind) || broader.id === narrower.id) throw new InvalidContribution('A broader-than assertion requires two distinct nodes');
      const perspectives = list(value.perspectives, 'perspective').map(reference => {
        const tag = resolve.bookObject(reference);
        if (tag.kind !== 'book-tag') throw new InvalidContribution('A relationship perspective must reference a BookMapTag');
        return tag.id;
      });
      if (new Set(perspectives).size !== perspectives.length) throw new InvalidContribution('Duplicate relationship perspective');
      return { body: { type: 'broader-than', broader: broader.id, narrower: narrower.id, perspectives,
        grounds: text(value.grounds, 'relationship grounds') }, entities: [], content: [], components: [] };
    } },
];
