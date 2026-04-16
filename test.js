let str = "coding is fun"
// extract the word "coding"
let word = str.slice(0,6)
console.log(word)

let fun = str.substring(10,13)
console.log(fun)
console.log(str.slice(7, 9))

// challenge 2
const colors = "red, green , blue, yellow"
const comma = colors.split(",")
console.log(comma)
const joined = comma.join("-")
console.log(joined)

// challenge 3
const url = "/api/v1/users"
let slash = url.split("/")
console.log(slash)
console.log(slash[2])

// challenge 4 
const email = "test@school.edu"
let username = email.split("@")
console.log(username[0])
let emailEnd = email.endsWith("edu")
console.log(emailEnd)
let replaceEmail = email.replace("@", "AT")
console.log(replaceEmail)

// challenge 5
const matricnumber = "TECHCRUSH-ESTHER-2026"
let matSplit = matricnumber.split("-")
console.log(matSplit)
console.log(matSplit[1])