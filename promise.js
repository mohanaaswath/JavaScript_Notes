// let newpromise = new Promise((resolve,reject)=>{
//     let dataRecieved = true;
//     if(dataRecieved){
//         resolve("Data recieved")
//     }
//     else{
//         reject("Data not recieved")
//     }
// })
// newpromise.then((message)=>{
//     console.log("success:"+message)
// })
// .catch((error)=>{
//     console.log("failure:"+error);
// })
// .finally(()=>{
//     console.log("end");

// })

let checkEven = new Promise((resolve, reject) => {
  let number = 4;
  if (number % 2 === 0) resolve("the number is even");
  else reject("the number is old");
});
checkEven
  .then((message) => console.log(message))
  .catch((message) => console.log(message));
