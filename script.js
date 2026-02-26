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

function getInputValues() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);

    if (isNaN(num1) || isNaN(num2)) {
        return null;
    }

    return { num1, num2 };
}

function handleDigit(digit) {
    // TODO: Append digit to display
    console.log('Digit pressed:', digit);
}

function handleOperator(operator) {
    // TODO: Handle operator selection
    console.log('Operator pressed:', operator);
}

function handleEquals() {
    // TODO: Calculate and display result
    console.log('Equals pressed');
}

function clearDisplay() {
    // TODO: Clear the display
    console.log('Clear pressed');
    document.getElementById('display').innerText = '0';
}

// ========== CONSOLE LOGGING ==========

console.log('%c=== Calculator Functions Loaded ===', 'color: green; font-size: 16px; font-weight: bold;');
console.log('Available functions:');
console.log('  • add(a, b)');
console.log('  • subtract(a, b)');
console.log('  • multiply(a, b)');
console.log('  • divide(a, b)');
console.log('  • operate(operator, a, b) - Performs operation based on operator');
console.log('\nExamples:');
console.log('  add(5, 3) =', add(5, 3));
console.log('  subtract(10, 4) =', subtract(10, 4));
console.log('  multiply(6, 7) =', multiply(6, 7));
console.log('  divide(20, 4) =', divide(20, 4));
console.log('  operate("+", 5, 3) =', operate('+', 5, 3));
console.log('  operate("-", 10, 4) =', operate('-', 10, 4));
console.log('  operate("*", 6, 7) =', operate('*', 6, 7));
console.log('  operate("/", 20, 4) =', operate('/', 20, 4));
