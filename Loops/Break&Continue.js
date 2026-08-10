// Program to demonstrate break and continue in loops
// Prints numbers from 1 to 22, skipping 11

for (let i = 1; i < 23; i++) {
    if (i === 11) {
        continue; // Skips the rest of the loop body for this iteration (skips printing 11)
    }
    console.log(i);
}