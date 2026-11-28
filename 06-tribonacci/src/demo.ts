import { tribonacci } from './index';

const examples: Array<[number[], number]> = [
  [[1, 3, 5], 5],
  [[2, 2, 2], 3],
  [[10, 10, 10], 4],
  [[1, 1, 1], 6],
  [[2, 3, 1], 6],
  [[1], 4],
  [[3, 4], 5],
  [[], 3],
];

for (const [signature, n] of examples) {
  console.log(`tribonacci(${JSON.stringify(signature)}, ${n}) =>`, JSON.stringify(tribonacci(signature, n)));
}
