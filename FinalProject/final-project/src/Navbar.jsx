import React from "react";
import "./App.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">The Dojo Blog</h1>

      <div className="links">
        <a href="/" className="nav-link active">
          Home
        </a>

        <a href="/create" className="nav-link">
          New Blog
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
