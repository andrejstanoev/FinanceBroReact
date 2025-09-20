import { Link, useNavigate } from "react-router-dom";
import LogoName from "../components/LogoName";
import styles from "./LogIn.module.css";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { toast } from "react-toastify";

export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);

      toast.success("Logged in successfully!!", {
        position: "top-center",
        theme: "colored",
      });
      navigate("/home");
    } catch (error) {
      toast.error(error.message, {
        position: "bottom-center",
      });
    }
  }

  return (
    <div className={styles.background}>
      <header className={styles.topbar}>
        <LogoName />
        <div className={styles.links}>
          <Link to="/sign-in">Sign In</Link>
        </div>
      </header>
      <div className={styles.box}>
        <h1>Log In</h1>
        <form className={styles.form} onSubmit={handleLogin}>
          <p className={styles.p}>E-mail:</p>
          <input
            className={styles.input}
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p className={styles.p}>Password:</p>
          <input
            className={styles.input}
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br></br>
          <button className={styles.button} type="submit">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
