// Program to check if a number is a Prime Number
// Works in both browser console and Node.js environment

const raw = typeof prompt !== "undefined" ? prompt("Enter a number to check prime") : "17";

if (raw === null) {
    console.log("Cancelled");
} else {
    const n = Number(raw);
    if (isNaN(n)) {
        console.log("Invalid input");
    } else {
        if (n > 1) {
            let isPrime = true;
            for (let i = 2; i <= Math.floor(n / 2); i++) {
                if (n % i === 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                console.log(n + " is a Prime Number.");
            } else {
                console.log(n + " is not a Prime Number.");
            }
        } else {
            console.log("Not a Prime Number (Prime numbers must be greater than 1).");
        }
    }
}