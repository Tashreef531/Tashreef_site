
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import reactLogo from  "./react-logo.png";
import App from "./App.jsx";
import "./index.css";
 
export default function MainContent() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  return (
    <main className="Mainer">
      <h1>React has Great Action!</h1>
      <img src={reactLogo} alt="React Logo" width="40px" />

      <button className="menu-toggle" onClick={toggleMenu}>
        {menuOpen ? "Close Menu" : "Open Menu"}
      </button>

      <ul className={`menu-list ${menuOpen ? "show" : "hide"}`}>
        <li>Home</li>
        <li>About Us</li>
        <li>Contact Details</li>
        <li>Location</li>
        <li>Downloads</li>
        <li>Categories</li>
        <li>Solutions</li>
      </ul>
    </main>
  );
}


const root = createRoot(document.getElementById("root"));
root.render(
  <div>
    <MainContent />
    <App />
    
  </div>
);
