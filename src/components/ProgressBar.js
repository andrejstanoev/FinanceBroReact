import styles from "./ProgressBar.module.css";

function ProgressBar({ total, remaining, spent }) {
  const percentage = (remaining / total) * 100;

  let backgroundColor;
  if (percentage <= 25) {
    backgroundColor = "red";
  } else if (percentage <= 50) {
    backgroundColor = "rgb(223, 223, 0)";
  } else {
    backgroundColor = "rgb(72, 158, 245)";
  }

  return (
    <div className={styles.container}>
      <div className={styles.statscontainer}>
        <p className={styles.span}>${spent} Spent</p>
        <p className={styles.span}>${remaining} Remaining</p>
      </div>
      <div className={styles.progressContainer}>
        <div
          className={styles.progressBar}
          style={{
            width: `${percentage}%`,
            backgroundColor: `${backgroundColor}`,
          }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;
