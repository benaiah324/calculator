// ========== CALCULATOR STATE VARIABLES ==========

let currentInput = '0';      // The number currently being entered/displayed
let previousNumber = null;   // The first number in an operation
let operation = null;        // The current operation (+, -, *, /)
let shouldResetDisplay = false; // Flag to reset display on next digit
let expressionString = '';   // Human-readable expression shown above main display

// ========== BASIC CALCULATOR FUNCTIONS ==========

/**
 * Add two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */
function add(a, b) {
    return a + b;
}

/**
 * Subtract two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Difference of a and b
 */
function subtract(a, b) {
    return a - b;
}

/**
 * Multiply two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Product of a and b
 */
function multiply(a, b) {
    return a * b;
}

/**
 * Divide two numbers
 * @param {number} a - First number (dividend)
 * @param {number} b - Second number (divisor)
 * @returns {number|string} Quotient of a and b, or error message if b is 0
 */
function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    return a / b;
}

/**
 * Operate on two numbers based on the given operator
 * @param {string} operator - The operation to perform: '+', '-', '*', or '/'
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number|string} Result of the operation or error message
 */
function operate(operator, a, b) {
    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return "Error: Invalid operator";
    }
}

// ========== UI HANDLER FUNCTIONS ==========

/**
 * Update the display element with the current input value
 */
function updateDisplay() {
    document.getElementById('display').innerText = currentInput;
}

/**
 * Update the expression display element based on current state
 */
function updateExpression() {
    let expr = '';
    if (previousNumber !== null && operation !== null) {
        expr = previousNumber + ' ' + operation;
        if (!shouldResetDisplay) {
            expr += ' ' + currentInput;
        }
    } else {
        expr = currentInput;
    }
    expressionString = expr;
    document.getElementById('expression').innerText = expressionString;
}

/**
 * Handle digit button clicks
 * Appends digit to current input and updates display
 * @param {string} digit - The digit or decimal point to append ('0'-'9' or '.')
 */
function handleDigit(digit) {
    // Reset display if a new number should be started
    if (shouldResetDisplay) {
        currentInput = digit;
        shouldResetDisplay = false;
    } else {
        // Prevent leading zeros (unless it's just "0" or "0.")
        if (currentInput === '0' && digit !== '.') {
            currentInput = digit;
        } else if (digit === '.' && currentInput.includes('.')) {
            // Prevent multiple decimal points
            return;
        } else {
            // Append digit to current input
            currentInput += digit;
        }
    }
    
    updateDisplay();
    updateExpression();
}

/**
 * Handle operator button clicks
 * Stores the current input and operator for the next calculation
 * @param {string} operator - The operator to apply: '+', '-', '*', or '/'
 */
function handleOperator(operator) {
    previousNumber = parseFloat(currentInput);
    operation = operator;
    shouldResetDisplay = true;
    updateExpression();
}

/**
 * Handle equals button click
 * Performs the calculation and displays the result
 */
function handleEquals() {
    if (previousNumber === null || operation === null) {
        return;
    }
    
    const result = operate(operation, previousNumber, parseFloat(currentInput));
    currentInput = String(result);
    previousNumber = null;
    operation = null;
    shouldResetDisplay = true;
    updateDisplay();
    updateExpression();
}

/**
 * Clear the calculator display and reset all state
 */
function clearDisplay() {
    currentInput = '0';
    previousNumber = null;
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
    updateExpression();
}


