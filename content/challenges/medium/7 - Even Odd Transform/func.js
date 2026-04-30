// Create a function that performs an even-odd transform to an array, n times. 
// Each even-odd transformation:
//   1. Adds two (+2) to each odd integer.
//   2. Subtracts two (-2) to each even integer.

/**
 * Perform an even-odd transformation to an array, n times.
 * even substracts 2, odd adds 2 n times to each element in the array.
 * @param {Array} arr 
 * @param {number} n 
 */
module.exports = (arr, n) => {
    // your code here
        for (let i = 0; i < n; i++) {
        for (let j = 0; j < arr.length; j++) {
            if (arr[j] % 2 === 0) {
                arr[j] = arr[j] - 2
            } else {
                arr[j] = arr[j] + 2
            }
        }
    }
    return arr
}
