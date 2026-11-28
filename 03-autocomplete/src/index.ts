/**
 * Search `items` for entries containing `search` (case-insensitive) and return
 * at most `maxResult` of them, ordered by match position:
 * 1) starts with search, 2) search in the middle, 3) search at the end.
 * Order within each group follows the original order of `items` (stable).
 * Uses the first occurrence (indexOf) to classify; an exact match counts as "starts with".
 * Returns [] when maxResult <= 0, search is empty, or items is empty.
 * Original casing is preserved and the input array is not mutated.
 *
 * @param search - text to look for
 * @param items - candidate strings
 * @param maxResult - maximum number of results
 */
export function autocomplete(search: string, items: string[], maxResult: number): string[] {
  if (!Number.isFinite(maxResult) && maxResult !== Infinity) return [];
  if (maxResult <= 0 || search.length === 0 || items.length === 0) return [];

  const needle = search.toLowerCase();
  const starts: string[] = [];
  const middle: string[] = [];
  const ends: string[] = [];

  for (const item of items) {
    const index = item.toLowerCase().indexOf(needle);
    if (index === -1) continue;
    if (index === 0) starts.push(item);
    else if (index + needle.length === item.length) ends.push(item);
    else middle.push(item);
  }

  return [...starts, ...middle, ...ends].slice(0, Math.floor(maxResult));
}
