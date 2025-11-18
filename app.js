//calculator state
let currentInput = "0";
let previousInput = "";
let operator = null;
let waitingForNewInput = false;
let calculationHistory = [];

//DOM elements
const resultDisplay = document.querySelector(".result");
const expressionDisplay = document.querySelector(".expression");
const historyList = document.querySelector(".history-list");

//initialize the calculator
function initCalculator() {
  updateDisplay(); // calling update function to reset the

  //Add event listeners to all buttons and when clicked the handleButtonClick function is called
  document.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", handleButtonClick);
  });
}

//Handle button clicks
function handleButtonClick(e) {
  const button = e.target;

  if (button.hasAttribute("data-number")) {
    inputNumber(button.getAttribute("data-number"));
  } else if (button.getAttribute("data-action")) {
    const action = button.getAttribute("data-action");
    handleAction(action);
  }

  updateDisplay();
}

//input number
function inputNumber(number) {
  if (waitingForNewInput) {
    currentInput = number;
    waitingForNewInput = false;
  } else {
    currentInput = currentInput === "0" ? number : currentInput + number;
  }
}

// Handle actions
function handleAction(action) {
  switch (action) {
    case "clear":
      clearCalculator();
      break;
    case "backspace":
      backspace();
      break;
    case "decimal":
      inputDecimal();
      break;
    case "sign":
      changeSign();
      break;
    case "percentage":
      calculatePercentage();
      break;
    case "sqrt":
      calculateSquareRoot();
      break;
    case "power":
      calculatePower();
      break;
    case "reciprocal":
      calculateReciprocal();
      break;
    case "add":
    case "subtract":
    case "multiply":
    case "divide":
      setOperator(action);
      break;
    case "equals":
      calculate();
      break;
  }
}

// Clear calculator
function clearCalculator() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  waitingForNewInput = false;
}

// Backspace function
function backspace() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
}

// Input decimal point
function inputDecimal() {
  if (waitingForNewInput) {
    currentInput = "0.";
    waitingForNewInput = false;
  } else if (currentInput.indexOf(".") === -1) {
    currentInput += ".";
  }
}

// Change sign
function changeSign() {
  currentInput = (parseFloat(currentInput) * -1).toString();
}

// Calculate percentage
function calculatePercentage() {
  currentInput = (parseFloat(currentInput) / 100).toString();
}

// Calculate square root
function calculateSquareRoot() {
  const value = parseFloat(currentInput);
  if (value >= 0) {
    currentInput = Math.sqrt(value).toString();
    addToHistory(`√(${value})`, currentInput);
  } else {
    currentInput = "Error";
  }
  waitingForNewInput = true;
}

// Calculate power
function calculatePower() {
  const value = parseFloat(currentInput);
  currentInput = (value * value).toString();
  addToHistory(`sqr(${value})`, currentInput);
  waitingForNewInput = true;
}

// Calculate reciprocal
function calculateReciprocal() {
  const value = parseFloat(currentInput);
  if (value !== 0) {
    currentInput = (1 / value).toString();
    addToHistory(`1/(${value})`, currentInput);
  } else {
    currentInput = "Error";
  }
  waitingForNewInput = true;
}

// Set operator
function setOperator(nextOperator) {
  if (operator && !waitingForNewInput) {
    calculate();
  }

  previousInput = currentInput;
  operator = nextOperator;
  waitingForNewInput = true;
}

// Perform calculation
function calculate() {
  if (operator === null || waitingForNewInput) {
    return;
  }

  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result;

  switch (operator) {
    case "add":
      result = prev + current;
      break;
    case "subtract":
      result = prev - current;
      break;
    case "multiply":
      result = prev * current;
      break;
    case "divide":
      result = current !== 0 ? prev / current : "Error";
      break;
    default:
      return;
  }

  // Create expression for history
  const operatorSymbol = getOperatorSymbol(operator);
  const expression = `${previousInput} ${operatorSymbol} ${currentInput}`;

  // Update state
  currentInput = result.toString();
  addToHistory(expression, currentInput);

  operator = null;
  waitingForNewInput = true;
}

// Get operator symbol for display
function getOperatorSymbol(op) {
  switch (op) {
    case "add":
      return "+";
    case "subtract":
      return "-";
    case "multiply":
      return "×";
    case "divide":
      return "÷";
    default:
      return "";
  }
}

// Add calculation to history
function addToHistory(expression, result) {
  calculationHistory.unshift({ expression, result });

  // Keep only last 5 calculations
  if (calculationHistory.length > 5) {
    calculationHistory.pop();
  }

  updateHistoryDisplay();
}

// Update history display
function updateHistoryDisplay() {
  historyList.innerHTML = "";

  calculationHistory.forEach((item) => {
    const historyItem = document.createElement("li");
    historyItem.className = "history-item";
    historyItem.innerHTML = `
                    <div class="history-expression">${item.expression}</div>
                    <div class="history-result">= ${item.result}</div>
                `;

    historyItem.addEventListener("click", () => {
      currentInput = item.result;
      updateDisplay();
    });

    historyList.appendChild(historyItem);
  });
}

// Update main display
function updateDisplay() {
  resultDisplay.textContent = currentInput;

  // Update expression display
  if (operator) {
    const operatorSymbol = getOperatorSymbol(operator);
    expressionDisplay.textContent = `${previousInput} ${operatorSymbol} ${
      waitingForNewInput ? "" : currentInput
    }`;
  } else {
    expressionDisplay.textContent = "";
  }
}

// Initialize calculator when page loads
document.addEventListener("DOMContentLoaded", initCalculator);
