//Section A Question 1
const numbers1 = [2, 4, 6, 8, 10];

numbers1.forEach((num) => {
  console.log(num * 2);
});

// Question 2
const names = ["Esther", "John", "Ada", "Mike"];

names.forEach((name) => {
  console.log(`Hello ${name}!`);
});

//Section B Question 3
const numbers2 = [1, 2, 3, 4, 5];

const squaredNumbers = numbers2.map((num) => num ** 2);
console.log(squaredNumbers);

// Question 4
const prices = [100, 200, 300];

const discountedPrices = prices.map((price) => price * 0.9);
console.log(discountedPrices);

//Section C Question 5
const numbers3 = [5, 12, 8, 20, 3];

const largeNumbers = numbers3.filter((num) => num > 10);
console.log(largeNumbers);

// Question 6
const ages = [15, 22, 17, 30, 18];

const adults = ages.filter((age) => age >= 18);
console.log(adults);

// Bonus Question Question 7
const bonusNumbers = [10, 15, 20, 25, 30];

const finalResult = bonusNumbers
  .filter((num) => num > 20)
  .map((num) => num * 2);

console.log(finalResult); 