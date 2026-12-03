//What is Hosting in JavaScript?
//Hoisting is JavaScript's behavior of processing variable and function declarations before executing the code.
//JavaScript prepares declarations before running your code. This can make it look like variables and functions are moved to the top of their scope.
//Important: JavaScript does not physically move your code to the top. Hoisting is how the JavaScript engine handles declarations during execution.

//Real-world example
//Imagine you're attending a college exam.
//The college prepares the student registration list before the exam.
//Your name is already registered.
//But you cannot necessarily access your exam results before writing the exam.

//Hosting with var:
console.log(x); // Output: undefined
var x = 5;
console.log(x); // Output: 5


//Hosting with let:
console.log(y); // Output: ReferenceError: Cannot access 'y' before initialization
let y = 10;
//console.log(y); // Output: 10


//Hosting with const:
console.log(z); // Output: ReferenceError: Cannot access 'z' before initialization
const z = 15;
//console.log(z); // Output: 15


//Function Hosting:
//JavaScript also supports function hoisting.
//There are two important types : Function Declaration and Function Expression.

//Function Declaration:
greet();
function greet() {
    console.log("Hello Bro!");
} 
// Output: Hello Bro!

//Function Expression:
greet2(); // Output: TypeError: greet2 is not a function
var greet2 = function() { 
    console.log("Hello Bro!");
} 
// output :TypeError: greet2 is not a function 
//why? : Function expressions are not hoisted, so the variable is declared but not initialized until the assignment is reached.