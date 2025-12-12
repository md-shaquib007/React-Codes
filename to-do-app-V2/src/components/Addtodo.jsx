function Addtodo() {
  return (
    <div className="container-add text-center">
      <div className="container m-1">
        <div className="row">
          <div className="col-6">
            <input id=""
              type="text"
              className="form-control w-50"
              placeholder="Enter your task"
            />
          </div>
          <div className="col-4">
            <input id="" type="date" className="form-control w-50" />
          </div>
          <div className="col">
            <button type="button" className="btn btn-success kg-button">
              addTask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Addtodo;
