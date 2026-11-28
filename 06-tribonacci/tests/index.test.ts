import { describe, it, expect } from 'vitest';
import { tribonacci } from '../src/index';

describe('tribonacci - ตัวอย่างจากโจทย์', () => {
  it.each([
    [[1, 3, 5], 5, [1, 3, 5, 9, 17]],
    [[2, 2, 2], 3, [2, 2, 2]],
    [[10, 10, 10], 4, [10, 10, 10, 30]],
    [[1, 1, 1], 6, [1, 1, 1, 3, 5, 9]],
    [[2, 3, 1], 6, [2, 3, 1, 6, 10, 17]],
  ])('tribonacci(%j, %i) => %j', (signature, n, expected) => {
    expect(tribonacci(signature, n)).toEqual(expected);
  });
});

describe('tribonacci - edge case', () => {
  it.each([
    [[1, 2, 3], 0, []],
    [[1, 2, 3], 2, [1, 2]],
    [[1], 4, [1, 1, 2, 4]],
    [[3, 4], 5, [3, 4, 7, 14, 25]],
    [[], 3, [0, 0, 0]],
    [[], 0, []],
    [[5, 2, 0], 5, [5, 2, 0, 7, 9]],
    [[-1, 0, 1], 5, [-1, 0, 1, 0, 1]],
  ])('tribonacci(%j, %i) => %j', (signature, n, expected) => {
    expect(tribonacci(signature, n)).toEqual(expected);
  });

  it('ไม่แก้ array signature เดิม', () => {
    const signature = [1, 1, 1];
    const result = tribonacci(signature, 6);
    expect(signature).toEqual([1, 1, 1]);
    expect(result).not.toBe(signature);
  });

  it('คืน array ใหม่แม้ n เท่ากับความยาว signature', () => {
    const signature = [1, 2, 3];
    expect(tribonacci(signature, 3)).not.toBe(signature);
  });
});

describe('tribonacci - input ไม่ถูกต้อง', () => {
  it.each([
    [[1, 2, 3, 4], 5],
    [[1.5, 2, 3], 5],
    [[Number.NaN], 3],
    [[1, 2, 3], -1],
    [[1, 2, 3], 2.5],
    [[1, 2, 3], Number.NaN],
    [[1, 2, 3], Infinity],
  ])('tribonacci(%j, %s) throw RangeError', (signature, n) => {
    expect(() => tribonacci(signature, n)).toThrow(RangeError);
  });
});
