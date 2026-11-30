#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (* or ×), division (/ or ÷), modulo (%), power (^ or **), and square root (sqrt).
function modulo(a, b) {
  if (b === 0) {
    throw new Error("Cannot calculate modulo by zero.");
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error("Cannot calculate the square root of a negative number.");
  }
  return Math.sqrt(n);
}

function calculate(left, operator, right) {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
    case "×":
      return left * right;
    case "/":
    case "÷":
      if (right === 0) {
        throw new Error("Cannot divide by zero.");
      }
      return left / right;
    case "%":
      return modulo(left, right);
    case "^":
    case "**":
      return power(left, right);
    default:
      throw new Error(`Unsupported operation: ${operator}`);
  }
}

function main(args) {
  if (args.length === 2 && args[0] === "sqrt") {
    const n = Number(args[1]);
    if (!Number.isFinite(n)) {
      throw new Error("The operand must be a finite number.");
    }
    console.log(squareRoot(n));
    return;
  }

  if (args.length !== 3) {
    throw new Error(
      "Usage: node src/calculator.js <number> <+|-|*|×|/|÷|%|^|**> <number> OR node src/calculator.js sqrt <number>",
    );
  }

  const [leftInput, operator, rightInput] = args;
  const left = Number(leftInput);
  const right = Number(rightInput);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Both operands must be finite numbers.");
  }

  console.log(calculate(left, operator, right));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { modulo, power, squareRoot };
