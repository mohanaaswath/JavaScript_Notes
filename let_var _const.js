const NAME = 'MOHANA ASWATH'
let age = 25
var fname = "alex"

console.log(NAME)
console.log(age)
console.log(fname)

age = 26
console.log(age)

//let , var and const are used to declare variables in JavaScript.
//var : var is function scoped and can be redeclared and updated.
var continent = "Australia"
//var continent = "Asia" redeclaring continent is allowed since it was declared with var
//continent = "Asia" reassigning a new value to continent is allowed since it was declared with var
console.log(continent) 

//let : let is block scoped and can be updated but not redeclared within the same scope.
let country = "India"
country = "USA" // reassigning a new value to country is allowed since it was declared with let
//let country = "Canada" // redeclaring country is not allowed since it was declared with let
console.log(country)

//const : const is block scoped and cannot be updated or redeclared.
const GF = "MMR"
//GF = "unknown" // reassigning a new value to GF is not allowed since it was declared with const
//const GF = "MMR" // redeclaring GF is not allowed since it was declared with const
console.log(GF)


// Difference between var, let and const in JavaScript:
// 1. Scope: var is function scoped, while let and const are block scoped.
// 2. Redeclaration: var can be redeclared, while let and const cannot be redeclared within the same scope.
// 3. Reassignment: var and let can be reassigned, while const cannot be reassigned after its initial assignment.

// Const real world example
const PI = 3.14159
const radius = 5
const area = PI * radius * radius
console.log("Area of circle with radius " + radius + " is: " + area)

// Let real world example
let temperature = 25
temperature = 30
console.log("Current temperature is: " + temperature + "°C")