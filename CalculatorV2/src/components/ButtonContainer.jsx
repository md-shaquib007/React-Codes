import styles from "../components/ButtonContainer.module.css";

function ButtonContainer({ onButtonClick }) {
  const buttonNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  return (
    <div className={styles.buttonContainer}>
      {buttonNames.map((bt) => (
        <button
          type="button"
          className={styles.btun}
          onClick={() => onButtonClick(bt)}
        >
          {bt}
        </button>
      ))}
    </div>
  );
}

export default ButtonContainer;
