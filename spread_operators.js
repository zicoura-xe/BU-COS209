
// Explanation:
// The spread operator (...) allows you to expand arrays or objects.
//  For arrays, it helps combine or copy elements. For objects, it lets you merge properties or create shallow copies easily. 
//  It reduces the need for manual loops or functions like Object.assign().

// Code:

let arr1 = [1, 2];
let arr2 = [3, 4];
let combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4]

let obj1 = { a: 1, b: 2 };
let obj2 = { b: 99, c: 3 };
let merged = { ...obj1, ...obj2 };
console.log(merged); // { a: 1, b: 99, c: 3 }