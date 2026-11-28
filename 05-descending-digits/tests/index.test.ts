import { describe, it, expect } from 'vitest';
import { sortDigitsDescending } from '../src/index';

describe('sortDigitsDescending', () => {
  it.each([
    [3008, 8300],
    [1989, 9981],
    [2679, 9762],
    [9163, 9631],
  ])('%i => %i', (input, expected) => {
    expect(sortDigitsDescending(input)).toBe(expected);
  });

  it.each([
    [7, 7],
    [10, 10],
    [100, 100],
    [111, 111],
    [1234567890, 9876543210],
    [1000000000000008, 8100000000000000],
  ])('edge case %i => %i', (input, expected) => {
    expect(sortDigitsDescending(input)).toBe(expected);
  });

  it('returns a number', () => {
    expect(typeof sortDigitsDescending(3008)).toBe('number');
  });

  it('throws RangeError when the sorted result exceeds MAX_SAFE_INTEGER', () => {
    expect(() => sortDigitsDescending(Number.MAX_SAFE_INTEGER)).toThrow(RangeError);
  });

  it.each([
    0,
    -5,
    1.5,
    NaN,
    Infinity,
    -Infinity,
    Number.MAX_SAFE_INTEGER + 1,
  ])('throws RangeError for %s', (input) => {
    expect(() => sortDigitsDescending(input)).toThrow(RangeError);
  });
});
