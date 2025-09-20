import { useEffect } from "react";
import styles from "./EditModal.module.css";
import { useBudgets } from "../contexts/BudgetsContext";

function EditModal({ name, money, setName, setMoney }) {
  const { setIsEditModalOpen, selectedBudget, handleEditBudget } = useBudgets();

  function handleCancle() {
    setIsEditModalOpen(false);
    setName((name) => selectedBudget.name);
    setMoney((money) => selectedBudget.money);
  }

  useEffect(function () {
    function handle(e) {
      if (e.code === "Escape") handleCancle();
    }
    document.addEventListener("keydown", handle);

    return function () {
      document.removeEventListener("keydown", handle);
    };
  }, []);

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <form
          onSubmit={(e) => {
            handleEditBudget(e, selectedBudget.id, name, money);
          }}
        >
          <h2>Edit Budget</h2>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            value={money}
            onChange={(e) => setMoney(Number(e.target.value))}
          />
          <p className="js-editModal-error-message"></p>
          <button type="button" onClick={handleCancle}>
            Cancel
          </button>
          <button type="submit">Edit</button>
        </form>
      </div>
    </div>
  );
}

export default EditModal;
