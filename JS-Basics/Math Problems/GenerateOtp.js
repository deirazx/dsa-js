// Simple OTP (One-Time Password) generator in JS

// Math.random() gives a decimal between 0 and 1 (exclusive of 1)
// We multiply by 9000 and add 1000 to always get a 4-digit number (1000 to 9999)
let otp = Math.floor(Math.random() * 9000 + 1000);

console.log(`Generated 4-Digit OTP: ${otp}`);

// Alternative: 6-Digit OTP (100000 to 999999)
let otp6 = Math.floor(Math.random() * 900000 + 100000);
console.log(`Generated 6-Digit OTP: ${otp6}`);
