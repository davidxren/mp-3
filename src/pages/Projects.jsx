import { useEffect } from "react";
import useCalculator from "../hooks/useCalculator";
import "../App.css";

function Projects() {
  useEffect(() => {
    document.title = "Projects | David Ren";
  }, []);

  const { num1, num2, result, color, setNum1, setNum2, calculate, clearCalc } =
    useCalculator();

  return (
    <main>
      <h2>Projects</h2>
      <p>Some of the work I’ve built</p>

      <section>
        <h3>Stakecess</h3>
        <ul>
          <li>
            Developed a decentralized staking platform on the TRON blockchain
            using Solidity smart contracts.
          </li>
          <li>
            Automated secure token staking and reward distribution with
            transparent governance features.
          </li>
          <li>
            Achieved <strong>1st Place</strong> at TRON DAO’s HackaTRON
            competition at Columbia University.
          </li>
        </ul>
      </section>

      <section>
        <h3>Sentiment Analysis Dashboard</h3>
        <ul>
          <li>
            Built a Python-based NLP model to classify financial news sentiment
            (positive, neutral, negative).
          </li>
          <li>
            Created interactive dashboards visualizing real-time sentiment
            trends impacting stock performance.
          </li>
          <li>
            Utilized libraries including Pandas, NLTK, and Matplotlib to process
            and display large datasets.
          </li>
        </ul>
      </section>

      <section>
        <h3>Stock Trading Simulator</h3>
        <ul>
          <li>
            Programmed a stock trading simulation system in C++ with portfolio
            tracking features.
          </li>
          <li>
            Integrated real-time market data for strategy testing and
            performance evaluation.
          </li>
          <li>
            Designed with object-oriented principles for extensibility and
            modularity.
          </li>
        </ul>
      </section>

      <section>
        <h2>Calculator Project</h2>
        <div className="calculator">
          <h3>David's Panda Themed Calculator</h3>

          <label htmlFor="num1">Enter first number</label>
          <input
            id="num1"
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />

          <label htmlFor="num2">Enter second number</label>
          <input
            id="num2"
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />

          <div>
            <button onClick={() => calculate("+")}>+</button>
            <button onClick={() => calculate("-")}>-</button>
            <button onClick={() => calculate("*")}>×</button>
            <button onClick={() => calculate("/")}>÷</button>
            <button onClick={() => calculate("^")}>^</button>
            <button className="clear-btn" onClick={clearCalc}>
              Clear
            </button>
          </div>

          <p id="result" style={{ color }}>{result}</p>
        </div>
      </section>
    </main>
  );
}

export default Projects;
