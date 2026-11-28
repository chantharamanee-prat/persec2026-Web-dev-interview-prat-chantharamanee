import { fromRoman, toRoman } from './index';

const examples: Array<[number, string]> = [
  [1989, 'MCMLXXXIX'],
  [2000, 'MM'],
  [68, 'LXVIII'],
  [109, 'CIX'],
];

for (const [num, roman] of examples) {
  console.log(`toRoman(${num}) => "${toRoman(num)}" (expected "${roman}")`);
  console.log(`fromRoman("${roman}") => ${fromRoman(roman)} (expected ${num})`);
}
