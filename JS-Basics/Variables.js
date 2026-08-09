// Exploring variables, data types, and JS behavior with addition/subtraction

let a = 10;   // Number
let b = 20;   // Number
let c = "10"; // String

// Tricky: Adding a Number and a String concatenates them!
console.log(a + c); // Output: "1010" (string)

// Checking types
console.log("Type of a:", typeof a); // "number"
console.log("Type of c:", typeof c); // "string"
console.log("Type of (a + c):", typeof (a + c)); // "string"

// Addition vs Concatenation gotchas:
console.log("sum of 10 and 20 -", a + b); // 30 (comma separated, prints number 30 directly)
console.log("Sum of 10 and 20 " + a + b); // "Sum of 10 and 20 1020" (starts with string, so everything is treated as string concatenation)

// How to fix it: Use parenthesis to force arithmetic first
console.log("Sum of 10 and 20 is " + (a + b)); // "Sum of 10 and 20 is 30"
console.log(a + b + " is sum of 10 and 20");   // "30 is sum of 10 and 20" (evaluates a + b first because it is left-to-right)

// Type Coercion:
// JS tries to be smart. In subtraction (-), strings are converted to numbers because subtraction makes no sense for strings.
console.log("1" - 1); // Output: 0 (Number)
console.log("10" * 2); // Output: 20 (Number)