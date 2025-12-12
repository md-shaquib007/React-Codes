function TodoItem({ todoitem, tododate }) {
  return (
    <div className="container-item1">
      <div className="container m-1">
        <div className="row kg-row">
          <div className="col-6">{todoitem}</div>
          <div className="col-4">{tododate}</div>
          <div className="col-2">
            <button type="button" className="btn btn-danger kg-button">
              remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
