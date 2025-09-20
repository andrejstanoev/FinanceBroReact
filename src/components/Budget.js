import styles from "./Budget.module.css";
import ProgressBar from "./ProgressBar";
import calculateExpenseMoney from "../functions/calculateExpenseMoney";
import { useBudgets } from "../contexts/BudgetsContext";

function Budget({ budget }) {
  const expenseMoney = calculateExpenseMoney(budget);

  const { setIsSelectedBudget, handleSelect } = useBudgets();

  let remaining = budget.money - expenseMoney;

  function handleClick() {
    setIsSelectedBudget(true);
    handleSelect(budget);
  }
  return (
    <div className={styles.container} onClick={handleClick}>
      <div className={styles.namemoney}>
        <p className={styles.budgetname}>{budget.name}</p>
        <p className={styles.budgetmoney}>${budget.money}</p>
      </div>
      <span className={styles.numitems}>
        {budget.expenses.length ? budget.expenses.length : null}
        {budget.expenses.length > 1
          ? " expenses"
          : budget.expenses.length === 1
          ? " expense"
          : "No expenses"}
      </span>
      <ProgressBar
        total={budget.money}
        remaining={remaining}
        spent={expenseMoney}
      />
    </div>
  );
}

export default Budget;
