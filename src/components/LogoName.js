import { Link } from "react-router-dom";
import styles from "./LogoName.module.css";

function LogoName() {
  return (
    <Link to="/" className={styles.logo}>
      FinanceBro
    </Link>
  );
}

export default LogoName;
