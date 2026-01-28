// DOM elements
const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const expenseChartCanvas = document.getElementById('expenseChart').getContext('2d');

// Local storage transactions
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

let expenseChart; // To hold the chart instance

/**
 * NOTE: The term "patch ups" from the meeting summary was too ambiguous to implement.
 * This implementation focuses on the concrete requirements: charts and a printable, colored UI.
 * A pie chart has been added to visualize income vs. expense distribution.
 */

// Add a new transaction
function addTransaction(e) {
    e.preventDefault();
    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please add text and amount');
    } else {
        const transaction = {
            id: generateID(),
            text: text.value,
            amount: +amount.value
        };

        transactions.push(transaction);
        addTransactionDOM(transaction);
        updateValues();
        updateLocalStorage();
        text.value = '';
        amount.value = '';
    }
}

// Generate a random ID
function generateID() {
    return Math.floor(Math.random() * 1000000000);
}

// Add transaction to the DOM list
function addTransactionDOM(transaction) {
    const sign = transaction.amount < 0 ? "-" : "+";
    const item = document.createElement("li");
    item.classList.add(transaction.amount < 0 ? "minus" : "plus");
    item.innerHTML = `
      ${transaction.text} <span>${sign}${Math.abs(transaction.amount)}</span>
      <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;
    list.appendChild(item);
}

// Update balance, income, and expense values
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0).toFixed(2);
    const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1).toFixed(2);

    balance.innerText = `₹${total}`;
    money_plus.innerText = `₹${income}`;
    money_minus.innerText = `₹${expense}`;

    // Update the chart with new values
    updateChart(income, expense);
}

// Remove transaction by ID
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    Init();
}

// Update local storage with current transactions
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Initialize or update the expense distribution chart
function updateChart(income, expense) {
    // If chart doesn't exist, create it
    if (!expenseChart) {
        expenseChart = new Chart(expenseChartCanvas, {
            type: 'pie',
            data: {
                labels: ['Income', 'Expense'],
                datasets: [{
                    label: 'Transaction Distribution',
                    data: [income, expense],
                    backgroundColor: [
                        '#2ecc71', // Income color
                        '#c0392b'  // Expense color
                    ],
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Income vs. Expense'
                    }
                }
            }
        });
    } else {
        // If chart exists, update its data
        expenseChart.data.datasets[0].data[0] = income;
        expenseChart.data.datasets[0].data[1] = expense;
        expenseChart.update();
    }
}

// Initialize the application
function Init() {
    list.innerHTML = null;
    transactions.forEach(addTransactionDOM);
    updateValues();
}

// Event Listeners
form.addEventListener('submit', addTransaction);

// Initial application load
Init();