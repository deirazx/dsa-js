// Program to calculate the sum of all even numbers from 0 to N
// Works in both browser console and Node.js environment

const raw = typeof prompt !== "undefined" ? prompt("Kaha tak add karwaoge") : "10";

if (raw === null) {
    console.log("Cancelled");
} else {
    const ans = Number(raw);
    let sum = 0;
    if (isNaN(ans)) {
        console.log("Invalid input");
    } else {
        if (ans > 0) {
            for (let i = 0; i <= ans; i++) {
                if (i % 2 === 0) {
                    sum += i;
                }
            }
            console.log("Sum of even numbers up to " + ans + ":", sum);
        } else {
            console.log("Should be positive and greater than 0");
        }
    }
}