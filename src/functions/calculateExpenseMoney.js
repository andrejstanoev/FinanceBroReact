export default function calculateExpenseMoney(budget) {
  const expenseMoney = budget.expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );
  return expenseMoney;
}
