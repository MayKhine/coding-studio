/*
 * Challenge 04: Binary Search
 * Difficulty: Easy
 * Target time: 8–10 minutes
 *
 * QUESTION:
 * Given a sorted array of integers and a target value,
 * return the index of the target.
 *
 * REQUIREMENTS:
 * - The array is sorted in ascending order.
 * - All integers are unique.
 * - Return -1 if the target does not exist.
 * - Return -1 for an empty array.
 * - Do not use indexOf() or findIndex().
 * - Aim for O(log n) time complexity.
 */

const binarySearch_0 = (nums, target) => {
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (num == target) {
      return i;
    }
  }
  return -1;
};

const binarySearch_1 = (nums, target) => {
  if (nums.length == 0) return -1;
  if (nums.length == 1) {
    return nums[0] === target ? 0 : -1;
  }
  const result = check(nums, target, 0);
  //   console.log("Result: ", result);
  return result;
};

const check = (arr, target, i) => {
  //   console.log("CHECK: ", arr, target, " and i is ", i);
  if (arr.length == 2) {
    // console.log("arr length", arr, target, "what is i", i);
    if (arr[0] == target) {
      return i;
    } else if (arr[1] == target) {
      return i + 1;
    } else {
      return -1;
    }
  } else {
    const mid = Math.floor(arr.length / 2);
    const midVal = arr[mid];

    if (target >= midVal) {
      //   console.log("i: ", i, ", mid: ", mid);
      const newArr = arr.slice(mid);
      return check(newArr, target, mid + i);
    } else {
      //   console.log("i: ", i, ", mid: ", mid);
      const newArr = arr.slice(0, mid);
      return check(newArr, target, i);
    }
  }
};

const binarySearch = (nums, target) => {
  if (nums.length == 0) return -1;
  return bSearch(nums, target, 0, nums.length - 1);
};

const bSearch = (arr, target, startingIndex, endingIndex) => {
  //   console.log(
  //     "bSearch: ",
  //     startingIndex,
  //     endingIndex,
  //     endingIndex - startingIndex,
  //   );
  // end cases

  if (endingIndex - startingIndex == 0) {
    return arr[startingIndex] == target ? startingIndex : -1;
  }
  if (endingIndex - startingIndex == 1) {
    // console.log(
    //   "Let's have a look ",
    //   startingIndex,
    //   endingIndex,
    //   arr[startingIndex],
    //   arr[endingIndex],
    //   target,
    // );
    if (arr[startingIndex] == target) {
      return startingIndex;
    }
    if (arr[endingIndex] == target) {
      return endingIndex;
    } else {
      return -1;
    }
  }

  //if not break case
  const mid = Math.floor((endingIndex - startingIndex) / 2) + startingIndex;
  const midVal = arr[mid];
  if (target >= midVal) {
    // console.log("upper => mid", mid, " , ending", endingIndex);
    return bSearch(arr, target, mid, endingIndex);
  } else {
    // console.log("lower => mid", mid, " , ending", endingIndex);
    return bSearch(arr, target, startingIndex, mid);
  }
};

const binarySearchIterative = (nums, target) => {
  let left = 0;
  let right = nums.length - 1;

  // Implement using a while loop.

  //   while (right - left > 1) {
  //     // console.log("left, right: ", left, right);
  //     let mid = Math.floor((right - left) / 2) + left;
  //     let midVal = nums[mid];
  //     if (target == midVal) {
  //       return mid;
  //     }
  //     if (target > midVal) {
  //       left = mid;
  //     }
  //     if (target < midVal) {
  //       right = mid;
  //     }
  //   }
  //   //   console.log("left: ", left, "right: ", right);
  //   if (nums[left] == target) return left;
  //   if (nums[right] == target) return right;
  //   else return -1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const midVal = nums[mid];

    if (target === midVal) {
      return mid;
    } else if (target > midVal) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
};

// TEST CASES
console.log(binarySearchIterative([1, 3, 5, 7, 9], 7));
console.log(binarySearchIterative([1, 3, 5, 7, 9], 4));
console.log(binarySearchIterative([2, 4, 6, 8], 2));
console.log(binarySearchIterative([2, 4, 6, 8, 10, 12], 6));
console.log(binarySearchIterative([2, 4, 6, 8], 8));
console.log(binarySearchIterative([5], 5));
console.log(binarySearchIterative([5], 2));
console.log(binarySearchIterative([], 5));
console.log(binarySearchIterative([1, 3, 5, 7, 9, 11, 13], 8));

// console.log(binarySearch([1, 3, 5, 7, 9], 7));
// // Expected: 3;

// console.log(binarySearch([1, 3, 5, 7, 9], 4));
// // Expected: -1

// console.log(binarySearch([2, 4, 6, 8], 2));
// // Expected: 0

// console.log(binarySearch([2, 4, 6, 8, 10, 12], 6));
// // Expected: 2;

// console.log(binarySearch([2, 4, 6, 8], 8));
// // Expected: 3

// console.log(binarySearch([5], 5));
// // Expected: 0

// console.log(binarySearch([5], 2));
// // Expected: -1

// console.log(binarySearch([], 5));
// // Expected: -1;

// console.log(binarySearch([1, 3, 5, 7, 9, 11, 13], 8));
// // Expected: -1
/*
 * ANALYSIS:
 *
 * Approach:
 * Compare the target with the middle element.
 * Eliminate half of the search range after each
 * unsuccessful comparison until the target is
 * found or the search range becomes empty.
 *
 * Data structure: Array
 *
 * Algorithm: Iterative binary search
 *
 * Time complexity: O(log n)
 * The search space is approximately halved
 * at each iteration.
 *
 * Space complexity: O(1)
 * Only a fixed number of variables are used.
 *
 * Important lessons:
 * - Binary search requires sorted data.
 * - slice() introduces copying overhead.
 * - Recursion consumes call stack memory.
 * - Carefully manage search boundaries.
 */
