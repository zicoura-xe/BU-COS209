// Explanation:
// Arrow functions are a shorter way to write functions in ES6. 
// They are useful for concise operations and have an important 
// difference: they do not bind their own this, which means they inherit
//  this from the surrounding scope. This makes them particularly handy in callbacks or array methods.

const add = (a, b) => a + b;
console.log(add(5, 3)); // 8

