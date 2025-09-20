import { Route, Routes } from "react-router-dom";
import Welcome from "./pages/Welcome";
import SignIn from "./pages/SignIn";
import LogIn from "./pages/LogIn";
import Home from "./pages/Home";
import Budgets from "./pages/Budgets";
import Expenses from "./pages/Expenses";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BudgetsProvider } from "./contexts/BudgetsContext";
import { ExpensesProvider } from "./contexts/ExpensesContext";

export default function App() {
  return (
    <>
      <BudgetsProvider>
        <ExpensesProvider>
          <Routes>
            <Route path="/" element={<Welcome />}></Route>
            <Route path="/sign-in" element={<SignIn />}></Route>
            <Route path="/log-in" element={<LogIn />}></Route>
            <Route path="/home/*" element={<Home />}>
              <Route path="budgets" element={<Budgets />} />
              <Route path="expenses" element={<Expenses />} />
            </Route>
          </Routes>
          <ToastContainer />
        </ExpensesProvider>
      </BudgetsProvider>
    </>
  );
}
