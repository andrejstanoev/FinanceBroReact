import { createContext, useContext, useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useBudgets } from "./BudgetsContext";
import { useUsers } from "./UsersContext";

const ExpensesContext = createContext();

function ExpensesProvider({ children }) {
  const [hasExpenses, setHasExpenses] = useState(false);
  const [sortOrder, setSortOrder] = useState("date");
  const [combinedExpenses, setCombinedExpenses] = useState([]);

  const {
    budgets,
    setBudgets,
    selectedBudget,
    isSelectedBudget,
    setSelectedBudget,
    userDetails,
  } = useBudgets();

  async function handleDeleteExpense(budgetId, expenseId) {
    const updatedBudgets = budgets.map((budget) =>
      budget.id === budgetId
        ? {
            ...budget,
            expenses: budget.expenses.filter(
              (expense) => expense.id !== expenseId
            ),
          }
        : budget
    );

    setBudgets(updatedBudgets);

    if (isSelectedBudget && selectedBudget.id === budgetId) {
      setSelectedBudget((selectedBudget) => ({
        ...selectedBudget,
        expenses: selectedBudget.expenses.filter(
          (expense) => expense.id !== expenseId
        ),
      }));
    }

    try {
      const userDocRef = doc(db, "Users", userDetails.uid);

      await updateDoc(userDocRef, {
        budgets: updatedBudgets,
      });

      toast("❌ Expense Deleted", {
        position: "top-right",
        theme: "colored",
      });
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <ExpensesContext.Provider
      value={{
        hasExpenses,
        setHasExpenses,
        sortOrder,
        setSortOrder,
        combinedExpenses,
        setCombinedExpenses,
        handleDeleteExpense,
      }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

function useExpenses() {
  const context = useContext(ExpensesContext);

  return context;
}

export { ExpensesProvider, useExpenses };
