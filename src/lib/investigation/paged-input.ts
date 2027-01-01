/** Only a local transport codec can prepare a projection before paging.
 * The investigator interface receives individual dispatched pages. */
const encoders = new WeakMap<object, (material: unknown) => void>();

export function bindPageEncoder(conversation: object, prepare: (material: unknown) => void) {
  encoders.set(conversation, prepare);
  return () => encoders.delete(conversation);
}

export function pageEncoder(conversation: object) {
  return encoders.get(conversation);
}
