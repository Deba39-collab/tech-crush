// try and catch
try{
    // code that might fail goes hell
    let result = 10 / 0;
    console.log(result);
    undefinedFunction(); // this will cause an error!
    console.log("this line will not run.")
} catch (error) {
    // this runs only if something goes wrong
    console.log("an error occured:" + error.name, error.message);
}

console.log("the program continues here.");

try{
let age = 25
console.log(age.length())
} catch(error){
    console.log("an error occured:" + error.message);
}

function loadUserData(userId){
    console.log("Starting to load data...");
    try {
        if (!userId.startsWith("BAD")){
            throw new Error("User ID must start with BAD");
        }
        console.log("Data loaded for user: " + userId);
    } catch(error) {
        console.log("failed: " + error.message);
    } finally{
        console.log("Loading complete. closing connection."); // ALWAYS runs
    }
}

loadUserData("BAD-1234");