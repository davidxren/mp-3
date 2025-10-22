import { useEffect } from "react";

function Education() {
  useEffect(() => {
    document.title = "Education | David Ren";
  }, []);

  return (
    <main>
      <h2>Education</h2>
      <p>My academic background</p>

      <section>
        <h3>Boston University</h3>
        <ul>
          <li>Bachelor of Arts in Computer Science</li>
          <li>Sep. 2023 – May 2026</li>
          <li>Boston, MA</li>
        </ul>
      </section>

      <section>
        <h3>Lafayette College</h3>
        <ul>
          <li>Bachelor of Arts in Computer Science</li>
          <li>Sep. 2022 – May 2023</li>
          <li>Easton, PA</li>
        </ul>
      </section>
    </main>
  );
}

export default Education;
