//  In javascript, the ternary operator is a shorthand way of writing an if-else statement. 
// It takes three operands: a condition, an expression to execute if the condition is true, and an expression to execute if the condition is false. 

// The syntax is as follows:
// condition ? expressionIfTrue : expressionIfFalse;

//Basic Example:
let age = 18;
let canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote); // Output: Yes, you can vote.
//In this example, the condition checks if the age is greater than or equal to 18. If it is true, the expression "Yes, you can vote." is executed; otherwise, "No, you cannot vote." is executed.

//Another Example:
let number = 10;
let result = (number % 2 === 0) ? "Even" : "Odd";
console.log(result); // Output: Even
//Here, the condition checks if the number is even. If true, it returns "Even"; otherwise, it returns "Odd".

//Ternary Multiple Conditions:In some cases, you may want to check multiple conditions using nested ternary operators. However, be cautious as it can make the code less readable.
let score = 85;
let grade = (score >= 90) ? "A" : (score >= 80) ? "B" :(score >= 70) ? "C" :"D";
console.log(grade); // Output: B
//In this example, the score is checked against multiple conditions to determine the grade. If the score is 90 or above, it returns "A"; if it's between 80 and 89, it returns "B"; if it's between 70 and 79, it returns "C"; otherwise, it returns "D"


//Real Time Example:
let userRole = "admin";
let accessLevel = (userRole === "admin") ? "Full Access" : (userRole === "editor") ? "Limited Access" : "No Access";
console.log(accessLevel); // Output: Full Access
//In this real-time example, the user's role is checked to determine their access level. If the role is "admin", it returns "Full Access"; if it's "editor", it returns "Limited Access"; otherwise, it returns "No Access".

