import AppName from "./components/AppName";
import Addtodo from "./components/Addtodo";
import TodoItem1 from "./components/TodoItem1";
import TodoItem2 from "./components/TodoItem2";

import "./App.css";

function App() {
  return (
    <div class="todo-container w-75">
      <AppName></AppName>

      <Addtodo></Addtodo>

      <div className="items-container">
        <TodoItem1 />
        <TodoItem2 />
      </div>
    </div>
  );
}

export default App;
