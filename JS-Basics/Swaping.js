// 3 different ways to swap two variables in JS

let a = 10;
let b = 20;
let temp;

// Method 1: Using a temporary/third variable (Traditional way)
console.log("--- Before Method 1 ---", `a: ${a}, b: ${b}`);
temp = a;
a = b;
b = temp;
console.log("--- After Method 1 ---", `a: ${a}, b: ${b}`);

// Method 2: Math tricks (Without using 3rd variable)
// Only works for numbers!
console.log("--- Before Method 2 ---", `a: ${a}, b: ${b}`);
a = a + b; // a becomes 30 (10 + 20)
b = a - b; // b becomes 10 (30 - 20)
a = a - b; // a becomes 20 (30 - 10)
console.log("--- After Method 2 ---", `a: ${a}, b: ${b}`);

// Method 3: Destructuring assignment (Modern ES6 way - cleanest!)
console.log("--- Before Method 3 ---", `a: ${a}, b: ${b}`);
[a, b] = [b, a];
console.log("--- After Method 3 ---", `a: ${a}, b: ${b}`);