import Expense from "../components/Expense";
import { useBudgets } from "../contexts/BudgetsContext";
import { useExpenses } from "../contexts/ExpensesContext";
import styles from "./Expenses.module.css";
import { useEffect } from "react";

function Expenses() {
  const { budgets } = useBudgets();
  const {
    hasExpenses,
    setHasExpenses,
    sortOrder,
    setSortOrder,
    combinedExpenses,
  } = useExpenses();

  useEffect(
    function () {
      let numExpenses = budgets?.reduce(
        (sum, budget) => sum + budget.expenses.length,
        0
      );
      if (numExpenses) {
        setHasExpenses(true);
      } else {
        setHasExpenses(false);
      }
    },
    [budgets, setHasExpenses]
  );

  return (
    <>
      <div className={styles.expensecontainer}>
        <p>All Expenses:</p>
        {hasExpenses ? (
          <>
            <div className={styles.sortoptions}>
              <label>Sort by: </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="date">Date</option>
                <option value="name">Name</option>
                <option value="amountDesc">Amount (Highest to Lowest)</option>
                <option value="amountAsc">Amount (Lowest to Highest)</option>
              </select>
            </div>
            <div className={styles.tablecontainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {combinedExpenses.map((expense) => (
                    <Expense
                      key={expense.id}
                      expense={expense}
                      budgetId={expense.budgetId}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className={styles.noexpensesmessage}>You have no expenses</p>
        )}
      </div>
    </>
  );
}

export default Expenses;
