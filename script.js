document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("expense-form");
  const expenseNameInput = document.getElementById("expense-name");
  const expenseAmountInput = document.getElementById("expense-amount");
  const container = document.querySelector(".container");

  // Create and append expense list + total dynamically
  const expenseList = document.createElement("ul");
  expenseList.id = "expense-list";
  const totalDisplay = document.createElement("h2");
  totalDisplay.id = "total-display";
  container.appendChild(expenseList);
  container.appendChild(totalDisplay);

  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

  // Save expenses to localStorage
  function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }

  // Add expense
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value);
    if (!name || isNaN(amount) || amount <= 0) {
      alert("⚠️ Please enter valid expense details.");
      return;
    }

    expenses.push({ name, amount });
    saveExpenses();
    renderExpenses();

    expenseNameInput.value = "";
    expenseAmountInput.value = "";
  });

  // Delete expense
  expenseList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const index = e.target.dataset.index;
      expenses.splice(index, 1);
      saveExpenses();
      renderExpenses();
    }
  });

  // Render all expenses
  function renderExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
      expenseList.innerHTML = `<li class="empty-msg">No expenses added yet 💸</li>`;
      totalDisplay.textContent = "Total: ₹0.00";
      return;
    }

    let total = 0;

    expenses.forEach((expense, index) => {
      const li = document.createElement("li");
      li.classList.add("expense-item");

      li.innerHTML = `
        <span class="expense-name">${expense.name}</span>
        <span class="expense-amount">₹${expense.amount.toFixed(2)}</span>
        <button class="delete-btn" data-index="${index}">🗑</button>
      `;

      total += expense.amount;
      expenseList.appendChild(li);
    });

    totalDisplay.textContent = `Total: ₹${total.toFixed(2)}`;
  }

  // Initial render
  renderExpenses();
});
