
// Explanation:
// Destructuring allows you to extract values from arrays or objects and assign them directly to variables.
//  This avoids repetitive code and improves readability. 
//  It can also be used with default values, making it safer when dealing with objects that may not have all properties.

let [a, b] = [10, 20];
let { name, age } = { name: "Ada", age: 25 };
console.log(a, b);      // 10 20
console.log(name, age); // Ada 25

