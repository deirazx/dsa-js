const random_number = Math.floor(Math.random() * 100) + 1; // 1 to 100 range

while (true) {
    let raw_input = prompt("Enter a number between 1 to 100 (or click Cancel to stop):");

    // 1. Check if user clicked Cancel
    if (raw_input === null) {
        console.log("Program Cancelled");
        break;
    }

    let user_input = Number(raw_input);

    // 2. Validate input (check for empty strings or non-numbers)
    if (raw_input.trim() === "" || isNaN(user_input)) {
        alert("Invalid input! Please enter a valid number.");
        continue;
    }

    // 3. Check if number is positive and within range
    if (user_input < 1 || user_input > 100) {
        alert("Value should be between 1 and 100.");
        continue;
    }

    // 4. Game loop check
    if (user_input === random_number) {
        alert("Congratulations! You guessed the correct number: " + random_number);
        console.log("Guessed correctly!");
        break;
    } else if (user_input < random_number) {
        alert("Too low! Try again.");
    } else {
        alert("Too high! Try again.");
    }
}