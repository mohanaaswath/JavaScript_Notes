// const person = {
//     name : "mohana aswath",
//     age : 22,
//     email : "mohan@gmail.com",
//     isEmployee : true,
//     hobbies : ["cooking", "cooding" , " singing "]
// }
// console.log(person.name);  // dot notation
// console.log(person["email"]); // bracket notation
// console.log(`${person.name} is ${person.age} years old`);

// person.age = 24;
// person.city = "hosur"   // add new property
// console.log(person)

// const calculator = {
//     brand : "mohan",
//     model : "pro-20000",
//     add : function(a,b){
//         return a+b
//     },
//     multiply : function(a,b){
//         return a*b
//     }
// }
// console.log(`Calculator: ${calculator.brand} ${calculator.model}`);
// console.log(`5 + 3 = ${calculator.add(5, 3)}`);
// console.log(`4 × 7 = ${calculator.multiply(4, 7)}`);

// const students = [
//   {
//     name: " mohan",
//     grade: 85,
//     subject: "maths ",
//   },
//   {
//     name: " nithin",
//     grade: 80,
//     subject: "science ",
//   },
//   {
//     name: " ram",
//     grade: 75,
//     subject: "english ",
//   },
// ];

// console.log(
//   `${students[0].name} got ${students[0].grade} in ${students[0].subject}`
// );

// for (let i = 0; i < students.length; i++) {
//   const student = students[i];
//   console.log(`${student.name}:${student.grade} in ${student.subject}`);
// }



const shoppingCart = {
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
        const index = this.items.findIndex(item => item.name === name);
        if (index !== -1) {
            this.items.splice(index, 1);
            this.calculateTotal();
            console.log(`Removed ${name} from cart`);
        } else {
            console.log(`${name} not found in cart`);
        }
    },
    
    calculateTotal : function() {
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


shoppingCart.addItem("T-Shirt", 19.99, 2);
shoppingCart.addItem("Jeans", 49.99);
shoppingCart.addItem("Sneakers", 79.99);
shoppingCart.showCart();
shoppingCart.removeItem("Jeans");
shoppingCart.showCart();

// Object method shorthand (modern JavaScript)
const modernObject = {
    name: "Modern Object",
    
    // Old way to write methods
    oldMethod: function() {
        return "This is the old way";
    },
    
    // New shorthand way (same functionality)
    newMethod() {
        return "This is the new way";
    }
};

console.log(modernObject.oldMethod());
console.log(modernObject.newMethod());

