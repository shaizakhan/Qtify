// import React from "react";
// import LogoImage from "../../assets/logo.svg";

// export default function Logo() {
//   return <img src={LogoImage} alt="logo" width={67} />;
// }



import React from "react";
import logo from "../../assets/Qtify.png";
import styles from "./Logo.module.css";

function Logo() {
  return (
    <img
      src={logo}
      alt="QTify"
      className={styles.logo}
    />
  );
}

export default Logo;