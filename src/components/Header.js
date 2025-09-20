import styles from "./Header.module.css";
import LogoName from "./LogoName";
import { NavLink } from "react-router-dom";

function Header({ handleLogOut, userDetails }) {
  return (
    <header className={styles.header}>
      <div>
        <LogoName />
        <button onClick={handleLogOut}>Log Out</button>
      </div>
      <section>
        <h1>Hello {userDetails.firstName}!!</h1>
        <nav className={styles.nav}>
          <NavLink to="/home">Home</NavLink>
          <NavLink to="/home/budgets">Budgets</NavLink>
          <NavLink to="/home/expenses">Expenses</NavLink>
        </nav>
      </section>
    </header>
  );
}

export default Header;
