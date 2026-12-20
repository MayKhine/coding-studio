/*
CHALLENGE: Sort Test Results
Difficulty: Easy

Given an array of device test summaries,
sort the devices based on their failure counts.

REQUIREMENTS:
- Sort by failedTests in descending order.
- If failure counts are equal, sort by device
  name alphabetically (ascending).
- Do not modify the original array.
- Return an empty array if the input is empty.
- You may use JavaScript's built-in sort().
*/

const sortTestResults = (results) => {
  if (results.length == 0) return [];
  const sortedResults = [...results];

  sortedResults.sort((a, b) => {
    if (a.failedTests === b.failedTests) {
      return a.device.localeCompare(b.device);
    }

    return b.failedTests - a.failedTests; //desc order by failedTests
  });

  return sortedResults;
};

// TEST CASES
const results = [
  { device: "iPhone", failedTests: 5 },
  { device: "MacBook", failedTests: 8 },
  { device: "iPad", failedTests: 5 },
  { device: "Apple Watch", failedTests: 0 },
];

console.log(sortTestResults(results));

/*
Expected:
[
    { device: "MacBook", failedTests: 8 },
    { device: "iPad", failedTests: 5 },
    { device: "iPhone", failedTests: 5 },
    { device: "Apple Watch", failedTests: 0 }
]
*/

console.log(sortTestResults([]));
// Expected: []

console.log(
  sortTestResults([
    { device: "iPhone", failedTests: 0 },
    { device: "iPad", failedTests: 0 },
  ]),
);
// Expected: iPad, iPhone

console.log(results);
// Expected: Original array remains unchanged.
/*
ANALYSIS:

Approach:
Create a shallow copy of the original array.
Sort by failure count in descending order.
If failure counts are equal, compare device names
alphabetically using localeCompare().

Data structure:
Array of objects.

Time complexity: Typically O(n log n)
The exact complexity depends on the sorting
implementation of the JavaScript engine.

Space complexity: O(n) for the array copy.
Additional sorting memory is implementation-dependent.

Key takeaway:
Custom comparators allow sorting by multiple criteria.
JavaScript's sort() mutates the original array,
so create a copy when the original must be preserved.
*/
const nums = [10, 2, 5, 1];
nums.sort();
// [1, 10, 2, 5]
nums.sort((a, b) => a - b);
// [1, 2, 5, 10]

// - .sort() — string-based comparison by default.
// - .sort((a, b) => a - b) — numerical ascending.
// - .sort((a, b) => b - a) — numerical descending.
