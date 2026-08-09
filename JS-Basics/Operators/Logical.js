// Logical Operators: AND (&&), OR (||), NOT (!)

let a = 10, b = 6, c = 5, d = 9;

// 1. Logical AND (&&): All conditions must be true for the result to be true
console.log("AND (true && true):", a > b && c < d); // true (10 > 6 is true, 5 < 9 is true)
console.log("AND (false && true):", a < b && c < d); // false

// 2. Logical OR (||): At least one condition must be true
console.log("OR (any one true):", a > b || c > d || 10 != 5); // true (since 10 > 6 is true)
console.log("OR (all false):", a < b || c > d); // false

// 3. Logical NOT (!): Inverts the boolean value
console.log("NOT true:", !(a > b)); // false