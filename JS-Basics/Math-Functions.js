// Quick cheat sheet for common JavaScript Math methods

// 1. Rounding numbers in different ways:
console.log("Round (nearest integer):", Math.round(10.6)); // 11
console.log("Ceil (always rounds up):", Math.ceil(10.1));   // 11
console.log("Floor (always rounds down):", Math.floor(10.8)); // 10
console.log("Trunc (just removes the decimal part):", Math.trunc(18.98)); // 18

// 2. Power and roots:
console.log("Power (2^5):", Math.pow(2, 5)); // 32
console.log("Square root (sqrt of 16):", Math.sqrt(16)); // 4

// 3. Sign and Min/Max:
console.log("Absolute value (removes negative sign):", Math.abs(-15)); // 15
console.log("Max value from list:", Math.max(78, 65, 12)); // 78
console.log("Min value from list:", Math.min(78, 65, 12)); // 12

// 4. Generating Random Numbers:
// Random decimal between 0 and 99, then floored (0 to 99)
console.log("Random number (0-99):", Math.floor(Math.random() * 100));
// Random 4-digit number (1000 to 9999)
console.log("Random 4-digit number:", Math.trunc((Math.random() * 9000) + 1000));

// 5. Fixing decimal places:
let a = 89.0909098;
// Tricky: toFixed() returns a STRING, not a number!
console.log("a.toFixed(2) type:", typeof (a.toFixed(2))); // "string"
// Need to convert it back to number if we want to do math on it
console.log("Number(a.toFixed(2)) type:", typeof (Number(a.toFixed(2)))); // "number"