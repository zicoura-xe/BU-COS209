// Explanation:
// ES6 introduced let and const to replace the older var.

// let allows you to declare block-scoped variables that can be reassigned.

// const is also block-scoped but is used for values that should not be reassigned.
// This improves code readability and prevents accidental overwriting of important values.

let x = 10;
const y = 20;
// y = 30;  Error
x = 15; //  Allowed
console.log(x, y); // 15 20