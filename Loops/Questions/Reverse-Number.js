// Program to reverse a given number
// Example: 123 -> 321

let number = 123;
let rev = 0;

if (number > 0) {
    while (number > 0) {
        let rem = number % 10;            // Get the last digit (remainder)
        rev = rev * 10 + rem;             // Multiply reversed number by 10 and add the digit
        number = Math.floor(number / 10);   // Remove the last digit from the number
    }
    console.log("Reversed number:", rev);
}
