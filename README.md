# Financial Tracker

A modern web application for tracking income and expenses with data visualization and historical analysis.

## Features

- **Separate Income/Expense Entries**: Intuitive input fields for distinct financial records.
- **Historical Data Clarity**: Each transaction includes a date, allowing for better tracking over time.
- **Data Visualization**: Dynamic doughnut charts powered by Chart.js provide a visual breakdown of your expenses by category.
- **Real-time Balance**: Automatically calculates your total balance, total income, and total expenses.
- **Local Storage**: Your data is persisted locally in your browser.
- **Responsive Design**: Works seamlessly on desktops and mobile devices.

## How to Use

1. **Add a Transaction**:
   - Enter a description (e.g., "Salary", "Rent").
   - Select the date of the transaction.
   - Enter the amount in either the **Income** or **Expense** field.
   - Click **Add Transaction**.
2. **View Insights**:
   - Check the **Expense Breakdown** chart to see where your money is going.
   - Review the **Transaction History** for a chronological list of activities.
3. **Manage Data**:
   - Delete any transaction by hovering over it and clicking the 'x' button.

## Technologies Used

- HTML5 & CSS3 (Custom Properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- [Chart.js](https://www.chartjs.org/) for data visualization
- LocalStorage API for data persistence

## Development

The project is built with clean, modular code. The logic is separated into:
- `index.html`: Structure and layout.
- `style.css`: Modern UI/UX styling.
- `script.js`: Core application logic and chart integration.

---
*Date: 2026-04-24*