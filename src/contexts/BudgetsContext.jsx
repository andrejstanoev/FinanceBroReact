import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import calculateExpenseMoney from "../functions/calculateExpenseMoney";

import { auth, db } from "../firebase";
import { doc, updateDoc, arrayUnion, getDoc } from "firebase/firestore";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";

const BudgetsContext = createContext();

function BudgetsProvider({ children }) {
  const [budgets, setBudgets] = useState(null);
  const [isSelectedBudget, setIsSelectedBudget] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [hasBudgets, setHasBudgets] = useState(false);
  const [userDetails, setUserDetails] = useState(null);

  const navigate = useNavigate();

  function handleSelect(budget) {
    setSelectedBudget(budget);
    setIsSelectedBudget(true);
    navigate("/home/budgets");
  }

  function handleExit() {
    setIsSelectedBudget(false);
  }

  function handleCreateNewBudget() {
    setIsModalOpen(true);
  }

  function handleCancelCreate() {
    setIsModalOpen(false);
  }

  async function handleDeleteBudget(id) {
    const updatedBudgets = budgets.filter((budget) => budget.id !== id);

    try {
      const userDocRef = doc(db, "Users", userDetails.uid);

      await updateDoc(userDocRef, {
        budgets: updatedBudgets,
      });

      toast("❌ Budget Deleted", {
        position: "top-right",
        theme: "colored",
      });

      setBudgets(updatedBudgets);
      setIsSelectedBudget(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleEditBudget(e, id, name, money) {
    e.preventDefault();

    const expenseMoney = calculateExpenseMoney(selectedBudget);

    if (name === "") {
      document.querySelector(".js-editModal-error-message").innerHTML =
        "Please enter a name";
      return;
    }

    if (money === "") {
      document.querySelector(".js-editModal-error-message").innerHTML =
        "Please enter an amount";
      return;
    }

    if (money < expenseMoney) {
      document.querySelector(".js-editModal-error-message").innerHTML =
        "Not valid amount";
      return;
    }

    const updatedBudgets = budgets.map((budget) =>
      budget.id === id ? { ...budget, name, money } : budget
    );
    setBudgets(updatedBudgets);
    setIsEditModalOpen(false);

    setSelectedBudget((budget) => ({ ...budget, name, money }));

    try {
      const userDocRef = doc(db, "Users", userDetails.uid);

      const updatedBudgetsInFirestore = updatedBudgets.map((budget) =>
        budget.id === id ? { ...budget, name, money } : budget
      );

      await updateDoc(userDocRef, {
        budgets: updatedBudgetsInFirestore,
      });

      toast.info("Budget edited", {
        position: "top-right",
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleCreate(e, name, money) {
    e.preventDefault();

    if (!userDetails || !userDetails.uid) {
      console.log("User details are missing or invalid");
      return;
    }

    if (name === "") {
      document.querySelector(".js-error-message").innerHTML =
        "Please enter a budget name";
      return;
    }

    if (money === "") {
      document.querySelector(".js-error-message").innerHTML =
        "Please enter budget amount";
      return;
    }

    const newBudget = {
      id: uuidv4(),
      name,
      money,
      expenses: [],
    };

    try {
      const userDocRef = doc(db, "Users", userDetails.uid);

      console.log(userDocRef);

      await updateDoc(userDocRef, {
        budgets: arrayUnion(newBudget),
      });

      setBudgets((budgets) => [...budgets, newBudget]);
      setIsModalOpen(false);
      toast.success("New Budget Created", {
        position: "top-right",
        theme: "light",
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function fetchUserData() {
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        const docRef = doc(db, "Users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserDetails({
            ...docSnap.data(),
            uid: user.uid,
          });
          setBudgets(docSnap.data().budgets);
        }
      } else {
        setUserDetails(null);
        setBudgets(null);
      }
    });
  }

  return (
    <BudgetsContext.Provider
      value={{
        budgets,
        setBudgets,
        isSelectedBudget,
        setIsSelectedBudget,
        selectedBudget,
        setSelectedBudget,
        isModalOpen,
        setIsModalOpen,
        isEditModalOpen,
        setIsEditModalOpen,
        hasBudgets,
        setHasBudgets,
        handleSelect,
        handleExit,
        handleCreateNewBudget,
        handleCancelCreate,
        handleDeleteBudget,
        handleEditBudget,
        handleCreate,
        userDetails,
        setUserDetails,
        fetchUserData,
      }}
    >
      {children}
    </BudgetsContext.Provider>
  );
}

function useBudgets() {
  const context = useContext(BudgetsContext);

  return context;
}

export { BudgetsProvider, useBudgets };
