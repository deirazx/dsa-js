// Ternary operator ? :

12 > 13 ? console.log("Hello") : console.log("Hi")
console.log(12 > 13 ? "Hello" : "Hi")


// Nested ternary operator
// const num = Number(prompt("Enter a valid number"))
const num = "hello"
console.log(!isNaN(num) ? (num !== 0 ? (num < 0 ? "Negative Number" : "Positive Number") : "Not valid input") : "zero")