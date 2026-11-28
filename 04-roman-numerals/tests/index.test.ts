import { describe, it, expect } from 'vitest';
import { fromRoman, toRoman } from '../src/index';

const examples: Array<[number, string]> = [
  [1989, 'MCMLXXXIX'],
  [2000, 'MM'],
  [68, 'LXVIII'],
  [109, 'CIX'],
];

const edges: Array<[number, string]> = [
  [1, 'I'],
  [4, 'IV'],
  [9, 'IX'],
  [40, 'XL'],
  [90, 'XC'],
  [400, 'CD'],
  [900, 'CM'],
  [3999, 'MMMCMXCIX'],
];

describe('toRoman', () => {
  it.each(examples)('%i => %s', (num, roman) => {
    expect(toRoman(num)).toBe(roman);
  });
  it.each(edges)('edge %i => %s', (num, roman) => {
    expect(toRoman(num)).toBe(roman);
  });
  it.each([0, -1, 4000, 1.5, NaN, Infinity])('throws RangeError for %s', (value) => {
    expect(() => toRoman(value)).toThrow(RangeError);
  });
});

describe('fromRoman', () => {
  it.each(examples)('%i <= %s', (num, roman) => {
    expect(fromRoman(roman)).toBe(num);
  });
  it.each(edges)('edge %i <= %s', (num, roman) => {
    expect(fromRoman(roman)).toBe(num);
  });
  it('accepts lowercase', () => {
    expect(fromRoman('mmxxvi')).toBe(2026);
  });
  it.each(['', 'ABC', 'XIZ', 'X I', 'IIII', 'IC', 'VX', 'MMMM', 'VV', 'IXI', 'XXXX', 'IIX'])(
    'throws RangeError for "%s"',
    (value) => {
      expect(() => fromRoman(value)).toThrow(RangeError);
    },
  );
});

describe('round-trip', () => {
  it('fromRoman(toRoman(n)) === n for 1..3999', () => {
    for (let n = 1; n <= 3999; n++) {
      expect(fromRoman(toRoman(n))).toBe(n);
    }
  });
});
