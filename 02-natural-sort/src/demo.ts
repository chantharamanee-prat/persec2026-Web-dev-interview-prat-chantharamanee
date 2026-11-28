import { sortCodes } from './index';

const examples: string[][] = [
  ['TH19', 'SG20', 'TH2'],
  ['TH10', 'TH3Netflix', 'TH1', 'TH7'],
];

for (const input of examples) {
  console.log(JSON.stringify(input), '=>', JSON.stringify(sortCodes(input)));
}
