/** A run of digits or a run of non-digits taken from a string. */
interface Chunk {
  readonly isNumber: boolean;
  readonly text: string;
}

/** Split a string into alternating digit / non-digit chunks, e.g. "TH3Netflix" -> TH, 3, Netflix. */
function tokenize(value: string): Chunk[] {
  const parts = value.match(/\d+|\D+/g) ?? [];
  return parts.map((text) => ({ isNumber: /^\d/.test(text), text }));
}

/** Compare two digit strings by numeric value without losing precision on huge numbers. */
function compareDigits(a: string, b: string): number {
  const x = a.replace(/^0+/, '');
  const y = b.replace(/^0+/, '');
  if (x.length !== y.length) return x.length < y.length ? -1 : 1;
  if (x === y) return 0;
  return x < y ? -1 : 1;
}

/** Plain code-unit comparison returning -1, 0 or 1. */
function compareText(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

/**
 * Natural-order comparator. Strings are split into letter and digit chunks and compared
 * chunk by chunk: letters case-insensitively, digits by numeric value. A digit chunk comes
 * before a letter chunk. If all shared chunks are equal, the string with fewer chunks comes first.
 * Remaining ties (case or leading zeros only) fall back to raw comparison so the order is deterministic.
 */
export function compareNatural(a: string, b: string): number {
  const chunksA = tokenize(a);
  const chunksB = tokenize(b);
  const shared = Math.min(chunksA.length, chunksB.length);

  for (let i = 0; i < shared; i++) {
    const ca = chunksA[i]!;
    const cb = chunksB[i]!;
    let result: number;
    if (ca.isNumber && cb.isNumber) {
      result = compareDigits(ca.text, cb.text);
    } else if (ca.isNumber !== cb.isNumber) {
      result = ca.isNumber ? -1 : 1;
    } else {
      result = compareText(ca.text.toLowerCase(), cb.text.toLowerCase());
    }
    if (result !== 0) return result;
  }

  if (chunksA.length !== chunksB.length) return chunksA.length < chunksB.length ? -1 : 1;
  return compareText(a, b);
}

/** Return a new array sorted in natural order; the input is not modified. */
export function sortCodes(items: string[]): string[] {
  return [...items].sort(compareNatural);
}
