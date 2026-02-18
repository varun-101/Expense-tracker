/**
 * Expense Tracker Logic with Pie Chart Integration
 */

const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

// Global chart variable to handle updates
let myChart;

// Get transactions from local storage
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Add Transaction
function addTransaction(e) {
  e.preventDefault();
  
  if (text.value.trim() === '' || amount.value.trim() === '') {
    alert('Please add a description and amount');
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

// Generate Random ID
function generateID() {
  return Math.floor(Math.random() * 1000000000);
}

// Add Transactions to DOM list
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";
  const item = document.createElement("li");

  item.classList.add(transaction.amount < 0 ? "minus" : "plus");

  item.innerHTML = `
    ${transaction.text} <span>${sign}₹${Math.abs(transaction.amount).toFixed(2)}</span>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;
  list.appendChild(item);
}

// Update the balance, income, and expense values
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

  // Update Pie Chart with new values
  updateChart(parseFloat(income), parseFloat(expense));
}

// Initialize/Update the Pie Chart using Chart.js
function updateChart(income, expense) {
  const ctx = document.getElementById('myChart').getContext('2d');
  
  // If chart already exists, destroy it before creating a new one to avoid overlay
  if (myChart) {
    myChart.destroy();
  }

  // Handle case where both are 0 to show a neutral state
  const data = (income === 0 && expense === 0) ? [1, 0] : [income, expense];
  const labels = (income === 0 && expense === 0) ? ['No Data', ''] : ['Income', 'Expenses'];
  const colors = (income === 0 && expense === 0) ? ['#fce4ec', '#fce4ec'] : ['#2ecc71', '#ff4081'];

  myChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors,
        borderColor: '#fff',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: income !== 0 || expense !== 0,
          position: 'bottom',
          labels: {
            font: {
              family: 'Roboto Mono',
              size: 12
            }
          }
        },
        tooltip: {
          enabled: income !== 0 || expense !== 0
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

// Initialize Application
function Init() {
  list.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

Init();

form.addEventListener('submit', addTransaction);