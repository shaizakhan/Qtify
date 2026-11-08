import React from "react";
import Chip from "@mui/material/Chip";
import styles from "./Card.module.css";

function Card({ image, follows, likes, title }) {
  return (
    <div className={styles.cardWrapper}>
      <div className={styles.card}>
        <img
          src={image}
          alt={title}
          className={styles.image}
        />

        <div className={styles.followSection}>
          <Chip
            label={
              likes !== undefined
                ? `${likes} Likes`
                : `${follows} Follows`
            }
            size="small"
            className={styles.chip}
          />
        </div>
      </div>

      <p className={styles.title}>{title}</p>
    </div>
  );
}

export default Card;

