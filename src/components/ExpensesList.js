import Expense from "./Expense";

function ExpensesList({ budget }) {
  return (
    <tbody>
      {budget.expenses.map((expense) => (
        <Expense key={expense.id} expense={expense} budgetId={budget.id} />
      ))}
    </tbody>
  );
}

export default ExpensesList;
