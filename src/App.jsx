import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("0");

  function calculator(operator) {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    let res;

    if (operator == "+") res = n1 + n2;
    else if (operator == "-") res = n1 - n2;
    else if (operator == "*") res = n1 * n2;
    else if (operator == "/") {
      if (n2 == 0) {
        setResult("Infinity!");
        return;
      }

      res = n1 / n2;
    }

    setResult(res);
  }

  return (
    <div>
    <h1>Calculator </h1>

    <input type = "number" placeholder = "Enter first number" value = {num1} onChange = {(e) => setNum1(e.target.value)} />
    <input type = "number" placeholder = "Enter second number" value = {num2} onChange = {(e) => setNum2(e.target.value)} />
    
    <br />
    <button onClick = {() => calculator("+")}>+</button>
    <button onClick = {() => calculator("-")}>-</button>
    <button onClick = {() => calculator("*")}>*</button>
    <button onClick = {() => calculator("/")}>/</button>
    
    <h2>Result: {result}</h2>

    </div>
  );
}

export default App
