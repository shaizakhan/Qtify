
import React from "react";
import styles from "./Section.module.css";

function Section({ title, children, showAll = false, onShowAll }) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2>{title}</h2>

        {showAll && (
          <button onClick={onShowAll}>
            Show All
          </button>
        )}
      </div>

      {children}
    </section>
  );
}

export default Section;
