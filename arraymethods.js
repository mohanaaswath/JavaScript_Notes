//splice method
 //syntax = splice(start,count,..items)
 //             0   ,   1  ,    2     ,    3   ,   4
let names = ["mohan","anbu","abisheak","nithin","guru"]
names.splice(1,1)//remove element
console.log(names);

let names1=["mohan","anbu","abisheak","nithin","guru"]
names1.splice(1,0,"lokesh")//add element
console.log(names1);

let names2=["mohan","anbu","abisheak","nithin","guru"]
names2.splice(1,1,22)//replace element
console.log(names2);

let names3=["mohan","anbu","abisheak","nithin","guru"]
names3.splice(1,2)//remove two element
console.log(names3) 

/*  
[ 'mohan', 'abisheak', 'nithin', 'guru' ]
[ 'mohan', 'lokesh','anbu', 'abisheak', 'nithin', 'guru' ]
[ 'mohan', 22, 'abisheak', 'nithin', 'guru' ]
[ 'mohan', 'nithin', 'guru' ]
 */
   

//concat method 
let arr = [100,200,300,400]
let arr1 = [500,600,700,800]

let arrnew1 = arr.concat(arr1)
let arrnew2 = arr.concat(99,22,33,44,55,66,77,88)

arr[1]=1000000
console.log(arrnew1,arrnew2,arr)

/* 
output:
  [
  100, 200, 300,
  400, 500, 600,
  700, 800
] [
  100, 200, 300, 400, 99,
   22,  33,  44,  55, 66,
   77,  88
] [ 100, 1000000, 300, 400 ]
*/

//slice method 

let newArr = [10,2,3,4,5,6,7]
let slicedval = newArr.slice()
newArr[0]=10111
let slicedval1 = newArr.slice(1)
let slicedval2 = newArr.slice(1,4)
let slicedval3 = newArr.slice(0,3)
console.log(slicedval,slicedval1,slicedval2,slicedval3)
/*
  slice(start,end-1)
  output:
     [10, 2, 3, 4,5, 6, 7] [ 2, 3, 4, 5, 6, 7 ] [ 2, 3, 4 ] [ 10111, 2, 3 ]
[
*/

//flat method

let numbers = [100,200,300,400,[500,600,[700,800,[900,1000,[5567456848]]]]]
let num=numbers.flat(2)
let num1 = numbers.flat(Infinity)
console.log(num)
console.log(num1)

//output:
/*[
  100,
  200,
  300,
  400,
  500,
  600,
  700,
  800,
  [ 900, 1000, [ 5567456848 ] ]
]
[
         100,  200,
         300,  400,
         500,  600,
         700,  800,
         900, 1000,
  5567456848
]
*/
 

//fill method()

let arr100 = [10,20,30]
let mohan= arr100.fill(101) //[101,101,101]
arr100.fill(101,0,2) //[101,101,30]
console.log(mohan)

// sort method 
 let abcd = [5,1,4,6,2,8,7,10,9,100,101,201,15,16,17,305,405,608,708,907,10000]
 abcd.sort()
 console.log(abcd)
 /*
  output:
    [
    1, 10, 100, 10000, 101,
   15, 16,  17,     2, 201,
  305,  4, 405,     5,   6,
  608,  7, 708,     8,   9,
  907
]
 */


//reverse and includes methods
let abcdef = [10,20,30,40,50,60,70,80,90,100]
abcdef.reverse()
console.log(abcdef)
console.log(abcdef.includes(60))
console.log(abcdef.includes(200)) 
/*
 output:
   [
  100, 90, 80, 70, 60,
   50, 40, 30, 20, 10
]
true
false
 */