import styles from "../components/Display.module.css";

const Display = ({ displayValue }) => {
  return (
    <input
      type="text"
      className={styles.display}
      name=""
      id=""
      value={displayValue}
      readOnly
    />
  );
};

export default Display;
