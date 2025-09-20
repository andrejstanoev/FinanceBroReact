import { useEffect } from "react";
import styles from "./Home.module.css";
import { auth } from "../firebase";

import { Outlet, useLocation, useNavigate } from "react-router-dom";
import LogoName from "../components/LogoName";
import { NavLink } from "react-router-dom";
import Budget from "../components/Budget";
import { toast } from "react-toastify";
import BarChart from "../components/BarChart";

import { useBudgets } from "../contexts/BudgetsContext";
import { useExpenses } from "../contexts/ExpensesContext";

function Home() {
  const { budgets, setSelectedBudget, userDetails, fetchUserData } =
    useBudgets();
  const { sortOrder, setCombinedExpenses, combinedExpenses } = useExpenses();

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const allExpenses = budgets?.flatMap((budget) => budget.expenses);

    function formDate(date) {
      const [day, month, year] = date.split(".").map(Number);
      return new Date(year, month - 1, day);
    }

    const sortedExpenses = allExpenses?.sort((a, b) => {
      if (sortOrder === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortOrder === "date") {
        return formDate(b.date) - formDate(a.date);
      } else if (sortOrder === "amountDesc") {
        return b.amount - a.amount;
      } else if (sortOrder === "amountAsc") {
        return a.amount - b.amount;
      }
      return 0;
    });

    setCombinedExpenses(sortedExpenses);
  }, [budgets, sortOrder]);

  useEffect(function () {
    fetchUserData();
  }, []);

  async function handleLogOut() {
    try {
      await auth.signOut();
      navigate("/");

      toast.success("You have logged out", {
        position: "top-center",
        theme: "colored",
      });
      setSelectedBudget(null);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <>
      {userDetails ? (
        <>
          <header className={styles.header}>
            <div>
              <LogoName />
              <section>
                <span>
                  {userDetails.firstName} {userDetails.lastName}
                </span>
                <button onClick={handleLogOut}>Log Out</button>
              </section>
            </div>

            <nav className={styles.nav}>
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  isActive &&
                  !location.pathname.includes("/budgets") &&
                  !location.pathname.includes("/expenses")
                    ? "active"
                    : "nonactive"
                }
              >
                Home
              </NavLink>
              <NavLink to="/home/budgets">Budgets</NavLink>
              <NavLink to="/home/expenses">Expenses</NavLink>
            </nav>
          </header>
          <main>
            {location.pathname === "/home" ? (
              <div>
                <div className={styles.main}>
                  <section className={styles.infobox}>
                    <h1>Personal Information</h1>
                    <p>
                      First Name: <span>{userDetails.firstName}</span>
                    </p>
                    <p>
                      Last Name: <span>{userDetails.lastName}</span>
                    </p>
                    <p>
                      E-mail: <span>{userDetails.email}</span>
                    </p>
                  </section>
                  <section className={styles.section2}>
                    <section>
                      <div>
                        <p>
                          Num. Budgets: <br />
                          <span>{budgets.length}</span>
                        </p>
                      </div>
                      <div>
                        <p>
                          Num. Expenses: <br />
                          <span>{combinedExpenses?.length}</span>
                        </p>
                      </div>
                      <div>
                        <p>
                          Total Budget: <br />
                          <span>
                            $
                            {budgets.reduce(
                              (sum, budget) => sum + budget.money,
                              0
                            )}
                          </span>
                        </p>
                      </div>
                    </section>
                    <section>
                      <h2>Latest Budgets:</h2>
                      <div className={styles.budgets}>
                        {budgets.length ? (
                          budgets.map((budget, i) =>
                            i === budgets.length - 1 ||
                            i === budgets.length - 2 ? (
                              <Budget budget={budget} key={i} />
                            ) : null
                          )
                        ) : (
                          <p className={styles.nobudgets}>
                            You have no budgets
                          </p>
                        )}
                      </div>
                    </section>
                  </section>
                </div>
                {budgets.length ? (
                  <div className={styles.activity}>
                    <p>Activity:</p>
                    <div className={styles.chartcontainer}>
                      <BarChart budgets={budgets} />
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <Outlet />
            )}
          </main>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </>
  );
}

export default Home;
