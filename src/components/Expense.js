import { useExpenses } from "../contexts/ExpensesContext";
import styles from "./Expense.module.css";

function Expense({ expense, budgetId }) {
  const { handleDeleteExpense } = useExpenses();
  return (
    <tr>
      <td>{expense.name}</td>
      <td>${expense.amount}</td>
      <td>{expense.date}</td>
      <td>
        <button
          className={styles.btn}
          onClick={() => handleDeleteExpense(budgetId, expense.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default Expense;
