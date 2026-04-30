// Create a function that takes a string as an argument and converts the first character of each word to uppercase. 
// Return the newly formatted string.
// Notes: 
//   - You can expect a valid string for each test case.

/**
 * Converts the first character of each word to uppercase.
 * @param {string} str 
 *
 * @returns {string}
 */
module.exports = (str) => {
    // Your code here
        let cap = str.split(" ")
    return cap.map(cap => cap[0].toUpperCase() + cap.slice(1)).join(" ")
}
