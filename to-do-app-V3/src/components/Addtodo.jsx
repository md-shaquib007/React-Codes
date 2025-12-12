import { useState } from "react";

function Addtodo({ onNewItem }) {
  const [todoName, setTodoName] = useState();

  const [duedate, setDueDate] = useState();

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };

  const handleDateChange = (event) => {
    setDueDate(event.target.value);
  };

  const handleAddButtonClick = () => {
    onNewItem(todoName, duedate);
  };

  return (
    <div className="container-add text-center">
      <div className="container m-1">
        <div className="row">
          <div className="col-6">
            <input
              id=""
              type="text"
              className="form-control"
              placeholder="Enter your task"
              onChange={handleNameChange}
            />
          </div>

          <div className="col-4">
            <input
              id=""
              type="date"
              className="form-control"
              onChange={handleDateChange}
            />
          </div>

          <div className="col">
            <button
              type="button"
              className="btn btn-success kg-button"
              onClick={handleAddButtonClick}
            >
              addTask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Addtodo;
