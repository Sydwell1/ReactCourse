import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>The Dojo Blog</h1>
      <div className="links">
        <Link style={{ width: "60px" }} to="/">
          Home
        </Link>
        <Link
          to="/create"
          style={{
            color: "white",
            backgroundColor: "#393738",
            borderRadius: "8px",
            width: "60px",
          }}
        >
          New Blog
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
