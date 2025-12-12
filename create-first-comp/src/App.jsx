import Kgbutton from "./kgbutton";
import Hello from "./Hello";
import Random from "./Random";

function App() {
  return (
    <div>
      <h1>
        hello world,
        <br />
        learning React
      </h1>

      <div>
        <Hello></Hello>
      </div>

      <div>
        <Kgbutton></Kgbutton>
      </div>

      <div>
        <Random></Random>
      </div>

      <div>
        <Random></Random>
      </div>
    </div>
  );
}

export default App;
