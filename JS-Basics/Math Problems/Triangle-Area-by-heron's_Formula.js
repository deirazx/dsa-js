// Heron's Formula: Area of a triangle when all 3 sides are known
// Formula: Area = sqrt(s * (s-a) * (s-b) * (s-c)) where s = semi-perimeter
let a = 5, b = 4, c = 3;

// 1. Calculate semi-perimeter (s)
let s = (a + b + c) / 2;
console.log(`Semi-perimeter (s): ${s}`);

// 2. Put s and sides into the formula
let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
console.log(`Area of Triangle: ${area}`);