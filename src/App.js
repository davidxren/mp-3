import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

// pages
import Home from "./pages/Home";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Awards from "./pages/Awards";
import Skills from "./pages/Skills";
import References from "./pages/References";

function App() {
  return (
    <Router>
      {/* Global header (appears above all pages) */}
      <Header title="Home" subtitle="CS391 MP1" />

      {/* Container for nav + main content */}
      <div className="container">
        <Nav />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/references" element={<References />} />
        </Routes>
      </div>

      {/* Global footer (bottom of all pages) */}
      <Footer />
    </Router>
  );
}

export default App;
