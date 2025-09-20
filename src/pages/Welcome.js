import { Link } from "react-router-dom";
import LogoName from "../components/LogoName";
import styles from "./Welcome.module.css";

export default function Welcome() {
  return (
    <div className={styles.welcomepage}>
      <header className={styles.topbar}>
        <LogoName className={styles.logo} />
        <div className={styles.links}>
          <Link to="/sign-in">Sign In</Link>
          <Link to="/log-in">Log In</Link>
        </div>
      </header>
      <main className={styles.main}>
        <h2 className={styles.h2}>
          <span className={styles.welcomeword}>Welcome</span> to FinanceBro
        </h2>
        <p className={styles.p}>
          Track, Save, Grow with FinanceBro - Take Control of Your Finances!
        </p>
      </main>
      <footer className={styles.footer}>
        <p>&copy; 2024 FinanceBro. All rights reserved.</p>
      </footer>
    </div>
  );
}
