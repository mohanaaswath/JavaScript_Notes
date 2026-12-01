let newpromise = new Promise((fullfiled,failure)=>{
    let datarecieved = true;
     //let datarecieved = false;
    if(datarecieved){
        fullfiled("data fetch successfully")
    }
    else{
        failure("data not found")
        //throw new Error("search proper data")
    }
})

async function executepromise() {
    try{
        let message = await newpromise
        let newmessage = await newpromise 
        console.log(message);
        console.log( `next message:${newmessage}`);
    }
    catch(error){
       console.log(error)
       //console.log(error.message)
    }
    finally{
        console.log("end")
    }
}
executepromise()
console.log("mohan");