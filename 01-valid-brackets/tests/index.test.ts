import { describe, it, expect } from 'vitest';
import { isValidBrackets } from '../src/index';

describe('isValidBrackets', () => {
  it.each([
    ['()', true],
    ['([]]', false],
    ['([{}])', true],
    ['([[{}]]]', false],
    [')', false],
    ['(]}])', false],
    ['([)]', false],
    ['{', false],
    ['([{)', false],
  ])('example %j => %s', (input, expected) => {
    expect(isValidBrackets(input)).toBe(expected);
  });

  it.each([
    ['', true],
    ['()[]{}', true],
    ['{[()()]}', true],
    ['((((', false],
    ['))))', false],
    ['}{', false],
    ['(('.concat('))'), true],
  ])('edge case %j => %s', (input, expected) => {
    expect(isValidBrackets(input)).toBe(expected);
  });

  it.each(['a', '(a)', '( )', '[1]', '<>'])('returns false for invalid character in %j', (input) => {
    expect(isValidBrackets(input)).toBe(false);
  });

  it('handles long input', () => {
    const n = 100000;
    expect(isValidBrackets('('.repeat(n) + ')'.repeat(n))).toBe(true);
    expect(isValidBrackets('('.repeat(n) + ')'.repeat(n - 1))).toBe(false);
  });
});
