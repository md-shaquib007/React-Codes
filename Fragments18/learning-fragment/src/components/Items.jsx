import styles from "./Item.module.css";

const Items = ({ listItems }) => {
  return (
    <>
      <li className={`${styles["kg-item"]} list-group-item`}>
        <span className={styles["kg-span"]}>{listItems}</span>
      </li>
    </>
  );
};

export default Items;
