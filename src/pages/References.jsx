import { useEffect } from "react";
import "../App.css";

function References() {
  useEffect(() => {
    document.title = "References | David Ren";
  }, []);

  return (
    <main>
      <h2>References</h2>
      <p>Professional recommendations</p>

      <div className="references-wrapper">
        <div className="references-card">
          <h3>Recommendation Letter</h3>

          <p>
            I was fortunate enough to work alongside David during his time as
            the UI/UX Team Lead at Hawl Technologies. I can confidently say he
            is one of the most versatile and well-rounded professionals I’ve
            encountered.
          </p>

          <p>
            David’s expertise spans far beyond the UI/UX domain. When he led our
            design team, he demonstrated a keen eye for detail and a deep
            understanding of user behavior. He also exhibited strong software
            engineering skills, a solid grasp of blockchain technologies, and an
            impressive marketing mindset. This unique blend of capabilities
            allowed him to design solutions that were not only visually stunning
            and user-friendly but also strategically aligned with our business
            and technical objectives.
          </p>

          <p>
            Whether it was creating intuitive user flows, constructing
            technically sound designs, or exploring blockchain-based features
            for future product expansion, David demonstrated vision,
            adaptability, and precision in every project he worked on. His
            ability to connect the dots between technology, design, and
            marketing is invaluable.
          </p>

          <p>
            David is a creative leader, problem solver, and strategic thinker
            who consistently pushes his teammates to exceed expectations. I have
            no doubt that he will bring value to any team fortunate enough to
            have him in the future.
          </p>

          <p className="reference-author">
            — Chonghao Su, Hawl Technologies
          </p>
        </div>
      </div>
    </main>
  );
}

export default References;
