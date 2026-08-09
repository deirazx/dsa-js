// Comparison / Conditional Operators (return true or false)

console.log(10 > 5);   // true
console.log(10 < 5);   // false
console.log(10 >= 5);  // true
console.log(10 <= 5);  // false

// Tricky: Double equals vs Triple equals in JS!
// '==' compares ONLY value (does type conversion automatically)
console.log("10 == 10:", 10 == 10);     // true
console.log("'10' == 10:", "10" == 10);   // true (string "10" converted to number 10)

// '===' compares BOTH value AND data type (Strict equality - always use this!)
console.log("10 === 10:", 10 === 10);   // true
console.log("'10' === 10:", "10" === 10); // false (string is not equal to number)

console.log("10 != 10:", 10 != 10);     // false