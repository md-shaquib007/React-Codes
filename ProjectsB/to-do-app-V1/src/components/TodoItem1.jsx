function TodoItem1() {
  let todoitem = "Buy Milk";
  let tododate = "12/12/25";

  return (
    <div className="container-item1">
      <div class="container m-1">
        <div class="row kg-row">
          <div class="col-6">{todoitem}</div>
          <div class="col-4">{tododate}</div>
          <div class="col-2">
            <button type="button" class="btn btn-danger kg-button">
              remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoItem1;
