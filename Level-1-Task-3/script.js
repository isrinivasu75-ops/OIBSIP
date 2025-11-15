// Conversion History Array
let conversionHistory = [];

// Live conversion as user types
function liveConvert() {
    const temperature = parseFloat(document.getElementById('temperature').value);
    const fromUnit = document.querySelector('input[name="fromUnit"]:checked').value;
    const toUnit = document.querySelector('input[name="toUnit"]:checked').value;

    if (!isNaN(temperature)) {
        const result = performConversion(temperature, fromUnit, toUnit);
        displayResult(result, toUnit);
    }
}

// Main conversion function
function convertTemperature() {
    const temperatureInput = document.getElementById('temperature');
    const temperature = parseFloat(temperatureInput.value);
    const fromUnit = document.querySelector('input[name="fromUnit"]:checked').value;
    const toUnit = document.querySelector('input[name="toUnit"]:checked').value;

    // Input validation
    if (isNaN(temperature)) {
        alert('❌ Please enter a valid number');
        return;
    }

    // Check for invalid temperatures
    if (fromUnit === 'kelvin' && temperature < 0) {
        alert('❌ Kelvin temperature cannot be below 0');
        return;
    }

    if (fromUnit === 'celsius' && temperature < -273.15) {
        alert('❌ Celsius temperature cannot be below -273.15°C (0K)');
        return;
    }

    const result = performConversion(temperature, fromUnit, toUnit);
    displayResult(result, toUnit);
    addToHistory(temperature, fromUnit, result, toUnit);
}

// Perform the actual conversion
function performConversion(temperature, fromUnit, toUnit) {
    let celsius;

    // Step 1: Convert to Celsius first
    if (fromUnit === 'celsius') {
        celsius = temperature;
    } else if (fromUnit === 'fahrenheit') {
        celsius = (temperature - 32) * 5 / 9;
    } else if (fromUnit === 'kelvin') {
        celsius = temperature - 273.15;
    }

    // Step 2: Convert from Celsius to target unit
    let result;
    if (toUnit === 'celsius') {
        result = celsius;
    } else if (toUnit === 'fahrenheit') {
        result = (celsius * 9 / 5) + 32;
    } else if (toUnit === 'kelvin') {
        result = celsius + 273.15;
    }

    return parseFloat(result.toFixed(4));
}

// Display the result
function displayResult(result, unit) {
    document.getElementById('resultValue').textContent = result.toFixed(2);
    document.getElementById('resultUnit').textContent = getUnitSymbol(unit);
    document.getElementById('resultSection').classList.add('show');
}

// Get unit symbol
function getUnitSymbol(unit) {
    const symbols = {
        'celsius': '°C',
        'fahrenheit': '°F',
        'kelvin': 'K'
    };
    return symbols[unit] || unit;
}

// Add to history
function addToHistory(inputValue, inputUnit, outputValue, outputUnit) {
    const historyEntry = `${inputValue}${getUnitSymbol(inputUnit)} = ${outputValue}${getUnitSymbol(outputUnit)}`;
    conversionHistory.unshift(historyEntry);

    // Keep only last 10 conversions
    if (conversionHistory.length > 10) {
        conversionHistory.pop();
    }

    updateHistoryDisplay();
}

// Update history display
function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    historyList.innerHTML = '';

    if (conversionHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-history">No conversions yet</p>';
        return;
    }

    conversionHistory.forEach((entry, index) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <span class="history-conversion">${index + 1}. ${entry}</span>
            <button class="btn btn-small" onclick="removeHistoryItem(${index})">Delete</button>
        `;
        historyList.appendChild(historyItem);
    });
}

// Remove specific history item
function removeHistoryItem(index) {
    conversionHistory.splice(index, 1);
    updateHistoryDisplay();
}

// Reset converter
function resetConverter() {
    document.getElementById('temperature').value = '';
    document.getElementById('resultSection').classList.remove('show');
    document.querySelector('input[name="fromUnit"][value="celsius"]').checked = true;
    document.querySelector('input[name="toUnit"][value="fahrenheit"]').checked = true;
    liveConvert();
}

// Clear history
function clearHistory() {
    if (confirm('Are you sure you want to clear all conversion history?')) {
        conversionHistory = [];
        updateHistoryDisplay();
    }
}

// Allow Enter key to convert
document.getElementById('temperature').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        convertTemperature();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateHistoryDisplay();
});
