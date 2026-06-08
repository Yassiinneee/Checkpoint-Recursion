/**
 * Recursive palindrome check using indices.
 */
function isPalindrome(
    word: string,
    left: number = 0,
    right: number = word.length - 1
): boolean {

    // Base case
    if (left >= right) {
        return true;
    }

    // Characters differ
    if (word[left] !== word[right]) {
        return false;
    }

    // Recursive call
    return isPalindrome(word, left + 1, right - 1);
}


// Tests
console.log(isPalindrome("radar")); // true
console.log(isPalindrome("kayak")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("php"));   // true
