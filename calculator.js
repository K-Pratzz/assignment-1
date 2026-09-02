// calculator.js
// A simple CLI-based calculator using process.argv
// Example usage:
//   node calculator.js add 10 5
//   node calculator.js sub 10 5
//   node calculator.js mul 10 5
//   node calculator.js div 10 5

// process.argv layout:
// [0] -> node executable path
// [1] -> path to this script
// [2] -> operation
// [3] -> first number
// [4] -> second number

const args = process.argv.slice(2);

const operation = args[0];
const num1 = parseFloat(args[1]);
const num2 = parseFloat(args[2]);

function calculate(op, a, b) {
  switch (op) {
    case "add":
      return a + b;
    case "sub":
      return a - b;
    case "mul":
      return a * b;
    case "div":
      if (b === 0) {
        throw new Error("Cannot divide by zero");
      }
      return a / b;
    default:
      throw new Error(`Invalid operation "${op}". Use add, sub, mul, or div.`);
  }
}

// Basic validation
if (!operation || isNaN(num1) || isNaN(num2)) {
  console.log("Usage: node calculator.js <add|sub|mul|div> <num1> <num2>");
  console.log("Example: node calculator.js add 10 5");
  process.exit(1);
}

try {
  const result = calculate(operation, num1, num2);
  console.log(`Result: ${result}`);
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
