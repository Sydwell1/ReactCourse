import React from "react";
import "./App.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>The Dojo Blog</h1>
      <div className="links">
        <a style={{ width: "60px" }} href="/">
          Home
        </a>
        <a href="/create" className="other-links">
          New Blog
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
