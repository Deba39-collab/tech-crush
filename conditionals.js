//if-else statement
let userAge = 16
if(userAge >= 18){
    console.log("welcome to club 9ja")
}else{
    console.log("sorry, you are not allowed to enter")
}

let gender = "female"

if (gender === "female"){
    console.log("welcome to the female section")
}else if (gender === "male"){
    console.log("welcome to the male section")
}else if (gender === "other"){
    console.log("welcome to the other section")
}else{
    console.log("we don't know where you belong")
}


let userName = "Deba"
let password = "password123"

if(userName === "Deba" && password === "password123"){
    console.log("login successful")
}else if(userName === "Deba" || password === "password123"){
    console.log("username or password is incorrect")
}else{
    console.log("login failed")
}


let votersAge = 18
if(votersAge >= 18){
    console.log("you are eligible to vote")
}else{
    console.log("you are not eligible to vote")
}