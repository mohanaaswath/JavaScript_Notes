//In javascript , an arrow function is a concise way to write functions using the "=>" syntax.
//It allows for shorter syntax and does not have its own "this" context, making it useful in certain situations.

//Example of an basic arrow function:
const add = (a, b) => a + b;
console.log(add(2, 3)); // Output: 5

//Example of an arrow function with no parameters:
const greet = () => console.log("Hello, World!");
greet(); // Output: Hello, World!

//Example of an arrow function with a single parameter:
const square = x => x * x;
console.log(square(4)); // Output: 16

//Example of an arrow function with multiple parameters:
const multiply = (a, b) => a * b;
console.log(multiply(3, 5)); // Output: 15

//Example of an arrow function returning an object:
const createPerson = (name, age) => ({ name: name, age: age });
console.log(createPerson("Mohan", 20)); // Output: { name: 'Mohan', age: 20 }

//Normal function vs Arrow function:
//Normal function has its own "this" context, while arrow function does not.
function Person(name) { 
    this.name = name;
}
let person1 = new Person("Mohan");
console.log(person1.name); // Output: Mohan
//Arrow function does not have its own "this" context, so it uses the "this" value from the enclosing lexical context.
const Sum = (a, b) => a + b;
const result = Sum(5, 10);
console.log(result); // Output: 15
