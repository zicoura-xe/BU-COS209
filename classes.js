// Explanation:
// Classes in ES6 provide a cleaner and more structured way to create objects and handle inheritance. 
// They act as blueprints for objects, supporting constructors (for initializing values) 
// and methods (functions that belong to the class).
//  Classes can also extend other classes, making inheritance simpler compared to traditional
//   prototype-based JavaScript.


class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

let dog = new Animal("Buddy");
dog.speak(); // Buddy makes a sound.
