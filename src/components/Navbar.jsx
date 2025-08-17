import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="brand">SIMPLER TECHNOLOGIES</div>

      <button className="hamburger" onClick={() => setOpen(!open)}>
        <span></span><span></span><span></span>
      </button>

      <ul className={`links ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
        <li><a href="#">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
