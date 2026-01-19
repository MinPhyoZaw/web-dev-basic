// Calculator function
function calculate(a, b, operator) {
  let result;

  if (operator === "+") {
      result = a + b;
  } else if (operator === "-") {
    result = a - b;
  } else if (operator === "*") {
    result = a * b;
  } else if (operator === "/") {
    if (b !== 0) {
      result = a / b;
    } else {
      result = "Cannot divide by zero!";
    }
  } else {
    result = "Invalid operator!";
  }

  return result;
}

// Function calls
console.log(calculate(10, 5, "+")); // 15
console.log(calculate(10, 5, "-")); // 5
console.log(calculate(10, 5, "*")); // 50
console.log(calculate(10, 5, "/")); // 2
console.log(calculate(10, 0, "/")); // Cannot divide by zero!
console.log(calculate(10, 5, "%")); // Invalid operator!
