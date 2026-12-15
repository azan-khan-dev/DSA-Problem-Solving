/*
 * Problem: 167. Two Sum II - Input Array Is Sorted
 * Link: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 * Difficulty: Medium | Pattern: Two Pointers
 *
 * Time: O(n) | Space: O(1)
 */

// ---------------- Pseudocode ----------------
// FUNCTION twoSumII(arr, target):
//     left <- 0
//     right <- length(arr) - 1
//     WHILE left < right:
//         sum <- arr[left] + arr[right]
//         IF sum == target:
//             RETURN [left + 1, right + 1]    // 1-indexed answer
//         ELSE IF sum < target:
//             left <- left + 1                // sum badhana hai
//         ELSE:
//             right <- right - 1              // sum ghatana hai
//     RETURN []

// ---------------- Solution ----------------
function twoSumII(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left] + arr[right];

    if (sum === target) {
      return [left + 1, right + 1];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}

// ---------------- Tests ----------------
console.log(twoSumII([2, 7, 11, 15], 9)); // [1, 2]
console.log(twoSumII([2, 3, 4], 6));      // [1, 3]
console.log(twoSumII([-1, 0], -1));       // [1, 2]
console.log(twoSumII([1, 2], 10));        // []