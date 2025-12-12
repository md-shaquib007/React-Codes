import AppName from "./components/AppName";
import Addtodo from "./components/Addtodo";
import TodoItemContainer from "./components/TodoItemContainer";

import "./App.css";

function App() {
  const todo = [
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

  return (
    <div className="todo-container">
      <AppName></AppName>

      <Addtodo></Addtodo>

      <TodoItemContainer data={todo}></TodoItemContainer>
    </div>
  );
}

export default App;
