// 2. Variables iniciales
let budgetValue = 0;
let totalExpensesValue = 0;

// 3. Gastos iniciales: [categoría, importe]
let expenseEntries = [
  ["groceries", 33],
  ["restaurants", 50],
  ["transport", 12],
  ["home", 70],
  ["subscriptions", 14],
  ["groceries", 28],
  ["subscriptions", 12],
];

// 4. Gastos totales
for (let i = 0; i < expenseEntries.length; i++) {
  totalExpensesValue += expenseEntries[i][1];
  console.log("Valor total de los gastos: " + totalExpensesValue);
}

// 5. Gasto promedio
function calculateAverageExpense() {
  if (expenseEntries.length === 0) {
    return 0;
  }
  return totalExpensesValue / expenseEntries.length;
}

// 6. Saldo
function calculateBalance() {
  return budgetValue - totalExpensesValue;
}

// 7. Color del saldo
let balanceColor = "green";

function updateBalanceColor() {
  const balance = calculateBalance();

  if (balance < 0) {
    balanceColor = "red";
  } else if (balance < budgetValue * 0.25) {
    balanceColor = "orange";
  } else {
    balanceColor = "green";
  }
}

// 8. Gastos de una categoría
function calculateCategoryExpenses(category) {
  let categoryTotal = 0;

  for (let i = 0; i < expenseEntries.length; i++) {
    if (expenseEntries[i][0] === category) {
      categoryTotal += expenseEntries[i][1];
    }
  }

  return categoryTotal;
}

// 9. Categoría más grande
function calculateLargestCategory() {
  const categories = [
    "groceries",
    "restaurants",
    "transport",
    "home",
    "subscriptions",
  ];
  const categoriesData = [];

  for (let i = 0; i < categories.length; i++) {
    categoriesData.push([
      categories[i],
      calculateCategoryExpenses(categories[i]),
    ]);
  }

  let largestName = categoriesData[0][0];
  let largestTotal = categoriesData[0][1];

  for (let i = 1; i < categoriesData.length; i++) {
    if (categoriesData[i][1] > largestTotal) {
      largestName = categoriesData[i][0];
      largestTotal = categoriesData[i][1];
    }
  }

  return largestName;
}

// 10. Añadir un gasto
function addExpenseEntry(entry) {
  const category = entry[0];
  const amount = Number(entry[1]);

  expenseEntries.push([category, amount]);
  totalExpensesValue += amount;
}