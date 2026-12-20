/*
CHALLENGE: Maximum Sum Subarray of Size K
Difficulty: Easy

Given an array of integers and an integer k,
find the maximum sum of any k consecutive elements.

REQUIREMENTS:
- Elements must be consecutive.
- Return null if k <= 0 or k > nums.length.
- Support negative numbers.
- Aim for O(n) time and O(1) space.
*/

// this one is recalculating for the k
const maxSubarraySum_0 = (nums, k) => {
  if (k <= 0 || k > nums.length) return null;
  let curMaxSum = 0;
  for (let i = 0; i <= nums.length - k; i++) {
    //-k cuz sliding window
    let curSum = nums[i];
    for (let x = 1; x < k; x++) {
      curSum = curSum + nums[i + x];
    }
    if (i == 0) {
      curMaxSum = curSum;
    }
    if (curSum > curMaxSum) {
      curMaxSum = curSum;
    }
  }
  return curMaxSum;
};
const maxSubarraySum = (nums, k) => {
  if (k <= 0 || k > nums.length) return null;

  let curSum = 0;

  for (let i = 0; i < k; i++) {
    curSum += nums[i];
  }

  let curMaxSum = curSum;

  for (let i = k; i < nums.length; i++) {
    curSum = curSum - nums[i - k] + nums[i];
    curMaxSum = Math.max(curMaxSum, curSum);
  }

  return curMaxSum;
};

// TEST CASES
console.log(maxSubarraySum([2, 1, 5, 1, 3, 2], 3));
// Expected: 9 (5 + 1 + 3)

console.log(maxSubarraySum([2, 3, 4, 1, 5], 2));
// Expected: 7

console.log(maxSubarraySum([-4, -2, -7, -1], 2));
// Expected: -6

console.log(maxSubarraySum([1, 2, 3], 3));
// Expected: 6

console.log(maxSubarraySum([1, 2, 3], 1));
// Expected: 3

console.log(maxSubarraySum([1, 2], 3));
// Expected: null

console.log(maxSubarraySum([], 1));
// Expected: null

console.log(maxSubarraySum([1, 2], 0));
// Expected: null

Here's the analysis for your file:
/*
ANALYSIS:

Approach:
Use a fixed-size sliding window.
Calculate the sum of the first k elements.
Slide the window by subtracting the outgoing element
and adding the incoming element.
Update the maximum sum after each slide.

Data structure:
Array with a running sum and maximum sum.
No additional collection is required.

Time complexity: O(n)
Calculating the initial window takes O(k).
Sliding through the remaining elements takes O(n - k).
Each window update takes O(1).

Space complexity: O(1)
Only a fixed number of variables are used.

Key takeaway:
Reuse previous calculations instead of recalculating
overlapping elements in every window.
*/