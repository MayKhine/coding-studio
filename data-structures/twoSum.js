/*
CHALLENGE: Two Sum - Sorted Array
Difficulty: Easy

Given a sorted array of integers and a target,
return the indices of two distinct elements
whose sum equals the target.

REQUIREMENTS:
- Return zero-based indices.
- Return [-1, -1] if no pair exists.
- Do not use the same element twice.
- Aim for O(n) time and O(1) space.
- If multiple pairs exist, return any valid pair.
*/

// this one space is o(n) and time is o(n)
const twoSumSorted_0 = (nums, target) => {
  const visted = new Map();
  if (nums.length == 0 || nums.length == 1) return [-1, -1];

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    let req_num = target - num;
    // console.log("Num: ", num, visted, req_num, visted[req_num]);
    if (visted.has(req_num)) {
      //   console.log("Done Found: ", visted[req_num], i);
      return [visted.get(req_num), i];
    } else {
      visted.set(num, i);
    }
  }
  return [-1, -1];
};

// this one space O(1) but time complexity is o(n2)
const twoSumSorted_1 = (nums, target) => {
  if (nums.length == 0 || nums.length == 1) return [-1, -1];

  for (let i = 0; i < nums.length; i++) {
    const cur_num = nums[i];
    // const req_num = target - cur_num;
    let right_i = i + 1;

    while (nums[right_i] + cur_num <= target && right_i <= nums.length) {
      if (nums[right_i] + cur_num == target) {
        console.log("DONE ");
        return [i, right_i];
      }

      right_i++;
    }
  }
  return [-1, -1];
};

const twoSumSorted = (nums, target) => {
  //   if (nums.length == 0 || nums.length == 1) return [-1, -1];

  let left_i = 0;
  let right_i = nums.length - 1;
  while (left_i < right_i) {
    let cur_sum = nums[left_i] + nums[right_i];
    if (cur_sum == target) {
      //   console.log("done  ", left_i, right_i);
      return [left_i, right_i];
    }
    if (cur_sum > target) {
      right_i--;
    }
    if (cur_sum < target) {
      left_i++;
    }
  }
  return [-1, -1];
};

// TEST CASES
console.log(twoSumSorted([1, 2, 4, 6, 9], 10));
// Expected: [0, 4] or [2, 3]

console.log(twoSumSorted([2, 7, 11, 15], 9));
// Expected: [0, 1]

console.log(twoSumSorted([-3, -1, 0, 2, 5], 1));
// Expected: [1, 3]

console.log(twoSumSorted([3, 3], 6));
// Expected: [0, 1]

console.log(twoSumSorted([1, 2, 3], 10));
// Expected: [-1, -1]

console.log(twoSumSorted([], 5));
// Expected: [-1, -1]

console.log(twoSumSorted([5], 10));
// Expected: [-1, -1];

/*
ANALYSIS:

Approach:
Use two pointers starting at opposite ends of the sorted array.
- If the sum equals the target, return both indices.
- If the sum is greater than the target, move the right pointer left.
- If the sum is smaller than the target, move the left pointer right.
- If the pointers meet without finding a match, return [-1, -1].

Data structure:
Sorted array with two index pointers.
No additional data structure is required.

Time complexity: O(n)
Each iteration moves one pointer inward.
There are at most n - 1 pointer movements.

Space complexity: O(1)
Only a fixed number of variables are used,
regardless of the input size.

Key takeaway:
A sorted array allows us to eliminate possible pairs
based on whether the current sum is too large or too small.
This avoids nested loops and additional storage.
*/
