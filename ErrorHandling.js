// function riskyCalculation(a, b) {
//   try {
//     if (typeof a !== "number" || typeof b !== "number") {
//       throw new Error("both parameter must be a number");
//     }
//     if (b === 0) {
//       throw new Error("division by zero is not allowed");
//     }
//     const result = a/b;
//     console.log(`${a} | ${b} = ${result}`)
//     return result
//   } catch (error) {
//     console.log(`error is calculated :${error.message}`);
//     return null;
//   }
// }

// riskyCalculation(10,2)
// riskyCalculation(10,0)
// riskyCalculation("10",2)
// riskyCalculation(15,3)


function processUserData(userData) {
    console.log("Starting data processing...");
    
    try {
        if (!userData) {
            throw new Error("No user data provided");
        }
        
        // Simulate processing
        console.log(`Processing data for: ${userData.name}`);
        
        if (!userData.email || !userData.email.includes("@")) {
            throw new Error("Invalid email format");
        }
        
        console.log("Data processing successful!");
        return { success: true, message: "User data processed" };
        
    } catch (error) {
        console.log(`Processing failed: ${error.message}`);
        return { success: false, error: error.message };
        
    } finally {
        // This ALWAYS runs, whether there was an error or not
        console.log("Cleaning up resources...");
        console.log("Data processing complete.\n");
    }
}

// Test with different data
processUserData({ name: "Alice", email: "alice@email.com" });
processUserData({ name: "Bob", email: "invalid-email" });
processUserData(null);