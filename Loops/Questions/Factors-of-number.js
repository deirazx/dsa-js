// Program to find all factors of a number
// Works in both browser console and Node.js environment

const raw = typeof prompt !== "undefined" ? prompt("Enter a number to find its factors") : "90";

if (raw === null) {
    console.log("Cancelled");
} else {
    const n = Number(raw);
    if (isNaN(n)) {
        console.log("Invalid input");
    } else {
        if (n > 0) {
            console.log("Factors of " + n + " are:");
            // Start from 1 to avoid division by zero (n % 0 is NaN)
            for (let i = 1; i <= Math.floor(n / 2); i++) {
                if (n % i === 0) {
                    console.log(i);
                }
            }
            console.log(n); // A number is always a factor of itself
        } else {
            console.log("Should be positive and greater than 0");
        }
    }
}