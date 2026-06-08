/**
 * Checks recursively if a word is a palindrome.
 *
 * @param word The word to test.
 * @returns true if the word is a palindrome, otherwise false.
 */
function isPalindromee(word: string): boolean {

    // ==========================
    // BASE CASE
    // ==========================
    // An empty string or a single character
    // is always a palindrome.
    if (word.length <= 1) {
        return true;
    }

    // ==========================
    // COMPARE EXTREMITIES
    // ==========================
    const firstChar = word[0];
    const lastChar = word[word.length - 1];

    // If the first and last characters
    // are different, the word cannot
    // be a palindrome.
    if (firstChar !== lastChar) {
        return false;
    }

    // ==========================
    // RECURSIVE CALL
    // ==========================
    // Extract the middle part of the word
    // and test it recursively.
    const middlePart = word.slice(1, word.length - 1);

    return isPalindromee(middlePart);
}


// ==========================
// TESTS
// ==========================

console.log(isPalindromee("radar")); // true
console.log(isPalindromee("kayak")); // true
console.log(isPalindromee("gag"));   // true
console.log(isPalindromee("php"));   // true
console.log(isPalindromee("hello")); // false