import styles from "../components/FoodInput.module.css";

const FoodInput = ({handleKeyDown}) => {
  

  return (
    <>
      <input
        type="text"
        placeholder="Enter food item here"
        className={`${styles.foodInput} form-control mb-3`}
        onKeyDown={handleKeyDown}
      />
    </>
  );
};

export default FoodInput;
