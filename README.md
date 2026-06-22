# 🔄 Recursive Palindrome Checker

## 📋 Project Overview

This project implements a **Palindrome Checker** using **Recursion** in TypeScript.

A palindrome is a word that reads the same forward and backward. The goal of this project is to understand and apply recursive problem-solving techniques by determining whether a given word is a palindrome.

### Examples

| Word  | Result  |
| ----- | ------- |
| radar | ✅ True  |
| kayak | ✅ True  |
| gag   | ✅ True  |
| php   | ✅ True  |
| level | ✅ True  |
| hello | ❌ False |
| world | ❌ False |

---

# 📁 Project Structure

```text
Recursive-check/
│
├── recursiveV1.ts
├── recursiveV2.ts
├── summary.txt
└── README.md
```

### File Descriptions

#### `recursiveV1.ts`

Contains the first recursive implementation.

Features:

* Compares the first and last characters.
* Creates a substring for the remaining middle part.
* Recursively checks the substring.
* Easy to understand and ideal for learning recursion.

#### `recursiveV2.ts`

Contains the optimized recursive implementation.

Features:

* Uses two indices (`left` and `right`).
* Avoids creating new substrings.
* More memory efficient.
* Preferred in professional software development.

#### `summary.txt`

Contains detailed notes about:

* Palindrome definition
* Recursive logic
* Base cases
* Recursive calls
* Complexity analysis
* Execution examples

#### `README.md`

Provides project documentation, usage instructions, and implementation details.

---

# 🎯 Objectives

The objectives of this project are:

* Understand recursion and recursive thinking.
* Learn how to reduce a problem into smaller subproblems.
* Implement recursive algorithms in TypeScript.
* Compare different recursive approaches.
* Analyze algorithm performance and complexity.
* Write clean and maintainable code.

---

# 🧠 Algorithm Explanation

A word is a palindrome if:

1. The first character equals the last character.
2. The remaining middle part is also a palindrome.

### Recursive Logic

```text
radar

r == r
 ↓
ada

a == a
 ↓
d

Single character
 ↓
Palindrome
```

Result:

```text
true
```

---

# 🛑 Base Cases

The recursion stops when:

### Empty String

```text
""
```

An empty string is considered a palindrome.

### Single Character

```text
"a"
```

A single character is always a palindrome.

In both situations:

```typescript
return true;
```

---

# 🔁 Version 1: Substring-Based Recursion

### Process

1. Compare the first and last characters.
2. If they differ, return `false`.
3. If they match, create a substring without those characters.
4. Recursively test the substring.

### Example

```text
radar
 ↓
ada
 ↓
d
 ↓
true
```

### Advantages

* Simple and intuitive.
* Excellent for understanding recursion.

### Disadvantages

* Creates a new string during each recursive call.
* Uses additional memory.

---

# 🚀 Version 2: Index-Based Recursion

### Process

Instead of creating substrings, use two pointers:

```typescript
left
right
```

The pointers move toward the center after each successful comparison.

### Example

```text
radar

left = 0
right = 4

r == r

left = 1
right = 3

a == a

left = 2
right = 2

Stop
```

### Advantages

* More efficient.
* No unnecessary string creation.
* Better memory usage.
* Preferred for real-world applications.

### Disadvantages

* Slightly more complex than Version 1.

---

# 📊 Complexity Analysis

## Version 1

### Time Complexity

```text
O(n)
```

### Space Complexity

```text
O(n)
```

Reason:

* New substrings are created during recursion.

---

## Version 2

### Time Complexity

```text
O(n)
```

### Space Complexity

```text
O(n)
```

Reason:

* Recursive calls still occupy stack memory.
* No additional substrings are created.

---

# 🧪 Test Cases

| Input      | Output |
| ---------- | ------ |
| radar      | true   |
| kayak      | true   |
| gag        | true   |
| php        | true   |
| level      | true   |
| hello      | false  |
| world      | false  |
| typescript | false  |

---

# ▶️ Running the Project

## Using ts-node

Install dependencies:

```bash
npm install -D typescript ts-node
```

Run Version 1:

```bash
npx ts-node recursiveV1.ts
```

Run Version 2:

```bash
npx ts-node recursiveV2.ts
```

---

## Using TypeScript Compiler

Compile:

```bash
npx tsc recursiveV1.ts
npx tsc recursiveV2.ts
```

Run:

```bash
node recursiveV1.js
node recursiveV2.js
```

---

# 📚 Concepts Covered

This project demonstrates:

* Recursion
* Base Cases
* Recursive Calls
* String Manipulation
* Character Comparison
* Algorithm Design
* Complexity Analysis
* TypeScript Development
* Code Documentation
* Debugging Techniques

---

# ✅ Conclusion

This project successfully implements a palindrome checker using two recursive approaches in TypeScript.

The first implementation focuses on simplicity and learning recursion, while the second implementation introduces an optimization by using index pointers instead of creating new substrings.

Both solutions provide a practical understanding of recursive algorithms and demonstrate how the same problem can be solved using different techniques with varying efficiency levels.
