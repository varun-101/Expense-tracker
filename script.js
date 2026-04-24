// DOM Elements
const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const dateInput = document.getElementById("date");
const incomeAmount = document.getElementById("income-amount");
const expenseAmount = document.getElementById("expense-amount");

// Initialize Chart.js
let expenseChart;

// Get transactions from local storage
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Set default date to today
dateInput.valueAsDate = new Date();

// Add Transaction
function addTransaction(e) {
  e.preventDefault();

  const isIncome = incomeAmount.value.trim() !== '';
  const isExpense = expenseAmount.value.trim() !== '';

  if (text.value.trim() === '' || (!isIncome && !isExpense)) {
    alert('Please add a description and either an income or expense amount.');
    return;
  }

  let finalAmount = 0;
  if (isIncome && isExpense) {
    alert('Please fill only one: Income or Expense.');
    return;
  } else if (isIncome) {
    finalAmount = +incomeAmount.value;
  } else {
    finalAmount = -expenseAmount.value;
  }

  const transaction = {
    id: generateID(),
    text: text.value,
    amount: finalAmount,
    date: dateInput.value
  };

  transactions.push(transaction);

  addTransactionDOM(transaction);
  updateValues();
  updateLocalStorage();
  updateChart();

  // Reset form
  text.value = '';
  incomeAmount.value = '';
  expenseAmount.value = '';
  dateInput.valueAsDate = new Date();
}

// Generate Random ID
function generateID() {
  return Math.floor(Math.random() * 1000000000);
}

// Add Transactions to DOM list
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";
  const item = document.createElement("li");

  item.classList.add(transaction.amount < 0 ? "minus" : "plus");

  // Format date for display
  const displayDate = new Date(transaction.date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short'
  });

  item.innerHTML = `
    <div class="transaction-info">
      <span class="transaction-text">${transaction.text}</span>
      <small class="transaction-date">${displayDate}</small>
    </div>
    <div class="transaction-amount">
      <span>${sign}₹${Math.abs(transaction.amount).toFixed(2)}</span>
      <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </div>
  `;
  list.appendChild(item);
}

// Update the balance, income and expense
function updateValues() {
  const amounts = transactions.map(transaction => transaction.amount);
  
  const total = amounts
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
    
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
    
  const expense = (
    amounts
      .filter(item => item < 0)
      .reduce((acc, item) => (acc += item), 0) * -1
  ).toFixed(2);

  balance.innerText = `₹${total}`;
  money_plus.innerText = `+₹${income}`;
  money_minus.innerText = `-₹${expense}`;
}

// Update Chart Visualization
function updateChart() {
  const ctx = document.getElementById('expense-chart').getContext('2d');
  
  // Group expenses by description
  const expenses = transactions.filter(t => t.amount < 0);
  const categories = {};
  
  expenses.forEach(t => {
    const desc = t.text.toLowerCase().trim();
    categories[desc] = (categories[desc] || 0) + Math.abs(t.amount);
  });

  const labels = Object.keys(categories);
  const data = Object.values(categories);

  if (expenseChart) {
    expenseChart.destroy();
  }

  if (data.length === 0) {
    // Show placeholder or empty state if no expenses
    return;
  }

  expenseChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels.map(l => l.charAt(0).toUpperCase() + l.slice(1)),
      datasets: [{
        data: data,
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#2ecc71', '#c0392b'
        ],
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
        }
      }
    }
  });
}

// Remove Transaction by ID
function removeTransaction(id) {
  transactions = transactions.filter(transaction => transaction.id !== id);
  updateLocalStorage();
  Init();
}

// Update Local Storage
function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Init App
function Init() {
  list.innerHTML = '';
  transactions.sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending
  transactions.forEach(addTransactionDOM);
  updateValues();
  updateChart();
}

Init();

form.addEventListener('submit', addTransaction);