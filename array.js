let item1 = "milk"
let item2 = "milo"
let item3 = "rice"

let item = ["milk", "milo", "rice", 1, 2, 3, true]

console.log(item[0])
console.log(item.length)

// forEach
let fruits = ["apple", "banana", "orange", "grape", "mango"]
let names = ["esther", "john", "deba", "jane", "smith"]

names.forEach(function(name){
    console.log("TECH_CRUSH_2026_COHORT_6 " + name)
})

fruits.forEach(function(fruit){
    console.log("i eat "+ fruit)
})

let scores = [90, 80, 70, 60, 50]
let newscore = scores.map(score => score + 5)
console.log(newscore)

let students = ["esther", "john", "deba", "jane", "smith"]
let nameTag = students.map(tag =>{
    return "TECH_CRUSH_2026_COHORT_6 " + tag
})
console.log(nameTag)

students.map(function(tag){
    console.log("TECH_CRUSH_2026_COHORT_6 " + tag)
})

// filter methods
let jambScores = [200, 250, 300, 150, 180, 280, 290, 100]

let passed = jambScores.filter((score)=>{
    return score >= 200
})
console.log(passed)

let ages = [18, 25, 30, 15, 20, 35, 40]

let adults = ages.filter(function(age){
    return age >=18
})
console.log(adults)

// Find 
const studentname = ["John", "Ada", "Deba", "Jane", "Smith", "Bola", "Esther"]
const found = studentname.find((name)=>{
    return name === "John"
})
console.log(found)

// reduce
let cartprices = [1500, 800, 2200, 450, 1000]
let total = cartprices.reduce(function(accumulator, currentprice){
    return accumulator + currentprice
},0)
console.log(total)

// Arrow function version
let grandTotal = cartprices.reduce((acc, price) => {
    return acc + price
}, 0)
console.log(grandTotal)

// push, pop, shift, unshift
let colors = ["red", "blue", "green"]
colors.push("yellow")
console.log(colors)

let lastcolor = colors.pop()
console.log(colors)
console.log(lastcolor)

let firstcolor = colors.shift()
console.log(colors)
console.log(firstcolor)

let newLength = colors.unshift("purple")
console.log(colors)
console.log(newLength)