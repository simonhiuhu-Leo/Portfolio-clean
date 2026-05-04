import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>My Portfolio</h2>

      <Link to="/">Home</Link> |{" "}
      <Link to="/add">Add Project</Link>
    </nav>
  );
}

export default Navbar;