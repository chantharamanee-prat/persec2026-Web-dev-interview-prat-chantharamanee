const MIN_VALUE = 1;
const MAX_VALUE = 3999;

const ROMAN_TABLE: ReadonlyArray<readonly [number, string]> = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

const SYMBOL_VALUES: Readonly<Record<string, number>> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

/**
 * Convert an integer (1-3999) to a standard Roman numeral.
 * @throws {RangeError} if value is not an integer within 1-3999 (including NaN).
 */
export function toRoman(value: number): string {
  if (!Number.isInteger(value) || value < MIN_VALUE || value > MAX_VALUE) {
    throw new RangeError(`value must be an integer between ${MIN_VALUE} and ${MAX_VALUE}`);
  }
  let remaining = value;
  let result = '';
  for (const [amount, symbol] of ROMAN_TABLE) {
    while (remaining >= amount) {
      result += symbol;
      remaining -= amount;
    }
  }
  return result;
}

/**
 * Convert a standard Roman numeral (case-insensitive) to an integer.
 * @throws {RangeError} if the input is empty, contains invalid characters,
 * or is not in canonical form (e.g. "IIII", "IC", "VX", "MMMM").
 */
export function fromRoman(roman: string): number {
  const upper = typeof roman === 'string' ? roman.toUpperCase() : '';
  if (upper.length === 0 || !/^[IVXLCDM]+$/.test(upper)) {
    throw new RangeError(`invalid Roman numeral: "${String(roman)}"`);
  }
  let total = 0;
  for (let i = 0; i < upper.length; i++) {
    const current = SYMBOL_VALUES[upper[i]];
    const next = i + 1 < upper.length ? SYMBOL_VALUES[upper[i + 1]] : 0;
    total += current < next ? -current : current;
  }
  if (total < MIN_VALUE || total > MAX_VALUE || toRoman(total) !== upper) {
    throw new RangeError(`invalid Roman numeral: "${roman}"`);
  }
  return total;
}
