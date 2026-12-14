//Class : In javascript, a class is a blueprint for creating objects. 
// It encapsulates data and behavior related to that data. 
// Classes were introduced in ECMAScript 6 (ES6) and provide a more structured way to create objects compared to the traditional prototype-based approach.

//In class , we can use constructor method to initialize the object properties.

//Example : 
class Person {
    constructor(name, age) {
        this.name = name; // property
        this.age = age;   // property
    }
}
const person1 = new Person("Mohana Aswath", 30);
const person2 = new Person("Mythili", 25);
console.log(person1.name);
console.log(person1.age);
console.log(person2.name);
console.log(person2.age);

//In class , we can use super keyword to call the parent class constructor and methods from the child class.

//Example :
class Student extends Person {
    constructor(name, age, grade) {
        super(name, age); // Call the parent class constructor
        this.grade = grade; // property
    } 
} 
const student1 = new Student("Vishwa", 20, "A");
console.log(student1.name); // Output: Vishwa
console.log(student1.age);  // Output: 20
console.log(student1.grade); // Output: A

//Static class methods are called on the class itself, rather than on instances of the class.

//Example :
class Calculator {
    static add(a, b) {
        return a + b;
    }
}
console.log(Calculator.add(5, 3)); // Output: 8

//Another example :
class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    // Static method to calculate the area of the circle
    static calculateArea(radius) {
        return Math.PI * radius * radius;
    }
}
console.log(Circle.calculateArea(5)); // Output: 78.53981633974483

//Real-World Example :
class BankAccount {
    constructor(accountNumber, accountHolder, balance) {
        this.accountNumber = accountNumber; // property
        this.accountHolder = accountHolder; // property
        this.balance = balance; // property
    }
    // Method to deposit money into the account
    deposit(amount) {
        this.balance += amount;
    }
    // Method to withdraw money from the account
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Insufficient funds");
        }
    }
}
const account1 = new BankAccount("123456", "Mohana Aswath", 1000);
account1.deposit(500);
console.log(account1.balance);
console.log(account1.accountHolder);
account1.withdraw(200);
console.log(account1.balance);
account1.withdraw(2000); // Insufficient funds

