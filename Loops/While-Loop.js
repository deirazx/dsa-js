// Program to demonstrate while loop
// The loop continues executing as long as the condition is true
// Note: prompt() works in browser environment. In Node.js, this is a conceptual demo.

let ans = prompt("Enter anything (exit to close)");

while (ans !== 'exit') {
    ans = prompt('Enter anything (exit to close)');
}