/*function greet(name){
    console.log("Hello:"+name)
}
greet("mohan ") */

// function  createUserprofile(name , age=18 , country="unkown"){
//     return{
//         name:name,
//         age:age,
//         country:country,
//         profileCreated: new Date().toLocaleDateString()
//     }
// }
// const profile1 = createUserprofile("mohan" , 25 , "usa")
// const profile2 = createUserprofile("mythili")

// console.log(profile1)
// console.log(profile2)

// const numbers = [1,2,3,4,5]
// const double = numbers.map(n=>n*2)
// const doubled1 = numbers.map((n)=>n*2)
// const combine = numbers.map((n,index)=>`${index}:${n}`)
// console.log(double);
// console.log(doubled1);
// console.log(combine);


// const products = [
//     { name: 'Phone', price: 699, category: 'Electronics' },
//     { name: 'Book', price: 15, category: 'Education' },
//     { name: 'Laptop', price: 1299, category: 'Electronics' }
// ];

// // Filter expensive items
// const expensive = products.filter(product => product.price > 100);

// // Get just the names
// const names = products.map(product => product.name);

// console.log(expensive);
// console.log(names);


// function num (n, callback){
//     return callback(n)
// }
// const double = (n) => n*2
// console.log(num(5,double));


// function person(name,age){
//    this.name = name
//    this.age = age
// }
// const user = new person ("mohan" , 22)
// console.log(user.name);
// console.log(user.age);

// function * numbers(){
//     yield 1
//     yield 2
//     yield 3
// }
// const gen = numbers()
// console.log(gen.next().value);
// console.log(gen.next().value)


// class foo {
//     overloadableFunction(){
//         let function1 = function(arg1){
//             console.log("function 1 calles with "+ "arguments:"+arg1)
//             return arg1
//         }
//         let function2 = function(arg1,arg2){
//             console.log("function 2 called with"+"argument:"+arg1+"and"+arg2);
//             return arg1+arg2
//         }
//         let function3 =function(arg1){
//             let concatenated_arguments = " ",temp = " "
//             for(let i=0;i<arg1.length;i++){
//                 concatenated_arguments = concatenated_arguments+arg1
//             }
//             for(let i=0;i<arg1.length;i++){
//                  temp = temp+" "+arg1[i]
//             }
//             console.log("functional 3 called with this "+"array as an arguments:["+temp+"]");
//             console.log("output of log is : ");
//         }
//         if(arguments.length===1&& Array.isArray(arguments[0])){
//             return function3(arguments[0])
//         }else if(arguments.length===2){
//             return function2(arguments[0], arguments[1])
//         }else if(arguments.length===1 &&! Array.isArray(arguments[0])){
//             return function1(arguments[0])
//         }
//     }
// }

// let object = new foo()

// console.log(object.overloadableFunction.function("geeks"));
// console.log(object.overloadableFunction.function("geeks","for"));
// console.log(object.overloadableFunction.function("geeks","for","geeks"));

// Creating a class  "foo"
// class foo {

//     // Creating an overloadable method/function.
//     overloadableFunction() {

//         // Define three overloaded functions
//         let function1 = function (arg1) {
//             console.log("Function1 called with"
//                     + " arguments : " + arg1);
//             return arg1;
//         };

//         let function2 = function (arg1, arg2) {
//             console.log("Function2 called with"
//                     + " arguments : " + arg1 
//                     + " and " + arg2);
//             return arg1 + arg2;
//         };

//         let function3 = function (arg1) {
//             let concatenated__arguments = " ", temp = " "

//             // Concatenating all the arguments 
//             // and storing them into a string
//             for (let i = 0; i < arg1.length; i++) {
//                 concatenated__arguments = 
//                     concatenated__arguments + arg1[i]
//             }

//             /* Just ignore this loop and temp letiable, 
//                we are using this loop to concatenate 
//                arguments with a space between them */
//             for (let i = 0; i < arg1.length; i++) {
//                 temp = temp + " " + arg1[i]
//             }

//             console.log("Function3 called with this"
//                 + " array as an argument : [" + temp + "]");
//             console.log("Output of log is : ")

//             // Returns concatenated argument string
//             return concatenated__arguments; 
//         };

//         /* Here with the help of the length of the
//            arguments and the type of the argument 
//            passed ( in this case an Array ) we 
//            determine which function to be executed */
//         if (arguments.length === 1 
//                 && Array.isArray(arguments[0])) {
//             return function3(arguments[0]);
//         } else if (arguments.length === 2) {
//             return function2(arguments[0], arguments[1]);
//         } else if (arguments.length === 1 
//                 && !Array.isArray(arguments[0])) {
//             return function1(arguments[0]);
//         }
//     }
// }

// // Driver Code

// // Instantiate an object of the "foo" class
// let object = new foo();

// // Call the overloaded functions using the
// // function overloadableFunction(...)
// // We are passing 1 argument so executes function1
// console.log(object.overloadableFunction("Geeks"));

// // We are passing two arguments so executes function2
// console.log(object.overloadableFunction("Geeks", "for"));

// // We are passing an array so executes function3
// console.log(object.overloadableFunction(
//                 ["Geeks", "for", "Geeks"]));



// function myFunction(callback) {
//     setTimeout(() => {
//         const data = { name: "Aman", age: 21 };
//         callback(data);
//     }, 3000);
// }

// myFunction((data) => {
//     console.log("Data:", data);
// });



// function mydata() {

//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const data = { name: "Rohit", age: 23 };
//             resolve(data);
//         }, 2000);
//     });
// }

// mydata()
//     .then((data) => {
//         console.log("Data:", data);
//     })
//     .catch((error) => {
//         console.error("Error:", error);
//     });


function calc(a, b, callback) {
    return callback(a, b);
}

function add(x, y) {
    return x + y;
}

function mul(x, y) {
    return x * y;
}

console.log(calc(5, 3, add));    
console.log(calc(5, 3, mul));