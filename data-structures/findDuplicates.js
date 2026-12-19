/*
 * Challenge 02: Find Duplicate Test IDs
 * Difficulty: Easy
 *
 * QUESTION:
 * Given an array of test IDs, return all IDs that
 * appear more than once.
 *
 * REQUIREMENTS:
 * - Each duplicate should appear only once in the result.
 * - The output can be in any order.
 * - Return an empty array if there are no duplicates.
 * - Aim for O(n) time complexity.
 */

const findDuplicates = (testIds) => {
  let dupIDs = new Set();
  let visitedIds = new Set();
  //   for (let i = 0; i < testIds.length; i++) {
  //     const id = testIds[i];
  for (const id of testIds) {
    if (visitedIds.has(id)) {
      // && !dupIDs.has(id) ** NOT NEEDED Set automatically prevents duplicate entries.
      dupIDs.add(id);
    } else {
      visitedIds.add(id);
    }
  }
  return [...dupIDs];
};

// TEST CASES

console.log(findDuplicates([101, 102, 101, 103, 102]));
// Expected: [101, 102]

console.log(findDuplicates([101, 101, 101]));
// Expected: [101]

console.log(findDuplicates([101, 102, 103]));
// Expected: []

console.log(findDuplicates([101]));
// Expected: []

console.log(findDuplicates([]));
// Expected: []

/*
 * ANALYSIS:
 *
 * Approach: loop though the array, added id to the visted arr, if visit to a visited id, then add to the dup arr
 *
 * Data structure: set since set only take unique vals
 *
 * Time complexity: O(n)
 *
 * Space complexity: O(n)
 *
 */
