// Write a function that determines if a string is a palindrome.
// Notes: 
// An empty string counts as a palindrome.

/**
 * Check if a string is a palindrome.
 * @param {string} str 
 *
 * @returns {boolean}
 */
module.exports = (str) => {
    // Your code here
    let reversedWord = str.toLowerCase().split("").reverse().join("")
        return str.toLowerCase() === reversedWord ? true: false
}
