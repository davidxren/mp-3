import { useState } from "react";

export default function useCalculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");
  const [color, setColor] = useState("black");

  const calculate = (op) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult("Please enter both numbers.");
      setColor("black");
      return;
    }

    let res;
    switch (op) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "*":
        res = a * b;
        break;
      case "/":
        res = b !== 0 ? a / b : "Error: Divide by 0";
        break;
      case "^":
        // power implemented with a for() loop, per MP-1 rule
        res = 1;
        for (let i = 0; i < b; i++) res *= a;
        break;
      default:
        res = "";
    }

    // red text if result is negative
    if (typeof res === "number" && res < 0) {
      setColor("red");
    } else {
      setColor("black");
    }

    setResult(`Result: ${res}`);
  };

  const clearCalc = () => {
    setNum1("");
    setNum2("");
    setResult("");
    setColor("black");
  };

  return { num1, num2, result, color, setNum1, setNum2, calculate, clearCalc };
}
