import { useEffect } from "react";

function Skills() {
  useEffect(() => {
    document.title = "Skills | David Ren";
  }, []);

  return (
    <main>
      <h2>Skills</h2>
      <p>My technical expertise and competencies</p>

      <section className="skills-section">
        <h3>Skills Overview</h3>

        <p>
          <strong>Programming:</strong> Python, Java, C++, SQL, JavaScript, HTML, CSS
        </p>

        <p>
          <strong>Frameworks & Libraries:</strong> Pandas, NumPy, React, Node.js, NLTK, Bootstrap
        </p>

        <p>
          <strong>Tools & Platforms:</strong> Git, AWS, Tableau, MySQL, Linux
        </p>
      </section>
    </main>
  );
}

export default Skills;
