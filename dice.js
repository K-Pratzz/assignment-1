// dice.js
// Random dice generator using Node's core crypto module for secure randomness.
// Run with: node dice.js
// Optionally pass a number of rolls: node dice.js 5

const crypto = require("crypto");

// Generates a cryptographically secure random integer between 1 and 6
function rollDice() {
  // randomInt(min, max) -> min is inclusive, max is exclusive
  return crypto.randomInt(1, 7);
}

// Number of rolls can be passed as a CLI argument; defaults to 1
const rolls = parseInt(process.argv[2]) || 1;

console.log(`Rolling the dice ${rolls} time(s)...\n`);

for (let i = 1; i <= rolls; i++) {
  const value = rollDice();
  console.log(`Roll ${i}: Dice Rolled: ${value}`);
}
