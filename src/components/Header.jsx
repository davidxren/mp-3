import { useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  // Determine which page we're on and return the proper title
  const getPageTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Home";
      case "/education":
        return "Education";
      case "/experience":
        return "Experience";
      case "/projects":
        return "Projects";
      case "/awards":
        return "Awards";
      case "/skills":
        return "Skills";
      case "/references":
        return "References";
      default:
        return "Home";
    }
  };

  return (
    <header>
      <h1>{getPageTitle()}</h1>
      <p>CS391 MP1</p>
    </header>
  );
}

export default Header;
