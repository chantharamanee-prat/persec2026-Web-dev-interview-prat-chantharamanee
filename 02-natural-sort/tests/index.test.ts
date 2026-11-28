import { describe, it, expect } from 'vitest';
import { compareNatural, sortCodes } from '../src/index';

describe('sortCodes - examples from the task', () => {
  it.each([
    [['TH19', 'SG20', 'TH2'], ['SG20', 'TH2', 'TH19']],
    [['TH10', 'TH3Netflix', 'TH1', 'TH7'], ['TH1', 'TH3Netflix', 'TH7', 'TH10']],
  ])('%j => %j', (input, expected) => {
    expect(sortCodes(input)).toEqual(expected);
  });
});

describe('sortCodes - edge cases', () => {
  it('returns empty array for empty input', () => {
    expect(sortCodes([])).toEqual([]);
  });

  it('handles a single element', () => {
    expect(sortCodes(['TH1'])).toEqual(['TH1']);
  });

  it('keeps duplicates', () => {
    expect(sortCodes(['TH2', 'TH1', 'TH2'])).toEqual(['TH1', 'TH2', 'TH2']);
  });

  it('does not mutate the input', () => {
    const input = ['TH19', 'SG20', 'TH2'];
    const snapshot = [...input];
    const result = sortCodes(input);
    expect(input).toEqual(snapshot);
    expect(result).not.toBe(input);
  });

  it('sorts multiple country prefixes', () => {
    expect(sortCodes(['TH2', 'US10', 'SG20', 'TH1', 'US9', 'JP5'])).toEqual([
      'JP5', 'SG20', 'TH1', 'TH2', 'US9', 'US10',
    ]);
  });

  it('puts the shorter string first when it is a prefix', () => {
    expect(sortCodes(['TH3Netflix', 'TH3'])).toEqual(['TH3', 'TH3Netflix']);
  });

  it('is case-insensitive for letters', () => {
    expect(sortCodes(['th10', 'TH2', 'Th1'])).toEqual(['Th1', 'TH2', 'th10']);
  });

  it('compares by numeric value when there are leading zeros', () => {
    expect(sortCodes(['TH10', 'TH02', 'TH1'])).toEqual(['TH1', 'TH02', 'TH10']);
  });

  it('handles numbers larger than Number.MAX_SAFE_INTEGER', () => {
    expect(sortCodes(['X99999999999999999999', 'X100000000000000000000'])).toEqual([
      'X99999999999999999999',
      'X100000000000000000000',
    ]);
  });

  it('handles strings without digits and purely numeric strings', () => {
    expect(sortCodes(['b', 'a', '10', '2'])).toEqual(['2', '10', 'a', 'b']);
  });

  it('handles empty strings', () => {
    expect(sortCodes(['A1', '', 'A'])).toEqual(['', 'A', 'A1']);
  });
});

describe('compareNatural', () => {
  it('returns 0 for identical strings', () => {
    expect(compareNatural('TH5', 'TH5')).toBe(0);
  });

  it('is antisymmetric', () => {
    expect(Math.sign(compareNatural('TH2', 'TH19'))).toBe(-Math.sign(compareNatural('TH19', 'TH2')));
  });

  it('is deterministic when strings differ only by case', () => {
    expect(compareNatural('TH1', 'th1')).not.toBe(0);
  });
});
