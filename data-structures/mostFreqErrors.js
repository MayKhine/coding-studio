/*
 * Challenge 01: Most Frequent Error
 * Difficulty: Easy
 *
 * QUESTION:
 * Given an array of error codes from an automated testing
 * system, return the most frequently occurring error
 * and its count.
 *
 * REQUIREMENTS:
 * - Return an array containing [error, count].
 * - Return null if the input array is empty.
 * - If there is a tie, return either error.
 * - Aim for O(n) time complexity.
 */

const mostFrequentError_0 = (errors) => {
  if (errors.length == 0) return null;
  const error_count = new Map();
  for (let i = 0; i < errors.length; i++) {
    const err = errors[i];
    if (error_count.has(err)) {
      error_count.set(err, error_count.get(err) + 1);
    } else {
      error_count.set(err, 1);
    }
  }
  let result = ["", 0];

  for (const [key, value] of error_count) {
    if (value >= result[1]) {
      result = [key, value];
    }
  }
  return result;
};

const mostFrequentError_1 = (errors) => {
  if (errors.length == 0) return null;

  const errorCount = new Map();
  for (const err of errors) {
    errorCount.set(err, (errorCount.get(err) ?? 0) + 1); // if eC has it then +1 , if not, result will be 0 and then +1.
  }

  let result = ["", 0];
  for (const [key, value] of errorCount) {
    if (value > result[1]) result = [key, value];
  }
  return result;
};

const mostFrequentError = (errors) => {
  if (errors.length == 0) return null;

  let curMax = ["", 0];
  const errorCount = new Map();
  for (const err of errors) {
    const count = (errorCount.get(err) ?? 0) + 1;
    errorCount.set(err, count);

    if (count > curMax[1]) {
      curMax = [err, count];
    }
  }
  return curMax;
};

// TEST CASES
console.log(
  mostFrequentError([
    "TIMEOUT",
    "NETWORK",
    "TIMEOUT",
    "MEMORY",
    "NETWORK",
    "TIMEOUT",
  ]),
);
// Expected: ["TIMEOUT", 3]

console.log(mostFrequentError(["A", "B", "A", "C", "A"]));
// Expected: ["A", 3]

console.log(mostFrequentError(["A"]));
// Expected: ["A", 1]

console.log(mostFrequentError(["A", "B"]));
// Expected: ["A", 1] or ["B", 1]

console.log(mostFrequentError([]));
// Expected: null

/*
 * ANALYSIS:
 *
 * Approach: loop through the array and create a map with count, loop though the map and save the max count.
 *
 * Data structure: map
 *
 * Time complexity: O(n)
 *
 * Space complexity: O(n) worst case
 *
 */
