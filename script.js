    /*
        const customerName = "mohan"
        const productName = "laptop"
        const price = 50000
        const quantity = 2

        const oldMethod = "hello" + customerName + "!yourOrdered" + quantity + " "+productName + "for $"+(price*quantity) + "total"
        const NewMessage = `hello ${customerName} !yourOrdered ${quantity} ${productName} for$${price*quantity} total`

        console.log(oldMethod)
        console.log(NewMessage);

        const usage = 22
        const greeting = `you are ${usage}years old , in 10 years,you'll be ${usage+10}1`
        console.log(greeting)

destructing

    const object4 = {
    message:"good job",
    price:222
    }
    const{message,price}=object4
    console.log(message)
    console.log(price)

shortand method

    const object5 = {
        method : function function1() {
            console.log('method')
        }
        //method(){
        //   console.log('method')
        //}
    }
    console.log(object5)
    object5.method()
    */

   /* const myAge = 25
    const friendAge = 30
    console.log(myAge===25);
    console.log(myAge===friendAge);
    console.log(myAge!==friendAge)
    console.log(friendAge>myAge);
    console.log(myAge<20);
    console.log(myAge>=25);
    console.log(myAge<=24);*/
    
//real example
   
  /*const temperature = 72
  const isTooHot = temperature>75
  const isComfortable = temperature>=68
  console.log(isTooHot)
  console.log(isComfortable)
    
  const bankBalance = 150
  const itemCost = 200
  const canAfford = bankBalance>=itemCost
  console.log(canAfford)

  console.log(`can i afford this item ${canAfford}`);
  console.log(`is it too hot outside${isTooHot}`);*/
  

// basic if else

/*const temperature = 75;
if(temperature>80){
    console.log("Its hot! wear t-shirt");
}else{
    console.log("it not too hot wear long pants");
}*/

/*const grade = 85;
if(grade>=90){
    console.log("excellent ! you got an a")
}else if(grade>=80){
    console.log("good job you got a b")
}else if(grade>=70){
    console.log("you passed with a c")
}else if(grade>=60){
    console.log("you got a d consider studying more")
}else{
    console.log("you failed don't give up")
}

//real world ex
const userName = "mohan_123"
const password = "mohan123"
const isLoggedIn = false
if(userName==="mohan_123"&&password==="mohan123"){
    console.log("welcome back mohan!")
}else {
    console.log("invalid user namename or password , please try again")
}

const cartTotal = 150;
const isMember = true;
let finalPrice = cartTotal;

if (cartTotal > 100 && isMember) {
    finalPrice = cartTotal * 0.8;  // 20% member discount
    console.log(`Member discount applied! New total: $${finalPrice}`);
} else if (cartTotal > 100) {
    finalPrice = cartTotal * 0.9;  // 10% discount for orders over $100
    console.log(`Discount applied! New total: $${finalPrice}`);
} else {
    console.log(`Total: $${finalPrice}`);
}*/

//const age = 19
//if(age>=18)console.log("you are vote")

/*const age = 25
const haslicense = true
const hasinsurance = true
if(age>=16 && haslicense && hasinsurance){
    console.log("you are legally drive")
}else{
    console.log("you cannot drive yet")
}*/
  
/*const isWeekend = false
const isHoliday = true
const isVacation = false
if(isWeekend||isHoliday||isVacation){
    console.log("no work today!enjoy your day off!")
}
else{
    console.log("time to go to work")
}
    
const isLoggedin = false
const isGuest = !isLoggedin
console.log(`loggedin:${isLoggedin}`);
console.log(`isguest:${isGuest}`);*/

/*const customerAge = 30;
const isStudent = false;
const isSenior = customerAge>=65;
const isChild = customerAge<13;

let ticketPrice = 12.00;
if(isChild||isSenior){
  ticketPrice=8.00
  console.log("discount applied")
}else if(isStudent&&customerAge){
    ticketPrice=10.00
    console.log("student discount applied")
}
console.log(`ticket price:$${ticketPrice}`)
*/

/*const userName = ""
const displayName = userName||"Guest"
console.log(`welcome ${displayName}!`)
*/

/*const email = "user@example.com"
const password = "mypassword123"
const agreeTerm = true

const inValidform = email.includes("@")&&password.length>=8&&agreeTerm

if(inValidform){
    console.log("form is valid!creating account")
}else{
    console.log("please fixed the form error")
}*/

/*const fruits = ["apple","banana","orange","grape"]
const number = [1,5,10,15,20]
const mixedArray = ["mohan",25,true,"developer"]
const emptyArray = []
console.log(fruits);
console.log(number);
console.log(mixedArray);
console.log(emptyArray);

const lastFruits = fruits[fruits.length-1]
console.log(`lastfruits:${lastFruits}`)*/

/*const grade = [85,92,78,96,88]
let total = 0
for(let i=0;i<grade.length;i++){
    total+=grade[i]
}
const average = total/grade.length
console.log(`average grade:${average.toFixed(1)}`);*/

/*const favoriteColors = ["blue", "green", "purple", "red"];
const hasBlue = favoriteColors.includes("blue");      // true
const hasYellow = favoriteColors.includes("yellow");  // false

console.log(`Do I like blue? ${hasBlue}`);
console.log(`Do I like yellow? ${hasYellow}`);*/

let shoppingList = ["milk","bread","eggs"]
/*shoppingList.push("cheese")
shoppingList.unshift("butter")
console.log(shoppingList)//[ 'butter', 'milk', 'bread', 'eggs', 'cheese' ]

const lastitem = shoppingList.pop()
const firstitem = shoppingList.shift()
console.log(`removed:${lastitem}and${firstitem}`);//removed:cheeseandbutter
console.log(shoppingList)         */                 //[ 'milk', 'bread', 'eggs' ]

/*const hasbread = shoppingList.includes("bread")
const breadindex = shoppingList.indexOf("bread")
const notfound = shoppingList.indexOf("pizza")
console.log(`has bread :${hasbread}`)
console.log(`bread is at possible:${breadindex}`);*/

/*const listString = shoppingList.join(",")
const listWithAND = shoppingList.join("and")
console.log(`shopping list:${listString}`)
console.log(`shopping list:${listWithAND}`)
//shopping list:milk,bread,eggs
//shopping list:milkandbreadandeggs


const numbers = [1,2,3,4,5,6,7,8,9,10];
const firstthree = numbers.slice(0,3) //1,2,3
const lastthree = numbers.slice(-3)   // 8.9.10
const middle = numbers.slice(3,7)     // 4,5,6,7
console.log(`first three:${firstthree}`)
console.log(`original array unchanged :${numbers}`)

let colors = ["red","blue","green","yellow","purple"]
const remove = colors.splice(2,1)  
console.log(`removed:${remove}`)     //removed:green
console.log(`colors now:${colors}`)   //colors now:red,blue,yellow,purple

colors.splice(2,0,"orange","pink")
console.log(`colors with additions:${colors}`) // red,blue,orange,pink,yellow,purple

const countdown = [1,2,3,4,5]
countdown.reverse()
console.log(countdown);


const names = ["carrot","apple","banana","developer"]
names.sort()
console.log(`sorted names:${names}`)  //sorted names:apple,banana,carrot,developer

const scores = [85,92,78,96,88];
scores.sort((a,b)=>a-b)
console.log(`sorted scores:${scores}`)//sorted scores:78,85,88,92,96

// Real-world example: Managing a playlist
let playlist = ["Song A", "Song B", "Song C"];

// Add new songs
playlist.push("Song D");
playlist.unshift("Intro Song");
console.log(`Playlist: ${playlist.join(" -> ")}`);

// Remove a song you don't like
const songToRemove = "Song B";
const indexToRemove = playlist.indexOf(songToRemove);
if (indexToRemove !== -1) {
    playlist.splice(indexToRemove, 1);
    console.log(`Removed "${songToRemove}"`);
}
console.log(`Final playlist: ${playlist.join(" -> ")}`);
    // Playlist: Intro Song -> Song A -> Song B -> Song C -> Song D
     //Removed "Song B"
     //Final playlist: Intro Song -> Song A -> Song C -> Song D 

const person = {
    name: "Sarah Johnson",           // property: value
    age: 28,                        // properties are separated by commas
    email: "sarah@email.com",
    isEmployed: true,
    hobbies: ["reading", "hiking", "cooking"]  // properties can be any data type
};

// Accessing object properties - two ways
console.log(person.name);           // Dot notation: "Sarah Johnson"
console.log(person["email"]);       // Bracket notation: "sarah@email.com"

// The dot notation is more common and easier to read
console.log(`${person.name} is ${person.age} years old`);

// Changing property values
person.age = 29;                    // Sarah had a birthday!
person.city = "New York";           // Add a new property
console.log(person); 
  output:
     Sarah Johnson
sarah@email.com
Sarah Johnson is 28 years old
{
  name: 'Sarah Johnson',
  age: 29,
  email: 'sarah@email.com',
  isEmployed: true,
  hobbies: [ 'reading', 'hiking', 'cooking' ],
  city: 'New York'
}


// Real-world example: Product in an online store
const product = {
    id: 12345,
    name: "Wireless Headphones",
    price: 89.99,
    inStock: true,
    category: "Electronics",
    colors: ["black", "white", "blue"],
    ratings: {                      // Objects can contain other objects!
        average: 4.5,
        totalReviews: 324
    }
};

// Accessing nested object properties
console.log(`Average rating: ${product.ratings.average} stars`);
console.log(`Total reviews: ${product.ratings.totalReviews}`);

// Using objects in conditional statements
if (product.inStock && product.price < 100) {
    console.log(`${product.name} is available and affordable!`);
} else {
    console.log(`${product.name} might not be the best option right now.`);
}

//Average rating: 4.5 stars
//Total reviews: 324
//Wireless Headphones is available and affordable!

// Array of objects - very common pattern
const students = [
    { name: "Alex", grade: 85, subject: "Math" },
    { name: "Maria", grade: 92, subject: "Science" },
    { name: "John", grade: 78, subject: "History" }
];

// Accessing objects in an array
console.log(`${students[0].name} got ${students[0].grade} in ${students[0].subject}`);

// Looping through array of objects (we'll learn better ways later)
for (let i = 0; i < students.length; i++) {
    const student = students[i];
    console.log(`${student.name}: ${student.grade}% in ${student.subject}`)}

// Objects can have methods (functions as properties)
const calculator = {
    brand: "MathMaster",
    model: "Pro-2000",
    add: function(a, b) {
        return a + b;
    },
    multiply: function(a, b) {
        return a * b;
    }
};

console.log(`Calculator: ${calculator.brand} ${calculator.model}`);
console.log(`5 + 3 = ${calculator.add(5, 3)}`);
console.log(`4 × 7 = ${calculator.multiply(4, 7)}`); 


const bankAccount = {
    // Properties - describe the account
    accountNumber: "123456789",
    ownerName: "John Smith",
    balance: 1000,
    accountType: "checking",
    
    // Methods - what the account can do
    deposit: function(amount) {
        this.balance += amount;  // 'this' refers to the current object
        console.log(`Deposited ${amount}. New balance: ${this.balance}`);
    },
    
    withdraw: function(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
        } else {
            console.log("Insufficient funds!");
        }
    },
    
    getBalance: function() {
        return this.balance;
    },
    
    getAccountInfo: function() {
        return `Account ${this.accountNumber} belongs to ${this.ownerName}`;
    }
};

// Using object methods
console.log(bankAccount.getAccountInfo());
bankAccount.deposit(500);
bankAccount.withdraw(200);
console.log(`Current balance: ${bankAccount.getBalance()}`);

const user = {
    firstName : "mohan",
    LastName : "aswath",
    age : 25,
    email : "mohan@email.com"
}
const propertyName  = "firstName"
console.log(user[propertyName]);

console.log("age" in user);             // true
console.log("phone" in user);           // false
console.log(user.hasOwnProperty("email"))

const propertyNames = Object.keys(user)
const propertyValues = Object.values(user)
console.log("properties:",propertyNames);
console.log("values:",propertyValues);

user.phone = "555-1234";
user.city = "boston"
delete user.age;
console.log(user);*/



/* const shoppingCart = {
    items: [],
    total: 0,
    
    addItem: function(name, price, quantity = 1) {
        const item = {
            name: name,
            price: price,
            quantity: quantity,
            subtotal: price * quantity
        };
        this.items.push(item);
        this.calculateTotal();
        console.log(`Added ${quantity} ${name}(s) to cart`);
    },
    
    removeItem: function(name) {
        const index = this.items.findIndex(item => item.name === name); // finds the index of the item using findindex
        if (index !== -1) {
            this.items.splice(index, 1);
            this.calculateTotal();
            console.log(`Removed ${name} from cart`);                   //Uses: findIndex() to locate the item, splice() to remove it
        } else {                                               
            console.log(`${name} not found in cart`);
        }
    },
    
    calculateTotal: function() {
        this.total = 0;
        for (let i = 0; i < this.items.length; i++) {
            this.total += this.items[i].subtotal;
        }
    },
    
    showCart: function() {
        console.log("Shopping Cart:");
        if (this.items.length === 0) {
            console.log("Your cart is empty");
        } else {
            for (let i = 0; i < this.items.length; i++) {
                const item = this.items[i];
                console.log(`- ${item.name}: ${item.price} x ${item.quantity} = ${item.subtotal}`);
            }
            console.log(`Total: ${this.total.toFixed(2)}`);
        }
    }
};

// Using the shopping cart
shoppingCart.addItem("T-Shirt", 19.99, 2);
shoppingCart.addItem("Jeans", 49.99);
shoppingCart.addItem("Sneakers", 79.99);
shoppingCart.showCart();
shoppingCart.removeItem("Jeans");
shoppingCart.showCart();
                        */

/*const modernObject = {
    name:"modern object",
    oldMethod :function(){
        return "This is the old way"
    },
    newMethod(){
        return "this is the new way"
    }
}
console.log(modernObject.oldMethod() )
console.log(modernObject.newMethod());function celsiusToFahrenheit(celsius) {
    

function greetUser(){
    console.log("hello!welcome to our website");
    console.log("I am mohanaaswath")
}
greetUser();
greetUser();


function celsiusToFahrenheit(celsius) {
    const fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
}

function fahrenheitToCelsius(fahrenheit) {
    const celsius = (fahrenheit - 32) * 5/9;
    return celsius;
}

// Using the temperature converters
const tempC = 25;
const tempF = celsiusToFahrenheit(tempC);
console.log(`${tempC}°C is ${tempF.toFixed(1)}°F`);

const tempF2 = 77;
const tempC2 = fahrenheitToCelsius(tempF2);
console.log(`${tempF2}°F is ${tempC2.toFixed(1)}°C`);


function isValidEmail(email) {
    // Simple email validation
    if (email.includes("@") && email.includes(".") && email.length > 5) {
        return true;
    } else {
        return false;
    }
}
const email1 = "user@example.com";
const email2 = "invalid-email";

if (isValidEmail(email1)) {
    console.log(`${email1} is a valid email`);
} else {
    console.log(`${email1} is not a valid email`);
}

if (isValidEmail(email2)) {
    console.log(`${email2} is a valid email`);
} else {
    console.log(`${email2} is not a valid email`);
}*/

/*function CreateUserProfile(name,age=18,country="unknown"){
    return{
        name:name,
        age:age,
        country:country,
        profileCreated:new Date().toLocaleDateString() //to date will be store
    }
}

const profile1 = CreateUserProfile("mohan",25,"hosur");
const profile2 = CreateUserProfile("mythili");
console.log(profile1);
console.log(profile2);*/
/*output:
            {
                name: 'mohan',
                age: 25,
                country: 'hosur',
                profileCreated: '12/9/2025'
        }
        {
        name: 'mythili',
        age: 18,
        country: 'unknown',
        profileCreated: '12/9/2025'
        }  */
/* const multiply = function(x, y) {
    return x * y;
};

console.log(`4 × 6 = ${multiply(4, 6)}`);
 function calculateCircleArea(radius) {
    const pi = 3.14159;
    return multiply(pi, multiply(radius, radius));  // π × radius²
}
console.log(`Circle with radius 5 has area: ${calculateCircleArea(5).toFixed(2)}`);

function introduce(name,age,hobby){
    console.log(`Hi! I'm ${name}, I'm ${age} years old, and I love ${hobby}.`)
}
introduce("mohan",20,"front-end developer")   //Hi! I'm mohan, I'm 20 years old, and I love front-end developer.


function createGreeting(name = "friend", timeOfDay = "day") {
    return `Good ${timeOfDay}, ${name}! Hope you're doing well.`;
}

console.log(createGreeting("mohan", "morning"));  // Uses both arguments
console.log(createGreeting("Bob"));               // Uses default for timeOfDay
console.log(createGreeting());  

function calculateAverage(...numbers) {
    // ...numbers collects all arguments into an array
    console.log(`Calculating average of: ${numbers}`);
    
    if (numbers.length === 0) {
        return 0;
    }
    
    let sum = 0;                         //i=i+1
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];                
    }                                                      //85+92+78+96 = 351/4 = 87.75
    
    return sum / numbers.length;
}

// Can pass any number of arguments
console.log(`Average: ${calculateAverage(85, 92, 78, 96)}`);        // 4 numbers  //0+1=1  1+1=2  2+1=3 3+1=4
console.log(`Average: ${calculateAverage(100, 95)}`);               // 2 numbers
console.log(`Average: ${calculateAverage(88)}`);                    // 1 number
console.log(`Average: ${calculateAverage()}`);       */              // no numbers

/*function sendNotification(recipient, message, urgency = "normal", ...tags) {
    const urgencyLevels = {
        low: "📝",
        normal: "📧", 
        high: "⚠️",
        critical: "🚨"
    };
    
    const icon = urgencyLevels[urgency] || "📧";
    const tagString = tags.length > 0 ? ` [Tags: ${tags.join(", ")}]` : "";
    
    console.log(`${icon} TO: ${recipient}`);
    console.log(`MESSAGE: ${message}${tagString}`);
    console.log(`PRIORITY: ${urgency.toUpperCase()}`);
    console.log("---");
}

// Different ways to call the same function
sendNotification("john@email.com", "Your order has shipped!");
sendNotification("admin@company.com", "Server maintenance required", "high");
sendNotification("team@startup.com", "Meeting at 3 PM", "normal", "meeting", "urgent", "today");
 
outPut : 
    📧 TO: john@email.com
    MESSAGE: Your order has shipped!
PRIORITY: NORMAL
---
⚠️ TO: admin@company.com
MESSAGE: Server maintenance required
PRIORITY: HIGH
---
📧 TO: team@startup.com
MESSAGE: Meeting at 3 PM [Tags: meeting, urgent, today]
PRIORITY: NORMAL 
---  
*/

/*function createUserCard({name,email,age,department="general"}){
      return `
         ${name.padEnd(27)},
         ${email.padEnd(27)},
         age:${age.toString().padEnd(22)},
         dept:${department.padEnd(21)}
      `
}

const userData = {
    name:"mohan",
    email:"mohan2212200@gmail.com",
    age:32,
    department:"marketing"
}
console.log(createUserCard(userData))

console.log(createUserCard({
    name:"mohan123",
    email:"mohan123@gmail.com",
    age:23
}))

function validateForm(data, requiredFields = [], options = {}) {
    const {
        minPasswordLength = 8,
        requireEmail = true,
        allowEmptyOptional = true
    } = options;
    
    const errors = [];
    
    // Check required fields
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === "") {
            errors.push(`${field} is required`);
        }
    }
    
    // Check email format if provided
    if (requireEmail && data.email && !data.email.includes("@")) {
        errors.push("Email must be valid");
    }
    
    // Check password length if provided
    if (data.password && data.password.length < minPasswordLength) {
        errors.push(`Password must be at least ${minPasswordLength} characters`);
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}
// Testing form validation
const formData = {
    username: "johnsmith",
    email: "john@email.com",
    password: "short",
    age: 25
};

const validationResult = validateForm(
    formData, 
    ["username", "email", "password"], 
    { minPasswordLength: 10, requireEmail: true }
);

console.log("Validation result:", validationResult);  
function addTwoNumbers(a, b) {
    const sum = a + b;
    return sum;  // Send the result back
    // Any code after return won't run!
}
const result = addTwoNumbers(5, 3);  // result gets the returned value (8)
console.log(`The sum is: ${result}`);

// Function without return - returns undefined by default
function sayHello(name) {
    console.log(`Hello, ${name}!`);
    // No return statement = returns undefined
}

const greeting = sayHello("Alice");  // greeting will be undefined
console.log(`Return value: ${greeting}`);  // "Return value: undefined"  
// / Multiple return points - different exits based on logic
function checkPassword(password) {
    if (password.length < 8) {
        return {
            valid: false,
            message: "Password must be at least 8 characters long"
        };
    }
    
    if (!password.includes("@") && !password.includes("!") && !password.includes("#")) {
        return {
            valid: false,
            message: "Password must contain at least one special character (@, !, or #)"
        };
    }
    
    if (password.toLowerCase() === password) {
        return {
            valid: false,
            message: "Password must contain at least one uppercase letter"
        };
    }
    
    // If we get here, password passed all checks
    return {
        valid: true,
        message: "Password is strong!"
    };
}

// Testing password validation
const passwords = ["short", "thisisalongpassword", "LongPassword!", "weak"];

passwords.forEach(pwd => {
    const result = checkPassword(pwd);
    console.log(`"${pwd}": ${result.message}`);
});



function calculateOrder(items, taxRate = 0.08, discountPercent = 0) {
    if (!items || items.length === 0) {
        return {
            success: false,
            message: "No items in cart"
        };
    }
    
    let subtotal = 0;
    const itemDetails = [];
    
    // Calculate subtotal and prepare item details
    for (let item of items) {
        if (!item.price || !item.quantity || item.price < 0 || item.quantity < 1) {
            return {
                success: false,
                message: `Invalid item: ${item.name || 'Unknown item'}`
            };
        }
        
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        itemDetails.push({
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            total: itemTotal
        });
    }
    
    // Apply discount
    const discountAmount = subtotal * (discountPercent / 100);
    const afterDiscount = subtotal - discountAmount;
    
    // Calculate tax
    const taxAmount = afterDiscount * taxRate;
    const finalTotal = afterDiscount + taxAmount;
    
    // Return comprehensive order summary
    return {
        success: true,
        orderSummary: {
            items: itemDetails,
            subtotal: Math.round(subtotal * 100) / 100,
            discountPercent: discountPercent,
            discountAmount: Math.round(discountAmount * 100) / 100,
            taxRate: taxRate * 100,
            taxAmount: Math.round(taxAmount * 100) / 100,
            finalTotal: Math.round(finalTotal * 100) / 100
        }
    };
}

// Test the order calculator
const shoppingCart = [
    { name: "T-Shirt", price: 19.99, quantity: 2 },
    { name: "Jeans", price: 49.99, quantity: 1 },
    { name: "Sneakers", price: 79.99, quantity: 1 }
];

const orderResult = calculateOrder(shoppingCart, 0.08, 10);  // 8% tax, 10% discount

if (orderResult.success) {
    const order = orderResult.orderSummary;
    console.log("Order Summary:");
    console.log(`Subtotal: ${order.subtotal}`);
    console.log(`Discount (${order.discountPercent}%): -${order.discountAmount}`);
    console.log(`Tax (${order.taxRate}%): ${order.taxAmount}`);
    console.log(`Final Total: ${order.finalTotal}`);
} else {
    console.log(`Error: ${orderResult.message}`);
}

//Order Summary:
//Subtotal: 169.96
//Discount (10%): -17
//Tax (8%): 12.24
//Final Total: 165.2  

const gobalMessage = " i am MOHAN ASWATH "
let gobulCounter = 0

function demostrateScope(){
    const localMessage = " i only exist inside the function"
    let functionVariable = "me too"

    console.log(gobalMessage)
    console.log(localMessage)

    gobulCounter++

    if(true){
        let blockVariable =  "i only exist inside the if blrock"
        const anotherBlockvar = "same here"

        console.log(gobalMessage)
        console.log(localMessage);
        console.log(blockVariable)
    }
    //console.log(blockVariable)
}
demostrateScope()
console.log(gobalMessage)
console.log(gobulCounter)
//console.lof(localMessage)

function outerfunction(){
    const outervariable = "i am in the outer function";

    function innerfunction(){
        const innervariable = "i am in the innerfunction"

        console.log(outervariable);
        console.log(innervariable)
        console.log(gobalMessage)
    }

    innerfunction()
    //console.log(innervariable)
}
outerfunction() 

function createSecureCounter() {
    let count = 0;              // Private variable - only accessible inside
    let maxCount = 100;         // Another private variable
    
    return {
        increment: function() {
            if (count < maxCount) {
                count++;
                return count;
            } else {
                return "Maximum count reached!";
            }
        },
        
        decrement: function() {
            if (count > 0) {
                count--;
                return count;
            } else {
                return "Cannot go below zero!";
            }
        },
        
        getValue: function() {
            return count;
        },
        
        reset: function() {
            count = 0;
            return "Counter reset to 0";
        }
    };
}

const myCounter = createSecureCounter();
console.log(myCounter.increment());  // 1
console.log(myCounter.increment());  // 2
console.log(myCounter.getValue());   // 2
console.log(myCounter.reset());      // "Counter reset to 0"
//console.log(count);              // ❌ Error! count is private


const shoppingCartModule = (function() {
    // Private variables and functions
    let items = [];
    let total = 0;
    
    function calculateTotal() {
        total = 0;
        for (let item of items) {
            total += item.price * item.quantity;
        }
    }
    
    function findItemIndex(name) {
        return items.findIndex(item => item.name === name);
    }
    
    // Public interface - what the outside world can access
    return {
        addItem: function(name, price, quantity = 1) {
            const existingIndex = findItemIndex(name);
            
            if (existingIndex !== -1) {
                items[existingIndex].quantity += quantity;
            } else {
                items.push({ name, price, quantity });
            }
            
            calculateTotal();
            return `Added ${quantity} ${name}(s) to cart`;
        },
        
        removeItem: function(name) {
            const index = findItemIndex(name);
            
            if (index !== -1) {
                items.splice(index, 1);
                calculateTotal();
                return `Removed ${name} from cart`;
            }
            
            return `${name} not found in cart`;
        },
        
        getCart: function() {
            return {
                items: [...items],  // Return a copy, not the original
                total: total,
                itemCount: items.length
            };
        },
        
        clearCart: function() {
            items = [];
            total = 0;
            return "Cart cleared";
        }
    };
})(); 

console.log(shoppingCartModule.addItem("Apple", 1.50, 3));
console.log(shoppingCartModule.addItem("Banana", 0.75, 2));
console.log(shoppingCartModule.getCart());
//console.log(items);    */

/*
// / Scope best practices example
function processUserData(userData) {
    // Validate input at the top
    if (!userData || typeof userData !== 'object') {
        return { success: false, error: "Invalid user data" };
    }
    
    // Use block scope to limit variable lifetime
    let processedData;
    
    {
        // This block limits the scope of temporary variables
        const tempName = userData.name?.trim() || "Unknown";
        const tempEmail = userData.email?.toLowerCase() || "";
        const tempAge = parseInt(userData.age) || 0;
        
        processedData = {
            name: tempName,
            email: tempEmail,
            age: tempAge,
            isValid: tempName !== "Unknown" && tempEmail.includes("@") && tempAge > 0
        };
        
        // tempName, tempEmail, tempAge are automatically cleaned up here
    }
    
    return { success: true, data: processedData };
}

// Test the function
const result = processUserData({ name: "  John Doe  ", email: "JOHN@EMAIL.COM", age: "25" });
console.log(result);

*/


//for loop
//for(let i= 0 ; i < 5 ; i++){
//    console.log(`Loop iteration ${i}`)
// }

/* Loop iteration 0
Loop iteration 1
Loop iteration 2
Loop iteration 3
Loop iteration 4 */

//for(let i=5;i>=1;i--){
//     console.log(`Countdown: ${i}`);
// }

//const fruits = ["apple","banana","grape","orange"]
//for(let i=0 ; i < fruits.length ; i++){
  //  console.log(`Fruit ${i + 1} : ${fruits[i]}`)
// }

// Fruit 1 : apple
// Fruit 2 : banana
// Fruit 3 : grape
// Fruit 4 : orange 

/*let count = 0
while(count<3){
    console.log(`while loop count:${count}`)
    count++
}

let attempts = 0
const maxAttempts = 3;
const correctPassword = "secret123";
let userPassword = "wrong";

while(attempts<maxAttempts && userPassword !==correctPassword){
    attempts++;
 
    console.log(`attempt ${attempts}: Password "${userPassword}" is incorrect`);

    if(attempts === 1)userPassword="password";
    else if(attempts === 2)userPassword="secret123";
}

if(userPassword === correctPassword){
    console.log("login successful")
}else {
    console.log("Account locked due to too many failed attempts")
}
*/

const students = [
    { name: "Alice", grade: 85, subject: "Math", age: 20 },
    { name: "Bob", grade: 92, subject: "Science", age: 19 },
    { name: "Charlie", grade: 78, subject: "History", age: 21 },
    { name: "Diana", grade: 96, subject: "Math", age: 20 },
    { name: "Eve", grade: 88, subject: "Science", age: 22 }
];

students.forEach(function(student,index){
    console.log(`${index + 1}. ${student.name} scored ${student.grade}% in ${student.subject}`)
})
