import { useState } from "react";
import styles from "./Modal.module.css";
import { useBudgets } from "../contexts/BudgetsContext";

function Modal() {
  const [name, setName] = useState("");
  const [money, setMoney] = useState("");
  const { handleCancelCreate, handleCreate } = useBudgets();

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <form onSubmit={(e) => handleCreate(e, name, money)}>
          <h2>Create New Budget</h2>
          <input
            type="text"
            placeholder="Budget Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Budget Amount"
            value={money}
            onChange={(e) => setMoney(Number(e.target.value))}
          />
          <p className="js-error-message"></p>
          <button type="button" onClick={handleCancelCreate}>
            Cancel
          </button>
          <button type="submit">Create</button>
        </form>
      </div>
    </div>
  );
}

export default Modal;
