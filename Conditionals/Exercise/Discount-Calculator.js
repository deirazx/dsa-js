let amount = 8000;

if (amount > 0 && amount <= 5000) {
    console.log("0% discount, your total amount is ", amount)
} else if (amount > 5001 && amount <= 7000) {
    console.log(amount - Math.floor(5 * amount) / 100);
} else if (amount > 7000 && amount <= 9000) {
    console.log(amount - Math.floor(10 * amount) / 100);
} else {
    console.log(amount - Math.floor(20 * amount) / 100);
}