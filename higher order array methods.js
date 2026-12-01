// normal foreach and map methods:
//for each method
let names = ["mohan","aswath","ram","anbu","kumar"]   
names.forEach(print) // (value: string, index: number, array: string[])
function print(currentElement,index,totalArray){
    console.log(currentElement,index,totalArray)
}
/* 
  output:
    mohan 0 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
    aswath 1 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
    ram 2 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
    anbu 3 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
    kumar 4 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
*/

//map method 
 names.map(function(currentElement,index,totalArray){
     console.log(currentElement,index,totalArray)
 })
 /*
  mohan 0 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
aswath 1 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
ram 2 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
anbu 3 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]
kumar 4 [ 'mohan', 'aswath', 'ram', 'anbu', 'kumar' ]

 */

//different between foreach and map method:
   let fruits = ["apple", "orange","banana","watermelon"]
   let newarr = fruits.forEach((customElements)=>{
     console.log(customElements.toUpperCase())//modifying or update pannikilam
    return customElements
   })
   console.log(newarr)
   let newarr1 = fruits.map((customElements)=>{
    return customElements
   })
   console.log(newarr1)
    /*
      output:
         APPLE
         ORANGE
         BANANA
         WATERMELON
         undefined
         [ 'apple', 'orange', 'banana', 'watermelon' ]
     */

// chaining method only map method not foreach methods      

let abcdef= ["one","two","three","four","five","six","seven","eight","bat","apple"]
let abcdef1 = abcdef.map(currentMethod=>currentMethod.toUpperCase()).sort()
console.log(abcdef1);
/*
 output:
   [
  'APPLE', 'BAT',
  'EIGHT', 'FIVE',
  'FOUR',  'ONE',
  'SEVEN', 'SIX',
  'THREE', 'TWO'
  ]
 */

  //condition based statement:
  let skills = ["c++","python","java","javascript"]
  let skills1 = skills.map((currentElement)=>{
    return currentElement=="c++"
  })
  console.log(skills1)
  skills.forEach(val=>console.log(val=="python"))

  /*
output:
  [ true, false, false, false ]
false
true
false
false
   */

//reduce method :
let employees = [
  {eName:"abc",salary:1000},
  {eName:"def",salary:10000},
  {eName:"ghi",salary:20000},
  {eName:"alex",salary:30000}
]
let calctotalsalary = employees.reduce((acc,currentElement)=>
          { return acc+currentElement.salary},0)
console.log(calctotalsalary);
// output : 61000
let zzz = [10,2,3,4,5]
let totalval = zzz.reduce((acc,celement,index,array)=>{
   return acc+celement},0)
console.log(totalval)
// output:24