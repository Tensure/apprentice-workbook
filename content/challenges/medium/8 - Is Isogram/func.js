// An isogram is a word that has no repeating letters, consecutive or nonconsecutive. 
// Create a function that takes a string and returns either true or false depending
// on whether or not it's an "isogram".
// Notes: 
//   - Ignore letter case (should not be case sensitive).
//   - All test cases contain valid one word strings.

/**
 * check if a string is an isogram
 * @param {string} str 
 *
 * @returns {boolean}
 */
module.exports = (str) => {
    // your code here
     return new Set(str.toLowerCase()).size === str.length ? true : false
}
