import { Link } from "react-router-dom";
import LogoName from "../components/LogoName";
import styles from "./SignIn.module.css";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { setDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      const user = auth.currentUser;
      console.log(user);
      if (user) {
        await setDoc(doc(db, "Users", user.uid), {
          email: user.email,
          firstName: firstName,
          lastName: lastName,
          budgets: [],
        });
      }
      toast.success("You have registered successfully!! You are logged in", {
        position: "top-center",
        theme: "colored",
      });
      setEmail("");
      setPassword("");
      setFirstName("");
      setLastName("");
      navigate("/home");
    } catch (error) {
      console.log(error.message);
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
          <Link to="/log-in">Log In</Link>
        </div>
      </header>
      <div className={styles.box}>
        <h1>Create An Account! 🚀</h1>
        <form className={styles.form} onSubmit={handleRegister}>
          <p className={styles.p}>First Name</p>
          <input
            className={styles.input}
            type="text"
            placeholder="Enter first name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <p className={styles.p}>Last Name</p>
          <input
            className={styles.input}
            type="text"
            placeholder="Enter last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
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
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
