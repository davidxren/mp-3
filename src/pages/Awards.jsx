import { useEffect } from "react";

function Awards() {
  useEffect(() => {
    document.title = "Awards | David Ren";
  }, []);

  return (
    <main>
      <h2>Awards</h2>
      <p>Competitions and recognitions</p>

      <section>
        <h3>HackaTRON, Columbia University</h3>
        <ul>
          <li>
            <strong>1st Place</strong> – TRON DAO’s HackaTRON competition
          </li>
          <li>
            Built <em>Stakecess</em>, a smart contract platform for reward
            distribution.
          </li>
          <li>Implemented in Solidity with blockchain-based validation.</li>
          <li>
            Stakecess empowers students by combining academic achievement with
            reward opportunities. Our platform motivates students to "stake"
            their success, bridging the gap between education and real-world
            opportunities. Through innovative incentives, we help students
            achieve both academic and life goals, driving them toward future
            success.
          </li>
          <li>Fall 2024</li>
        </ul>
      </section>
    </main>
  );
}

export default Awards;
