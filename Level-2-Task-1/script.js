// Calculator State
let previousOperand = '';
let currentOperand = '';
let operation = null;
let calculationHistory = [];

// DOM Elements
const previousOperandElement = document.getElementById('previousOperand');
const operatorElement = document.getElementById('operator');
const currentOperandElement = document.getElementById('currentOperand');
const historyList = document.getElementById('historyList');

// Number Button Handler
function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    currentOperand = currentOperand.toString() + number.toString();
    updateDisplay();
}

// Operation Handler
function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}

// Compute Operation
function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert('❌ Cannot divide by zero');
                return;
            }
            computation = prev / current;
            break;
        default:
            return;
    }

    // Add to history
    const expression = `${prev} ${operation} ${current} = ${computation.toFixed(8)}`;
    addToHistory(expression);

    currentOperand = computation.toFixed(8);
    operation = null;
    previousOperand = '';
    updateDisplay();
}

// Additional Functions
function calculateSquare() {
    if (currentOperand === '') return;
    const num = parseFloat(currentOperand);
    const result = num * num;
    const expression = `${num}² = ${result.toFixed(8)}`;
    addToHistory(expression);
    currentOperand = result.toFixed(8);
    updateDisplay();
}

function calculateSquareRoot() {
    if (currentOperand === '') return;
    const num = parseFloat(currentOperand);
    if (num < 0) {
        alert('❌ Cannot calculate square root of negative number');
        return;
    }
    const result = Math.sqrt(num);
    const expression = `√${num} = ${result.toFixed(8)}`;
    addToHistory(expression);
    currentOperand = result.toFixed(8);
    updateDisplay();
}

function calculatePercentage() {
    if (currentOperand === '') return;
    const num = parseFloat(currentOperand);
    const result = num / 100;
    currentOperand = result.toFixed(8);
    updateDisplay();
}

function calculateReciprocal() {
    if (currentOperand === '') return;
    const num = parseFloat(currentOperand);
    if (num === 0) {
        alert('❌ Cannot calculate reciprocal of zero');
        return;
    }
    const result = 1 / num;
    const expression = `1/${num} = ${result.toFixed(8)}`;
    addToHistory(expression);
    currentOperand = result.toFixed(8);
    updateDisplay();
}

function toggleSign() {
    if (currentOperand === '') return;
    const num = parseFloat(currentOperand);
    currentOperand = (num * -1).toString();
    updateDisplay();
}

function deleteLastDigit() {
    currentOperand = currentOperand.toString().slice(0, -1);
    updateDisplay();
}

function clearCalculator() {
    currentOperand = '';
    previousOperand = '';
    operation = null;
    updateDisplay();
}

// Update Display
function updateDisplay() {
    currentOperandElement.innerText = currentOperand || '0';
    previousOperandElement.innerText = previousOperand;
    operatorElement.innerText = operation || '';
}

// History Management
function addToHistory(expression) {
    calculationHistory.unshift(expression);
    if (calculationHistory.length > 20) {
        calculationHistory.pop();
    }
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    historyList.innerHTML = '';

    if (calculationHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-history">No calculations yet</p>';
        return;
    }

    calculationHistory.forEach((item, index) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <span>${item}</span>
            <button class="btn btn-small" onclick="removeHistoryItem(${index})">×</button>
        `;
        historyItem.addEventListener('click', function() {
            const result = item.split('=')[1].trim();
            currentOperand = result;
            updateDisplay();
            toggleHistory();
        });
        historyList.appendChild(historyItem);
    });
}

function removeHistoryItem(index) {
    calculationHistory.splice(index, 1);
    updateHistoryDisplay();
}

function clearHistory() {
    if (confirm('Clear all calculation history?')) {
        calculationHistory = [];
        updateHistoryDisplay();
    }
}

function toggleHistory() {
    const panel = document.getElementById('historyPanel');
    panel.classList.toggle('show');
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
}

// Keyboard Support
document.addEventListener('keydown', function(event) {
    if (event.key >= '0' && event.key <= '9') appendNumber(event.key);
    if (event.key === '.') appendNumber('.');
    if (event.key === '+') chooseOperation('+');
    if (event.key === '-') chooseOperation('-');
    if (event.key === '*') chooseOperation('×');
    if (event.key === '/') {
        event.preventDefault();
        chooseOperation('÷');
    }
    if (event.key === 'Enter') compute();
    if (event.key === 'Backspace') deleteLastDigit();
    if (event.key === 'Escape') clearCalculator();
});

// Initialize Theme from LocalStorage
window.addEventListener('load', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
    updateDisplay();
});
