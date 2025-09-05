import React, { useState } from "react";
import "./App.css";

export default function GreatestOfThree() {
  const [numbers, setNumbers] = useState({ num1: "", num2: "", num3: "" });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setNumbers({
      ...numbers,
      [e.target.name]: e.target.value,
    });
  };

  const findGreatest = () => {
    const n1 = parseFloat(numbers.num1);
    const n2 = parseFloat(numbers.num2);
    const n3 = parseFloat(numbers.num3);

    if ([n1, n2, n3].some((n) => isNaN(n))) {
      setResult("Please enter valid numbers!");
      return;
    }

    const greatest = Math.max(n1, n2, n3);
    setResult(`The greatest number is ${greatest}`);
  };

  return (
    <div className="container">
      <h2>Greatest of Three Numbers</h2>

      <label>Enter First Number:</label>
      <input
        type="number"
        name="num1"
        value={numbers.num1}
        onChange={handleChange}
        placeholder="Number 1"
      />

      <label>Enter Second Number:</label>
      <input
        type="number"
        name="num2"
        value={numbers.num2}
        onChange={handleChange}
        placeholder="Number 2"
      />

      <label>Enter Third Number:</label>
      <input
        type="number"
        name="num3"
        value={numbers.num3}
        onChange={handleChange}
        placeholder="Number 3"
      />

      <button onClick={findGreatest}>Find Greatest</button>

      {result && <p className="result">{result}</p>}
    </div>
  );
}
