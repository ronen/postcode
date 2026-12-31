/** A review can split inside a reference or a literal. Keep offsets in the
 * original JSON for receipts, continuations and charging. Project the same
 * prefix on the wire, completing an alias only when its source is complete.
 * Never search prose for strings that resemble references. */
export function reviewProjection(material: unknown, encoded: unknown, aliases: ReadonlyMap<string, string>,
  handle: (reference: string) => string) {
  const spans: { start: number; end: number; replacement: string }[] = [];
  const body = JSON.stringify(material);
  let position = 0;
  function emit(source: string, wire: string) {
    const start = position;
    position += source.length;
    if (source !== wire) spans.push({ start, end: position, replacement: wire });
  }
  function visit(source: unknown, wire: unknown) {
    if (!source || typeof source !== 'object' || !wire || typeof wire !== 'object') {
      emit(JSON.stringify(source), JSON.stringify(wire));
      return;
    }
    position++;
    const array = Array.isArray(source);
    let comma = false;
    for (const [key, child] of Object.entries(source)) {
      const other = wire as Record<string, unknown>;
      const name = Object.hasOwn(other, key) ? key : key === 'association' ? 'entry'
        : key === 'associationDependencies' ? 'entryDependencies' : key;
      const prefix = (comma ? ',' : '') + (array ? '' : JSON.stringify(key) + ':');
      if (!Object.hasOwn(other, name)) {
        // Private predefined policy is omitted after its public contract.
        if (key !== 'policy' || !comma) throw new Error('Unexpected omitted review field');
        emit(prefix + JSON.stringify(child), '');
        continue;
      }
      emit(prefix, (comma ? ',' : '') + (array ? '' : JSON.stringify(name) + ':'));
      visit(child, other[name]);
      comma = true;
    }
    position++;
  }
  visit(JSON.parse(body), JSON.parse(JSON.stringify(encoded)));
  if (position !== body.length) throw new Error('Review projection length mismatch');
  let cursor = 0;
  return (offset: number, next: number | null) => {
    const end = next ?? body.length;
    let text = '', start = offset;
    while (cursor < spans.length && spans[cursor]!.start < end) {
      const span = spans[cursor]!;
      if (start < span.start) text += body.slice(start, span.start);
      if (span.end > end) return text;
      const reference = aliases.get(span.replacement);
      text += reference === undefined ? span.replacement : JSON.stringify(handle(reference));
      start = span.end;
      cursor++;
    }
    return text + body.slice(start, end);
  };
}
