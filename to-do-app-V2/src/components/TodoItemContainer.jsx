import TodoItem from "./TodoItem";

const TodoItemContainer = ({ data }) => {
  return (
    <div className="items-container">
      {data.map((item) => (
        <TodoItem tododate={item.duedate} todoitem={item.names} />
      ))}
    </div>
  );
};

export default TodoItemContainer;
