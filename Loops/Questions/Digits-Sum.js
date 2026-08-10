// Program to find the sum of all digits of a number
// Example: 123 -> 1 + 2 + 3 = 6

let number = 123;
let sum = 0;

if (number > 0) {
    while (number > 0) {
        let rem = number % 10;          // Extract the last digit (e.g., 3)
        sum = sum + rem;                // Add digit to the sum
        number = Math.floor(number / 10); // Remove the last digit from the number (e.g., 12)
    }
    console.log("Sum of digits:", sum);
}
