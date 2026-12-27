import { addressKey, InvalidContribution } from './model.js';
import { list, record, text } from './catalog.js';
import type { ContentTypeContract, ReferenceResolver } from './catalog.js';

function tagSelection(raw: unknown, resolve: ReferenceResolver) {
  const value = record(raw, ['tag', 'definitions'], 'tag selection'), tag = resolve.bookObject(value.tag);
  if (tag.kind !== 'book-tag') throw new InvalidContribution('A tag selection requires a BookMapTag');
  const definitions = list(value.definitions, 'selected tag definitions').map(ref => resolve.dependency(ref,
    { kind: 'book-object', object: tag.id, role: 'description' }, 'Reconsider this use when a selected tag definition changes.'));
  if (!definitions.length) throw new InvalidContribution('Select at least one exact definition for each tag');
  if (new Set(definitions.map(addressKey)).size !== definitions.length) throw new InvalidContribution('Duplicate selected tag definition');
  return { tag: tag.id, definitions };
}

/** Atomic organizing values. Qualification and support remain in the common item/use contracts. */
const descriptionsAndAssignments: readonly ContentTypeContract[] = [
  { type: 'book-description', method: 'postcode/book-description@1', domain: 'book',
    meaning: 'Qualified name and meaning of a book object.',
    accept(body) {
      const value = record(body, ['name', 'description'], 'book description');
      return { body: { name: text(value.name, 'name'), description: text(value.description, 'description') }, entities: [], content: [], components: [] };
    } },
  { type: 'book-tag-assignment', method: 'postcode/book-tag-assignment@2', domain: 'book',
    meaning: 'One independently revisable assignment of an existing tag to a map node.',
    accept(body, resolve) {
      return { body: tagSelection(body, resolve), entities: [], content: [], components: [] };
    } },
];
function linkContract(whole: boolean): ContentTypeContract {
  return { type: 'book-relationship-assertion', method: whole ? 'postcode/book-relationship-assertion@3' : 'postcode/book-relationship-assertion@2', domain: 'book',
    meaning: 'A complete broader-than assertion: direction, perspectives and grounds revised as one unit.',
    accept(body, resolve) {
      const value = record(body, ['type', 'broader', 'narrower', 'perspectives', 'grounds', ...(whole ? ['description', 'label'] : [])], 'relationship assertion');
      const broader = resolve.bookObject(value.broader), narrower = resolve.bookObject(value.narrower);
      if (value.type !== 'broader-than' || !['page-node', 'account-node'].includes(broader.kind) || !['page-node', 'account-node'].includes(narrower.kind) || broader.id === narrower.id) throw new InvalidContribution('A broader-than assertion requires two distinct nodes');
      const perspectives = list(value.perspectives, 'perspective').map(reference => tagSelection(reference, resolve));
      if (new Set(perspectives.map(entry => entry.tag)).size !== perspectives.length) throw new InvalidContribution('Duplicate relationship perspective');
      return { body: { type: 'broader-than', broader: broader.id, narrower: narrower.id, perspectives,
        ...(value.description === undefined ? {} : { description: text(value.description, 'link description') }),
        ...(value.label === undefined ? {} : { label: text(value.label, 'link label') }),
        grounds: text(value.grounds, 'relationship grounds') }, entities: [], content: [], components: [] };
    } };
}

export const bookContentContracts = [...descriptionsAndAssignments, linkContract(false)];
export const maintainedBookContent = [...descriptionsAndAssignments, linkContract(true)];
