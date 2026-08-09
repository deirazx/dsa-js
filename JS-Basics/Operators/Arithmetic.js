// Arithmetic Operators in JS (+, -, *, /, %, etc.)

let a = 12;
let b = 22;

console.log("Addition:", a + b); // 34
console.log("Subtraction:", a - b); // -10
console.log("Division (always returns decimal in JS):", a / b); // 0.5454...

// If you want integer division (like in Java/C++), use Math.floor() or Math.trunc()
console.log("Integer division (12 / 5):", Math.floor(12 / 5)); // 2

// Modulo operator (%) - returns the remainder of division
console.log("Remainder of 12 % 22:", a % b); // 12 (since 12 is smaller than 22)
console.log("Remainder of 7 % 2:", 7 % 2); // 1

// Modulo trick: x % 10 always gives the last digit of a number!
let num = 4567;
console.log("Last digit of 4567:", num % 10); // 7
