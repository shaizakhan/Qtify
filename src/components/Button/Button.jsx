import React from "react";
import styles from "./Button.module.css";

const Button = ({ text = "Give Feedback" }) => {
  return (
    <button className={styles.button}>
      {text}
    </button>
  );
};

export default Button;