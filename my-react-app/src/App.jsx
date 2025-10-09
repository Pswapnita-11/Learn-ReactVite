import { useState } from "react";

function App() {
  // Step 1: create state variable "count" starting from 0
  const [count, setCount] = useState(0);

  // Step 2: show it and update it using buttons
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App 🧮</h1>
      <p>Current count: {count}</p>

      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        Decrease
      </button>
      <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
}

export default App;
