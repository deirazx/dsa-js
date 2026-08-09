// Unary Operators: Increment (++) and Decrement (--)
// Tricky concepts: Pre-increment/decrement vs Post-increment/decrement

let a = 10;
// Post-increment (a++): Uses the current value of 'a' first, then increments it
console.log(`Post-increment: a is ${a++}`); // Prints 10, but 'a' becomes 11 now
console.log(`a now: ${a}`); // 11

// Pre-increment (++a): Increments 'a' first, then uses the new value
console.log(`Pre-increment: a is ${++a}`); // 'a' becomes 12, then prints 12
console.log(`a now: ${a}`); // 12

// Similarly for decrement (--):
let b = 5;
console.log(`Pre-decrement: b is ${--b}`); // 'b' becomes 4, prints 4
console.log(`Post-decrement: b is ${b--}`); // Prints 4, but 'b' becomes 3
console.log(`b now: ${b}`); // 3

// Tricky test cases:
let c = 100;
c = c++ + ++c; 
// Explanation:
// c++ returns 100, then c becomes 101.
// ++c increments c from 101 to 102, then returns 102.
// So: 100 + 102 = 202.
console.log("Tricky C value:", c); // 202

let d = 15;
let e = ++d + (d++); 
// Explanation:
// ++d increments d from 15 to 16, returns 16. (d is now 16)
// d++ returns 16, then d becomes 17.
// So: 16 + 16 = 32.
console.log(`d is ${d}, e is ${e}`); // d: 17, e: 32