import React from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const [result, setResult] = React.useState(0);
  const [error, setError] = React.useState("");

  /* You will need some function to handle the key pressed and button events */
  function onA(event) {
    setA(event.target.value);
  }

  function onB(event) {
    setB(event.target.value);
  }

  function compute() {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    
    if (isNaN(numA) || isNaN(numB)) {
      setError("Please enter valid numbers");
      setResult(0);
    } else {
      setError("");
      setResult(numA + numB);
    }
  }

  return (
      <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input value={a} onChange={onA} />

      <label>B =</label>
      <input value={b} onChange={onB} />

      <label>A + B =</label>
      <input value={error || result} disabled style={{ color: error ? "red" : "black" }} />

      <button onClick={compute}>Compute</button>
    </main>
  );
}

export default App;
