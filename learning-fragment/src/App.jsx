import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import ErrorMessages from "./components/ErrorMessages";
import FoodItems from "./components/FoodItems";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";
import { useState } from "react";

function App() {
  let [listItems, setFoodItems] = useState([]);

  /*
    passing of values in react is a concept called props.
  */

  const handleKeyDown = (event) => {
    if (event.key == "Enter") {
      let newFoodItem = event.target.value;
      let newItems = [...listItems, newFoodItem];
      setFoodItems(newItems);
    }
  };

  return (
    <>
      <Container>
        <div className="food-heading fw-bolder">Healthy Food</div>
        <FoodInput handleKeyDown={handleKeyDown}></FoodInput>
        <ErrorMessages items={listItems}></ErrorMessages>

        <FoodItems items={listItems}></FoodItems>
      </Container>

      <Container>
        <p>Above food are health food which will keep you fit and fine.</p>
      </Container>
    </>
  );
}

export default App;
