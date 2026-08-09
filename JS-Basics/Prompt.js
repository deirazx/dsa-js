// NOTE: prompt() only works in the browser environment (won't work directly in Node.js)

// prompt() always returns the input as a String, even if the user enters a number (e.g. "50")
let age = prompt("What is your age"); 

// Convert string to number so we can safely do calculations
age = Number(age);

console.log("Entered age:", age);
console.log("Data type after conversion:", typeof age);