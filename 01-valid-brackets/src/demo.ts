import { isValidBrackets } from './index';

const samples = ['()', '([]]', '([{}])', '([[{}]]]', ')', '(]}])', '([)]', '{', '([{)'];
for (const sample of samples) {
  console.log(JSON.stringify(sample), '=>', isValidBrackets(sample));
}
