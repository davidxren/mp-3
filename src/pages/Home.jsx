function Home() {
  return (
    <>
      <main style={{ textAlign: "center" }}>
        <h2>Welcome</h2>
        <p>
          This website showcases my education, professional experience, projects,
          awards, skills, and references.
        </p>

        <img
          src="/me.jpeg"
          alt="Photo of David Ren"
          style={{
            maxWidth: "250px",
            height: "auto",
            marginTop: "1rem",
            borderRadius: "4px",
          }}
        />

        <div
          style={{
            marginTop: "1.5rem",
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto",
            textAlign: "left",
          }}
        >
          <p>
            Hi, my name is David Ren and I’m a Computer Science student at
            Boston University with a passion for innovation, technology, and
            entrepreneurship.
          </p>
          <p>
            My foundation in programming, data analytics, and financial markets
            fuels my enthusiasm to develop practical solutions and explore
            creative opportunities at the intersection of tech and finance.
          </p>
          <p>
            I thrive on tackling challenging problems, continuously learning,
            and applying my entrepreneurial mindset to create meaningful impact.
          </p>
        </div>
      </main>
    </>
  );
}

export default Home;
