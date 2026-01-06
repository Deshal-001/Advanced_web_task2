const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to check if a number is prime
function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const limit = Math.sqrt(num);
  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) return false;
  }

  return true;
}

// Prompt the user for input
rl.question("Enter a number: ", (input) => {
  const num = parseInt(input);

  if (isNaN(num)) {
    console.log("Please enter a valid number.");
  } else {
    console.log(`${num} is ${isPrime(num) ? "a prime number" : "not a prime number"}.`);
  }

  rl.close();
});
