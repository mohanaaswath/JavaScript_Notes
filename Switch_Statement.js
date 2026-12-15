//Switch statement is used to perform different actions based on different conditions. 
// It is an alternative to using multiple if...else statements.

//Basic example of switch statement:
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3: 
        console.log("Wednesday");
        break;     
}

//Switch statement with default case:
let fruit = "banana";
switch (fruit) {
    case "apple":
        console.log("This is an apple.");
        break;
    case "banana":
        console.log("This is a banana.");
        break;
    default:
        console.log("Unknown fruit.");
}

//Switch statement with multiple cases:
let color = "green";
switch (color) {
    case "red":
    case "blue":
    case "green":
        console.log("This is a primary color.");
        break;
    default:
        console.log("This is not a primary color.");
}

//Real time example of switch statement like IT Company:
let employeeType = "Manager";
switch (employeeType) {
    case "Manager":
        console.log("This is a Manager.");
        break;
    case "Developer":
        console.log("This is a Developer.");
        break;
    case "Designer":
        console.log("This is a Designer.");
        break;
    default:
        console.log("Unknown employee type.");
}

