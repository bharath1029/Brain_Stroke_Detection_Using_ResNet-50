import { useState, useContext, useEffect } from "react";
import axios from "axios";
import React from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./Login.css";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setToken } = useContext(AuthContext);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      window.location.href = "/dashboard";
    }
  }, []);

  const login = async () => {
    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/api/token/",
        {
          username: username.trim(),
          password: password.trim()
        }
      );

      const accessToken = res.data.access;

      localStorage.setItem("token", accessToken);
      setToken(accessToken);

      toast.success("Login successful 🎉");

      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1200);

    } catch (err) {

      console.error(err.response?.data);

      toast.error(
        err.response?.data?.detail || "Invalid credentials ❌"
      );
    }
  };

  return (
    <div className="login-page">
      <div className="auth-card">

        <h2>Login</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>Login</button>

        <p>
          New user? <Link to="/signup">Create account</Link>
        </p>

      </div>
    </div>
  );
}