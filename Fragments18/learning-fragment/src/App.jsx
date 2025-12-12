import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import ErrorMessages from "./components/ErrorMessages";
import FoodItems from "./components/FoodItems";

function App() {
  let listItems = ["Dal", "Chawal", "Aloo", "Baigan", "Ataa"];

  /*
    passing of values in react is a concept called props.
  */

  return (
    <>
      <div className="h1 fw-bolder text-primary">Healthy Food</div>
      <ErrorMessages items={listItems}></ErrorMessages>
      <FoodItems items={listItems}></FoodItems>
    </>
  );
}

export default App;
