import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#f8f8f8" }}>
      <Link to="/" style={{ marginRight: "15px" }}>
        Home
      </Link>
      <Link to="/apply" style={{ marginRight: "15px" }}>
        Application
      </Link>
      <Link to="/status" style={{ marginRight: "15px" }}>
        Check Status
      </Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Navbar;
