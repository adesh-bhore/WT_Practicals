import { useState } from "react";
import "./App.css";

function App() {
  const [dollars, setDollars] = useState("");
  const [rupees, setRupees] = useState("");

  const rate = 83; 

  const convert = () => {
    const result = dollars * rate;
    setRupees(result);
  };

  return (
    <div className="container">
      <h2>Currency Converter</h2>

      <input
        type="text"
        placeholder="Enter Dollars ($)"
        value={dollars}
        onChange={(e) => setDollars(e.target.value)}
      />

      <button onClick={convert}>Convert</button>

      <h3>Rupees:{rupees}</h3>
    </div>
  );
}

export default App;