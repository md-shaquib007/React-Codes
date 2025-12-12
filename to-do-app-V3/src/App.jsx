import AppName from "./components/AppName";
import Addtodo from "./components/Addtodo";
import TodoItemContainer from "./components/TodoItemContainer";

import "./App.css";
import { useState } from "react";

function App() {
  const initialTodo = [
    {
      names: "buy-milk",
      duedate: "12/1/25",
    },

    {
      names: "Go to college",
      duedate: "3/10/12",
    },

    {
      names: "Enjoy the life",
      duedate: "15/12/25",
    },
  ];

  const [todo, setTodo] = useState(initialTodo);

  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New item added : ${itemName} , Date : ${itemDueDate}`);
  };

  return (
    <div className="todo-container">
      <AppName />

      <Addtodo onNewItem={handleNewItem} />

      <TodoItemContainer data={todo}></TodoItemContainer>
    </div>
  );
}

export default App;
