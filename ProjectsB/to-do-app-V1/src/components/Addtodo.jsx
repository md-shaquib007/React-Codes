function Addtodo() {
  return (
    <div class="container-add text-center">
      <div class="container m-1">
        <div class="row">
          <div class="col-6">
            <input
              type="text"
              class="form-control w-50"
              placeholder="Enter your task"
            />
          </div>
          <div class="col-4">
            <input type="date" class="form-control w-50" />
          </div>
          <div class="col">
            <button type="button" class="btn btn-success kg-button">
              addTask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Addtodo;
