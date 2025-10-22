import { useEffect } from "react";

function Experience() {
  useEffect(() => {
    document.title = "Experience | David Ren";
  }, []);

  return (
    <main>
      <h2>Experience</h2>
      <p>My professional background</p>

      <section>
        <h3>Technical Brand Analyst – RLC</h3>
        <p>
          <em>Sep 2023 – Jan 2025 | Remote</em>
        </p>
        <ul>
          <li>
            Conducted competitor and market analysis to support product
            development.
          </li>
          <li>
            Used Python and data analytics to gather insights from large
            datasets.
          </li>
          <li>
            Collaborated with cross-functional teams on technical strategy and
            branding initiatives.
          </li>
          <li>
            Produced reports that guided marketing and product decisions.
          </li>
        </ul>
      </section>
    </main>
  );
}

export default Experience;
