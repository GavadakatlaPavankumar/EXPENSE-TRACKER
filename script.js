// =========================================
// EXPENSE TRACKER
// Part 1 - Variables & Local Storage
// =========================================


// =========================================
// Selecting HTML Elements
// =========================================

const expenseForm = document.getElementById("expenseForm");

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const typeInput = document.getElementById("type");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");

const searchInput = document.getElementById("search");
const filterInput = document.getElementById("filter");


// =========================================
// Variables
// =========================================

// Stores all transactions

let transactions = [];

// Used while editing a transaction

let editIndex = -1;


// =========================================
// Load Data from Local Storage
// =========================================

function loadTransactions() {

    const storedTransactions =
        localStorage.getItem("transactions");

    if (storedTransactions != null) {

        transactions = JSON.parse(storedTransactions);

    }

}


// =========================================
// Save Data to Local Storage
// =========================================

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// =========================================
// Initial Function
// =========================================

loadTransactions();

// =========================================
// Part 2 - Dashboard & Display Transactions
// =========================================


// =========================================
// Update Dashboard
// =========================================

function updateDashboard() {

    let totalIncome = 0;
    let totalExpense = 0;

    // Calculate Income and Expense

    for (let i = 0; i < transactions.length; i++) {

        if (transactions[i].type === "Income") {

            totalIncome += Number(transactions[i].amount);

        }

        else {

            totalExpense += Number(transactions[i].amount);

        }

    }

    // Calculate Balance

    let currentBalance = totalIncome - totalExpense;

    // Display Values

    balance.textContent = "₹" + currentBalance.toFixed(2);

    income.textContent = "₹" + totalIncome.toFixed(2);

    expense.textContent = "₹" + totalExpense.toFixed(2);

}



// =========================================
// Display Transactions
// =========================================

function displayTransactions() {

    transactionList.innerHTML = "";

    // If no transactions

    if (transactions.length === 0) {

        transactionList.innerHTML = `

            <tr>

                <td colspan="6">

                    No Transactions Found

                </td>

            </tr>

        `;

        return;

    }

    // Display each transaction

    for (let i = 0; i < transactions.length; i++) {

        let transaction = transactions[i];

        let row = document.createElement("tr");

        row.innerHTML = `

            <td>${transaction.title}</td>

            <td>${transaction.category}</td>

            <td>${transaction.date}</td>

            <td>₹${transaction.amount}</td>

            <td>${transaction.type}</td>

            <td>

                <button class="edit-btn"

                    onclick="editTransaction(${i})">

                    Edit

                </button>

                <button class="delete-btn"

                    onclick="deleteTransaction(${i})">

                    Delete

                </button>

            </td>

        `;

        transactionList.appendChild(row);

    }

}



// =========================================
// Initial Display
// =========================================

updateDashboard();

displayTransactions();

// =========================================
// Part 3 - Add Transaction
// =========================================

expenseForm.addEventListener("submit", addTransaction);


// =========================================
// Add Transaction Function
// =========================================

function addTransaction(event) {

    // Prevent page refresh

    event.preventDefault();


    // Read input values

    let title = titleInput.value.trim();

    let amount = Number(amountInput.value);

    let category = categoryInput.value;

    let date = dateInput.value;

    let type = typeInput.value;


    // Validation

    if (title === "") {

        alert("Please enter the title.");

        return;

    }

    if (amount <= 0) {

        alert("Amount should be greater than zero.");

        return;

    }

    if (date === "") {

        alert("Please select a date.");

        return;

    }


    // Create Transaction Object

    let transaction = {

        title: title,

        amount: amount,

        category: category,

        date: date,

        type: type

    };


    // Add or Update

    if (editIndex == -1) {

        transactions.push(transaction);

    }

    else {

        transactions[editIndex] = transaction;

        editIndex = -1;

        expenseForm.querySelector("button").textContent = "Add Transaction";

    }


    // Save Data

    saveTransactions();


    // Refresh Dashboard and Table

    updateDashboard();

    displayTransactions();


    // Clear Form

    expenseForm.reset();

}

// =========================================
// Part 4 - Delete & Edit Transaction
// =========================================


// =========================================
// Delete Transaction
// =========================================

function deleteTransaction(index) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (confirmDelete) {

        // Remove one transaction from the array
        transactions.splice(index, 1);

        // Save updated data
        saveTransactions();

        // Refresh dashboard
        updateDashboard();

        // Refresh table
        displayTransactions();

    }

}


// =========================================
// Edit Transaction
// =========================================

function editTransaction(index) {

    // Get the selected transaction
    let transaction = transactions[index];

    // Display its values in the form
    titleInput.value = transaction.title;

    amountInput.value = transaction.amount;

    categoryInput.value = transaction.category;

    dateInput.value = transaction.date;

    typeInput.value = transaction.type;

    // Store the index being edited
    editIndex = index;

    // Change button text
    expenseForm.querySelector("button").textContent =
        "Update Transaction";

}

// =========================================
// Part 5 - Search Transactions
// =========================================

searchInput.addEventListener("keyup", searchTransaction);

function searchTransaction() {

    let searchText = searchInput.value.toLowerCase();

    let filteredTransactions = [];

    for (let i = 0; i < transactions.length; i++) {

        let title = transactions[i].title.toLowerCase();

        if (title.includes(searchText)) {

            filteredTransactions.push(transactions[i]);

        }

    }

    displayFilteredTransactions(filteredTransactions);

}



// =========================================
// Display Filtered Transactions
// =========================================

function displayFilteredTransactions(list) {

    transactionList.innerHTML = "";

    if (list.length === 0) {

        transactionList.innerHTML = `

        <tr>

            <td colspan="6">

                No Matching Transactions

            </td>

        </tr>

        `;

        return;

    }

    for (let i = 0; i < list.length; i++) {

        let transaction = list[i];

        let row = document.createElement("tr");

        row.innerHTML = `

        <td>${transaction.title}</td>

        <td>${transaction.category}</td>

        <td>${transaction.date}</td>

        <td>₹${transaction.amount}</td>

        <td>${transaction.type}</td>

        <td>

            <button class="edit-btn"
            onclick="editTransaction(${transactions.indexOf(transaction)})">

            Edit

            </button>

            <button class="delete-btn"
            onclick="deleteTransaction(${transactions.indexOf(transaction)})">

            Delete

            </button>

        </td>

        `;

        transactionList.appendChild(row);

    }

}

// =========================================
// Part 6 - Filter Transactions
// =========================================

filterInput.addEventListener("change", filterTransactions);

function filterTransactions() {

    let selectedType = filterInput.value;

    // If "All" is selected
    if (selectedType === "All") {

        displayTransactions();

        return;

    }

    let filteredTransactions = [];

    // Check each transaction
    for (let i = 0; i < transactions.length; i++) {

        if (transactions[i].type === selectedType) {

            filteredTransactions.push(transactions[i]);

        }

    }

    displayFilteredTransactions(filteredTransactions);

}

