import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import React from "react";
import "./navbar.css";

export default function Navbar(){

  const { token, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">

      <h2>🧠 Brain Stroke AI</h2>

      <div className="nav-links">

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {/* AFTER LOGIN */}
        {token && (
          <>
            <Link to="/history">History</Link>
            <Link to="/dashboard">Dashboard</Link>

            <button
              onClick={logout}
              className="logout-btn"
            >
              Logout
            </button>
          </>
        )}

        {/* BEFORE LOGIN */}
        {!token && (
          <>
            <Link to="/login" className="signin-btn">Login</Link>
            <Link to="/signup" className="signup-btn">Signup</Link>
          </>
        )}

      </div>

    </nav>
  );
}