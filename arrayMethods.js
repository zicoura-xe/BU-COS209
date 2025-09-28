
// Explanation:
// ES6 enhanced arrays with built-in methods that make data manipulation easier:

// map() transforms each element and returns a new array.

// filter() creates a new array with elements that meet a condition.

// reduce() reduces an array to a single value (like a sum).
// These methods are preferred over manual loops for clarity and conciseness.
let nums = [1, 2, 3, 4];
let squares = nums.map(n => n * n);
let evens = nums.filter(n => n % 2 === 0);
console.log(squares); // [1, 4, 9, 16]
console.log(evens);   // [2, 4]

