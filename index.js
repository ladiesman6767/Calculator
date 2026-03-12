const display = document.getElementById('display');
const historyList = document.getElementById('history-list');
const historyPanel = document.getElementById('history-panel');
const historyBtn = document.getElementById('history-btn');

let calculationHistory = [];

const operators = ['+', '-', '×', '÷', '%'];

function appendToDisplay(input) {
    if (display.value === 'Error') {
        display.value = '';
    }

    if (operators.includes(input)) {
        const lastChar = display.value.slice(-1);
        if (operators.includes(lastChar)) {
            display.value = display.value.slice(0, -1) + input;
        } else {
            display.value += input;
        }
    } else {
        display.value += input;
    }
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/').replace(/%/g, '/100');
        let result = eval(expression);
        addToHistory(display.value, result);
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}

function addToHistory(expression, result) {
    const historyItem = `${expression} = ${result}`;
    calculationHistory.unshift(historyItem);
    updateHistoryUI();
}

function updateHistoryUI() {
    historyList.innerHTML = '';
    calculationHistory.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        li.onclick = function() {
            display.value = item.split('=')[0].trim();
            toggleHistory();
        };
        historyList.appendChild(li);
    });
}

function toggleHistory() {
    historyPanel.classList.toggle('show');
}

function clearHistory() {
    calculationHistory = [];
    updateHistoryUI();
}

function deleteLast() {
    if (display.value === 'Error') {
        display.value = '';
    } else {
        display.value = display.value.slice(0, -1);
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Backspace') {
        deleteLast();
    }
});