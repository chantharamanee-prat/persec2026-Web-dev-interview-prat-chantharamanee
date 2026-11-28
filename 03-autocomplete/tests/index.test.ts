import { describe, it, expect } from 'vitest';
import { autocomplete } from '../src/index';

describe('autocomplete', () => {
  it.each([
    ['th', ['Mother', 'Think', 'Worthy', 'Apple', 'Android'], 2, ['Think', 'Mother']],
  ])('example %s', (search, items, max, expected) => {
    expect(autocomplete(search, items, max)).toEqual(expected);
  });

  it('orders start, middle, end', () => {
    expect(autocomplete('th', ['Mother', 'Think', 'Worthy'], 10)).toEqual(['Think', 'Mother', 'Worthy']);
  });

  it('puts end group last', () => {
    expect(autocomplete('th', ['Path', 'Mother', 'Think'], 10)).toEqual(['Think', 'Mother', 'Path']);
  });

  it('is case-insensitive and keeps original casing', () => {
    expect(autocomplete('TH', ['think', 'MOTHER'], 5)).toEqual(['think', 'MOTHER']);
  });

  it('is stable within a group', () => {
    expect(autocomplete('a', ['ab', 'aa', 'ac'], 5)).toEqual(['ab', 'aa', 'ac']);
  });

  it('treats exact match as starts-with', () => {
    expect(autocomplete('th', ['Path', 'th', 'Think'], 5)).toEqual(['th', 'Think', 'Path']);
  });

  it('uses first occurrence for classification', () => {
    expect(autocomplete('ab', ['abab', 'xabx', 'xab'], 5)).toEqual(['abab', 'xabx', 'xab']);
  });

  it('returns [] when maxResult <= 0', () => {
    expect(autocomplete('th', ['Think'], 0)).toEqual([]);
    expect(autocomplete('th', ['Think'], -1)).toEqual([]);
  });

  it('returns all when maxResult exceeds matches', () => {
    expect(autocomplete('th', ['Think', 'Mother'], 100)).toEqual(['Think', 'Mother']);
  });

  it('returns [] for empty search, empty items, or no match', () => {
    expect(autocomplete('', ['Think'], 5)).toEqual([]);
    expect(autocomplete('th', [], 5)).toEqual([]);
    expect(autocomplete('zz', ['Think'], 5)).toEqual([]);
  });

  it('returns [] for NaN maxResult', () => {
    expect(autocomplete('th', ['Think'], NaN)).toEqual([]);
  });

  it('does not mutate input', () => {
    const items = ['Worthy', 'Think', 'Mother'];
    const copy = [...items];
    autocomplete('th', items, 2);
    expect(items).toEqual(copy);
  });
});
