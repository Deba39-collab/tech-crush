// question 1
const numbers = [1, 2, 3, 4, 5];
let double = numbers.map(tag => {
    return tag + tag
})
console.log(double)

// question 2
const score = [250, 300, 350, 200, 400, 180, 160]
let bigScore = score.filter((mark) => {
    return mark >= 300
})
console.log(bigScore)

// question 3
const sum = [2000, 3000, 400, 100, 160]
let total = sum.reduce((acc, currentsum) => {
    return acc + currentsum
}, 0)
console.log(total)

// question 4
const colors = ["blue", "yellow", "red"]
colors.push("yellow")
console.log(colors)