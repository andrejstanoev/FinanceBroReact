import { useEffect, useState } from "react";
import calculateExpenseMoney from "../functions/calculateExpenseMoney";
import ExpensesList from "./ExpensesList";
import ProgressBar from "./ProgressBar";
import styles from "./SelectedBudget.module.css";
import CreateNewExpense from "./CreateNewExpense";
import EditModal from "./EditModal";
import { useBudgets } from "../contexts/BudgetsContext";

function SelectedBudget() {
  const {
    selectedBudget,
    isEditModalOpen,
    handleExit,
    setIsEditModalOpen,
    handleDeleteBudget,
  } = useBudgets();
  const [name, setName] = useState(selectedBudget.name);
  const [money, setMoney] = useState(selectedBudget.money);

  useEffect(
    function () {
      function handle(e) {
        if (e.code === "Escape" && !isEditModalOpen) handleExit();
      }
      document.addEventListener("keydown", handle);

      return function () {
        document.removeEventListener("keydown", handle);
      };
    },
    [isEditModalOpen, handleExit]
  );

  return (
    <div>
      <div className={styles.buttons}>
        <div>
          <button className={styles.exitbutton} onClick={handleExit}>
            ↩
          </button>
          <span>My Expenses</span>
        </div>

        <div className={styles.actionbuttons}>
          <button
            className={styles.editbutton}
            onClick={() => setIsEditModalOpen(true)}
          >
            Edit
          </button>
          <button
            className={styles.deletebutton}
            onClick={() => handleDeleteBudget(selectedBudget.id)}
          >
            Delete
          </button>
        </div>
      </div>
      <div className={styles.middlecontainer}>
        <div className={styles.budgetcontainer}>
          <div className={styles.namemoney}>
            <p className={styles.name}>{selectedBudget.name}</p>
            <p className={styles.money}>${selectedBudget.money}</p>
          </div>
          <span className={styles.numitems}>
            {selectedBudget.expenses.length
              ? selectedBudget.expenses.length
              : null}
            {selectedBudget.expenses.length > 1
              ? " expenses"
              : selectedBudget.expenses.length === 1
              ? " expense"
              : "No expenses"}
          </span>
          <ProgressBar
            total={selectedBudget.money}
            remaining={
              selectedBudget.money - calculateExpenseMoney(selectedBudget)
            }
            spent={calculateExpenseMoney(selectedBudget)}
          />
        </div>
        <CreateNewExpense />
      </div>
      <div className={styles.expensecontainer}>
        <h2>Latest expenses</h2>
        {selectedBudget.expenses.length < 1 ? (
          <p className={styles.noexpensesmessage}>You have no expenses</p>
        ) : (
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
              <ExpensesList budget={selectedBudget} />
            </table>
          </div>
        )}
      </div>

      {isEditModalOpen && (
        <EditModal
          name={name}
          setName={setName}
          money={money}
          setMoney={setMoney}
        />
      )}
    </div>
  );
}

export default SelectedBudget;
