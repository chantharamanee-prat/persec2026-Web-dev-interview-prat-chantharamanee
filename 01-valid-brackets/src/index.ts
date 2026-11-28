const CLOSE_TO_OPEN: Readonly<Record<string, string>> = {
  ')': '(',
  ']': '[',
  '}': '{',
};

const OPEN_BRACKETS: ReadonlySet<string> = new Set(Object.values(CLOSE_TO_OPEN));

/**
 * Checks that every bracket in the input is closed in the correct order.
 * Empty string is valid; any character other than ()[]{} makes it invalid.
 * @param input string made of the characters ( ) [ ] { }
 * @returns true when brackets are balanced and properly nested
 */
export function isValidBrackets(input: string): boolean {
  const stack: string[] = [];
  for (const char of input) {
    if (OPEN_BRACKETS.has(char)) {
      stack.push(char);
    } else if (char in CLOSE_TO_OPEN) {
      if (stack.pop() !== CLOSE_TO_OPEN[char]) return false;
    } else {
      return false;
    }
  }
  return stack.length === 0;
}
