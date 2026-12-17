//bubble sort
/*
 * Algorithm: Bubble Sort
 * Category: Comparison-based, Stable, In-place
 *
 * Time: Best O(n) | Average O(n^2) | Worst O(n^2)
 * Space: O(1)
 */

// ---------------- Pseudocode ----------------
// FUNCTION bubbleSort(arr):
//     n <- length(arr)
//     FOR i FROM 0 TO n - 2:
//         swapped <- false
//         FOR j FROM 0 TO n - i - 2:
//             IF arr[j] > arr[j + 1]:
//                 SWAP arr[j], arr[j + 1]
//                 swapped <- true
//         IF swapped == false:
//             BREAK                    // already sorted, early exit
//     RETURN arr

// ---------------- Solution ----------------
function bubbleSort(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }

    if (!swapped) break;
  }

  return arr;
}

// ---------------- Tests ----------------
console.log(bubbleSort([5, 2, 9, 1, 5, 6])); // [1, 2, 5, 5, 6, 9]
console.log(bubbleSort([1, 2, 3]));          // [1, 2, 3]
console.log(bubbleSort([3, 2, 1]));          // [1, 2, 3]
console.log(bubbleSort([]));                 // []
console.log(bubbleSort([7]));                // [7]