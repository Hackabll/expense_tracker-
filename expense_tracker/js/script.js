const savedtheme = localStorage.getItem("theme");
window.addEventListener("load", () => {
  if (savedtheme === "dark") {
    document.body.classList.add("dark");
  }
});

const usernameSpan = document.getElementById("usernameinindex");
const loggedInUser = JSON.parse(localStorage.getItem("currentuser"));

if (loggedInUser) {
  usernameSpan.textContent = loggedInUser;
} else {
  window.location.href = "login.html";
}

const transactionKey = `transactions_${loggedInUser}`;
const balance = document.getElementById("balance");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const list = document.getElementById("list");
const form = document.getElementById("form");
const category = document.getElementById("category");
const toggle = document.getElementById("toggle");
const search = document.getElementById("search");

let transactions = JSON.parse(localStorage.getItem(transactionKey)) || [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (text.value === "" || amount.value === "" || category.value === "") {
    alert("All fields are necessary");
    return;
  }

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: Number(amount.value),
    date: new Date().toISOString(),
    category: category.value
  };

  transactions.push(transaction);

  addTransactionToList(transaction);
  updateBalance();
  saveToLocalStorage();
  updateChart();

  text.value = "";
  amount.value = "";
  category.value = "";
});

search.addEventListener("input", () => {
  const searched = search.value.toLowerCase().trim();
  list.innerHTML = "";

  if (searched === "") {
    transactions.forEach(addTransactionToList);
    return;
  }

  transactions.forEach(transaction => {
    if (transaction.text.toLowerCase().includes(searched)) {
      const regex = new RegExp(`(${searched})`, "gi");
      const highlightedText = transaction.text.replace(regex, "<mark>$1</mark>");

      const searcheditem = document.createElement("li");
      searcheditem.className = transaction.amount < 0 ? "minus" : "plus";

      searcheditem.innerHTML = `
        ${highlightedText}
        ${transaction.category}
        <span>₹${transaction.amount}</span>
        ${new Date(transaction.date).toLocaleDateString("en-IN")}
      `;

      list.appendChild(searcheditem);
    }
  });
});

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
});

function addTransactionToList(transaction) {
  const item = document.createElement("li");
  item.className = transaction.amount < 0 ? "minus" : "plus";

  item.innerHTML = `
    <span class="t-text">${transaction.text}</span>
    <span class="t-category">${transaction.category}</span>
    <span class="t-amount">₹${transaction.amount}</span>
    ${new Date(transaction.date).toLocaleDateString("en-IN")}
    <button class="editbutton" onclick="editTransaction(${transaction.id})">Edit</button>
    <button class="deletebutton" onclick="removeTransaction(${transaction.id})">Delete</button>
  `;

  list.appendChild(item);
}

function updateBalance() {
  let total = 0;
  transactions.forEach(t => total += t.amount);
  balance.innerText = "₹" + total;
}

function updateUI() {
  list.innerHTML = "";
  transactions.forEach(addTransactionToList);
  updateBalance();
}

function saveToLocalStorage() {
  localStorage.setItem(transactionKey, JSON.stringify(transactions));
}

function clearExpenses() {
  transactions = [];
  localStorage.removeItem(transactionKey);
  updateUI();
  updateChart();
}

function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveToLocalStorage();
  updateUI();
  updateChart();
}

function editTransaction(id) {
  const transaction = transactions.find(t => t.id === id);
  if (!transaction) return;

  const newtext = prompt("enter new text", transaction.text);
  const newAmount = prompt("enter new amount", transaction.amount);
  const newCategory = prompt("enter new category", transaction.category);

  const validCategories = ["Food", "Bills", "Travel", "Shopping"];

  if (!newtext || isNaN(newAmount) || !validCategories.includes(newCategory)) {
    alert("Invalid input!");
    return;
  }

  transaction.text = newtext;
  transaction.amount = Number(newAmount);
  transaction.category = newCategory;
  transaction.date = new Date().toISOString();

  saveToLocalStorage();
  updateUI();
  updateChart();
}

function getTotals() {
  const totals = {
    Food: 0,
    Bills: 0,
    Travel: 0,
    Shopping: 0
  };

  transactions.forEach(transaction => {
    totals[transaction.category] += Math.abs(transaction.amount);
  });

  return totals;
}

let chart;

function updateChart() {
  const totals = getTotals();

  const data = {
    labels: Object.keys(totals),
    datasets: [{
      data: Object.values(totals),
      backgroundColor: [
        "#ff6384",
        "#36a2eb",
        "#ffcd56",
        "#4caf50"
      ]
    }]
  };

  const canvas = document.getElementById("expenseChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: data
  });
}

updateUI();
updateChart();
