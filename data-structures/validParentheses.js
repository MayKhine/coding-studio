/*
 * Challenge 03: Valid Parentheses
 * Difficulty: Easy
 * Target time: 8–10 minutes
 *
 * QUESTION:
 * Given a string containing only the characters
 * '(', ')', '{', '}', '[' and ']',
 * determine whether the string is valid.
 *
 * REQUIREMENTS:
 * - Every opening bracket must have a matching
 *   closing bracket of the same type.
 * - Brackets moust close in the correct order.
 * - Every closing bracket must have an pening bracket.
 * - An empty string is valid.
 * - Return true or false.
 * - Aim for O(n) time complexity.
 */

const isValid_0 = (str) => {
  if (str.length == 0) return true;
  const parentheses = {
    "(": ")",
    "[": "]",
    "{": "}",
  };
  let visitedStrArr = [];

  for (let i = 0; i < str.length; i++) {
    const curStr = str[i];
    if (curStr == "(" || curStr == "[" || curStr == "{") {
      visitedStrArr.push(curStr);
    } else {
      const lastAdded = visitedStrArr[visitedStrArr.length - 1];
      if (curStr === parentheses[lastAdded]) {
        visitedStrArr.pop();
      } else {
        return false;
      }
    }
  }

  return visitedStrArr.length == 0 ? true : false;
};

const isValid = (str) => {
  if (str.length == 0) return true;
  const parentheses = {
    "(": ")",
    "[": "]",
    "{": "}",
  };
  let stack = [];

  for (const char of str) {
    if (char in parentheses) {
      stack.push(char);
    } else {
      const lastAdded = stack.pop(); // pop remove and return the last val
      if (char !== parentheses[lastAdded]) {
        return false;
      }
    }
  }
  return stack.length === 0; // if len is 0, return true else false
};

// TEST CASES

console.log(isValid("()"));
// Expected: true

console.log(isValid("()[]{}"));
// Expected: true

console.log(isValid("({[]})"));
// Expected: true

console.log(isValid("(]"));
// Expected: false

console.log(isValid("([)]"));
// Expected: false

console.log(isValid("((("));
// Expected: false

console.log(isValid("]"));
// Expected: false

console.log(isValid(""));
Expected: true;
/*
 * ANALYSIS:
 *
 * Approach:
 * Push opening brackets onto a stack.
 * When a closing bracket is encountered, pop the
 * last opening bracket and check if they match.
 * Return true if the stack is empty at the end.
 *
 * Data structure:
 * - Stack (implemented using an array)
 * - Object (for matching bracket lookup)
 *
 * Time complexity: O(n)
 * Each character is processed once.
 *
 * Space complexity: O(n)
 * In the worst case, all characters are opening
 * brackets and are stored in the stack.
 */
