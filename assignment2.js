// substring & slice
const str = "Nigeria is awesome"
let nigeria = str.substring(0,7)
let awesome = str.slice(11,18)
let is = str.slice(7,10)
console.log(nigeria)
console.log(awesome)
console.log(is)

// split
const names = "John, Jane, Doe";
const comma = names.split(",")
console.log(comma)
const joined = comma.join("")
console.log(joined)
const path = "/users/home/docs";
const stroke = path.split("/")
console.log(stroke)
console.log(stroke[2])

// mix
const email = "user@example.com"
const splitemail = email.split("@")
console.log(splitemail[0])
let ending = email.endsWith(".com")
console.log(ending)
const replaced = "AT".replace(email[4])
console.log(replaced)