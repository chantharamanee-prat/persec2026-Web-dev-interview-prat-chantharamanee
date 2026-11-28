/**
 * Sort the decimal digits of a positive safe integer from largest to smallest.
 * Works purely with arithmetic (no string result). Input is not mutated.
 *
 * @param value positive integer, <= Number.MAX_SAFE_INTEGER
 * @returns the integer made of the same digits in descending order
 * @throws RangeError if value is not a positive safe integer, or the sorted result is not a safe integer
 */
export function sortDigitsDescending(value: number): number {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new RangeError(`value must be a positive safe integer, got ${value}`);
  }

  // Counting sort over digits 0-9.
  const digitCounts: number[] = new Array<number>(10).fill(0);
  let remaining = value;
  while (remaining > 0) {
    digitCounts[remaining % 10] += 1;
    remaining = Math.floor(remaining / 10);
  }

  let result = 0;
  for (let digit = 9; digit >= 0; digit--) {
    for (let i = 0; i < digitCounts[digit]; i++) {
      result = result * 10 + digit;
    }
  }
  if (result > Number.MAX_SAFE_INTEGER) {
    throw new RangeError(`result for ${value} exceeds Number.MAX_SAFE_INTEGER`);
  }
  return result;
}
