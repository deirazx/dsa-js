// Program to check if a number is a Strong Number
// Strong Number: Sum of factorials of digits equals the original number.
// Example: 145 -> 1! + 4! + 5! = 1 + 24 + 120 = 145

let originalNumber = 145; // Test with 145 (Strong Number)
let temp = originalNumber;
let sum = 0;

while (temp > 0) {
    let rem = temp % 10;              // Extract the last digit
    
    // Calculate factorial of the remainder
    let fact = 1;
    for (let i = 1; i <= rem; i++) {
        fact = fact * i;
    }
    
    sum = sum + fact;                 // Add factorial of digit to sum
    temp = Math.floor(temp / 10);     // Remove last digit
}

if (sum === originalNumber) {
    console.log(originalNumber + " is a Strong Number.");
} else {
    console.log(originalNumber + " is not a Strong Number.");
}
