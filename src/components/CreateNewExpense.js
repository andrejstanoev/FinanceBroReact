import { useState } from "react";
import styles from "./CreateNewExpense.module.css";
import { v4 as uuidv4 } from "uuid";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";
import calculateExpenseMoney from "../functions/calculateExpenseMoney";
import { useBudgets } from "../contexts/BudgetsContext";
import { useUsers } from "../contexts/UsersContext";

function CreateNewExpense() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { selectedBudget, setBudgets, setSelectedBudget, userDetails } =
    useBudgets();

  function showErrorMessage(message) {
    setErrorMessage(message);
    setTimeout(() => {
      setErrorMessage("");
    }, 3000);
  }

  async function handleCreateNewExpense(id, name, amount) {
    if (name === "") {
      showErrorMessage("Please enter a name");
      return;
    }

    if (amount === "") {
      showErrorMessage("Please enter an amount");
      return;
    }

    if (amount > selectedBudget.money - calculateExpenseMoney(selectedBudget)) {
      showErrorMessage("Insufficient budget!");
      return;
    }

    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    const formattedDate = `${day < 10 ? `0${day}` : day}.${
      month < 10 ? `0${month}` : month
    }.${year}`;

    const newExpense = {
      id: uuidv4(),
      budgetId: selectedBudget.id,
      name,
      amount,
      date: formattedDate,
    };
    console.log(newExpense);

    setName("");
    setAmount("");

    setBudgets((budgets) =>
      budgets.map((budget) =>
        budget.id === id
          ? { ...budget, expenses: [...budget.expenses, newExpense] }
          : budget
      )
    );
    setSelectedBudget((budget) => ({
      ...budget,
      expenses: [...budget.expenses, newExpense],
    }));

    try {
      const userDocRef = doc(db, "Users", userDetails.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userData = userDoc.data();
        const updatedBudgets = userData.budgets.map((budget) =>
          budget.id === selectedBudget.id
            ? { ...budget, expenses: [...budget.expenses, newExpense] }
            : budget
        );

        await updateDoc(userDocRef, {
          budgets: updatedBudgets,
        });

        toast.success("New expense added", {
          position: "top-right",
        });
      } else {
        console.error("User document does not exist");
      }
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div className={styles.createnewexpense}>
      <h3>Add a new expense</h3>
      <p>Expense Name</p>
      <input
        type="text"
        placeholder="e.g. Phone"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Expense Amount</p>
      <input
        type="text"
        placeholder="e.g. 1000"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
      <p className="js-addExpense-error-message">{errorMessage}</p>
      <button
        onClick={() => handleCreateNewExpense(selectedBudget.id, name, amount)}
      >
        Add
      </button>
    </div>
  );
}

export default CreateNewExpense;
