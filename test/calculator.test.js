const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const test = require("node:test");
const { modulo, power, squareRoot } = require("../src/calculator");

const calculatorPath = path.join(__dirname, "..", "src", "calculator.js");

function runCalculator(args) {
  return spawnSync(process.execPath, [calculatorPath, ...args], {
    encoding: "utf8",
  });
}

test("adds two numbers", () => {
  const result = runCalculator(["2", "+", "3"]);

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), "5");
});

test("subtracts two numbers", () => {
  const result = runCalculator(["7", "-", "5"]);

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), "2");
});

test("multiplies using the keypad and CLI operators", () => {
  const keypadResult = runCalculator(["6", "×", "7"]);
  const cliResult = runCalculator(["6", "*", "7"]);

  assert.equal(keypadResult.status, 0);
  assert.equal(keypadResult.stdout.trim(), "42");
  assert.equal(cliResult.status, 0);
  assert.equal(cliResult.stdout.trim(), "42");
});

test("divides using the keypad and CLI operators", () => {
  const keypadResult = runCalculator(["8", "÷", "2"]);
  const cliResult = runCalculator(["8", "/", "2"]);

  assert.equal(keypadResult.status, 0);
  assert.equal(keypadResult.stdout.trim(), "4");
  assert.equal(cliResult.status, 0);
  assert.equal(cliResult.stdout.trim(), "4");
});

test("reports division by zero", () => {
  const result = runCalculator(["1", "/", "0"]);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Cannot divide by zero/);
});

test("calculates modulo and rejects a zero divisor", () => {
  assert.equal(modulo(10, 3), 1);

  const result = runCalculator(["10", "%", "3"]);
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), "1");
  assert.throws(() => modulo(10, 0), /modulo by zero/);
});

test("raises a base to an exponent", () => {
  assert.equal(power(2, 3), 8);

  const result = runCalculator(["2", "^", "3"]);
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), "8");
});

test("calculates square roots and rejects negative numbers", () => {
  assert.equal(squareRoot(9), 3);

  const result = runCalculator(["sqrt", "9"]);
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), "3");
  assert.throws(() => squareRoot(-1), /negative number/);
});
