import { useState } from "react";
import styles from "./Item.module.css";

const Items = ({ listItems }) => {
  let [isBought, setIsBought] = useState(false);

  let handleBuyButton = () => {
    setIsBought(true);
  };

  return (
    <>
      <li className={`${styles["kg-item"]} list-group-item`}>
        <span className={styles["kg-span"]}>{listItems}</span>

        <button
          type="button"
          className={`btn ${isBought ? "btn-success" : "btn-info"} ${styles.button}`}
          onClick={handleBuyButton}>
          {isBought ? "Bought": "Buy"}
        </button>
      </li>
    </>
  );
};

export default Items;
