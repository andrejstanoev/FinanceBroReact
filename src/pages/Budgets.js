import { useEffect } from "react";
import styles from "./Budgets.module.css";
import BudgetList from "../components/BudgetList";
import SelectedBudget from "../components/SelectedBudget";
import Modal from "../components/Modal";
import { useBudgets } from "../contexts/BudgetsContext";
import { useExpenses } from "../contexts/ExpensesContext";

function Budgets() {
  const {
    budgets,
    setHasBudgets,
    isSelectedBudget,
    hasBudgets,
    isModalOpen,
    handleCreateNewBudget,
    userDetails,
  } = useBudgets();
  const { setHasExpenses } = useExpenses();

  useEffect(
    function () {
      if (budgets?.length > 0) {
        setHasBudgets(true);
      } else {
        setHasBudgets(false);
      }
    },
    [budgets]
  );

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
    [budgets]
  );

  return (
    <>
      {userDetails ? (
        <div>
          <div className={styles.budgetcontainer}>
            {isSelectedBudget ? null : (
              <p className={styles.allbudgetsmessage}>All Budgets</p>
            )}
            {isSelectedBudget ? (
              <SelectedBudget />
            ) : hasBudgets ? (
              <div className={styles.budgets}>
                <div
                  className={styles.container}
                  onClick={handleCreateNewBudget}
                >
                  <span>+</span>
                  <p>Create a new budget</p>
                </div>
                <BudgetList budgets={budgets} />
              </div>
            ) : (
              <div
                className={styles.nobudgetscontainer}
                onClick={handleCreateNewBudget}
              >
                <p>You have no budgets created</p>
                <p>Create a new budget</p>
                <p>+</p>
              </div>
            )}
          </div>
          {isModalOpen && <Modal />}
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </>
  );
}

export default Budgets;
