import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
  const response = await axios.post("http://localhost:5000/api/auth/login", {
    username, password
  });
  setLoading(false);
  const userFromBackend = response.data.user;

if (!userFromBackend._id && userFromBackend.id) {
  userFromBackend._id = userFromBackend.id;
}

onLogin(userFromBackend);
localStorage.setItem("currentUser", JSON.stringify(userFromBackend));

  if (userFromBackend.role === "Admin") navigate("/dashboard/admin");
  else if (userFromBackend.role === "Base Commander") navigate("/dashboard/base-commander");
  else if (userFromBackend.role === "Logistics Officer") navigate("/dashboard/logistics-officer");
} catch (err) {
  setLoading(false);
  alert(err.response?.data?.msg || "Login failed.");
}

  };

  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #1e2125, #31343a 65%, #484c54)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const cardStyle = {
    width: 420,
    padding: "2.5rem 2rem",
    borderRadius: "1.3rem",
    background: "#23272c",
    boxShadow: "0 6px 32px rgba(0,0,0,0.15)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const labelStyle = { marginBottom: 6, fontWeight: "bold", letterSpacing: "0.8px" };
  const inputStyle = {
    width: "100%",
    padding: "0.6rem",
    marginBottom: "1.1rem",
    fontSize: "1rem",
    borderRadius: "0.5rem",
    border: "1px solid #555",
    background: "#181a1b",
    color: "#e6e8eb"
  };

  const buttonStyle = {
    width: "100%",
    padding: "0.8rem",
    background: "linear-gradient(90deg, #4f8cff 70%, #009df7)",
    color: "#fff",
    border: "none",
    borderRadius: "0.7rem",
    fontWeight: "bold",
    fontSize: "1.15rem",
    cursor: "pointer",
    marginTop: "0.5rem",
    boxShadow: "0 2px 10px rgba(0,0,0,0.13)",
    transition: "background 0.18s"
  };

  return (
    <div style={pageStyle}>
      <form style={cardStyle} onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: "2rem", letterSpacing: "1.2px" }}>Sign In</h2>
        <label style={labelStyle}>Username</label>
        <input
          style={inputStyle}
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Enter your username"
          autoFocus
        />
        <label style={labelStyle}>Password</label>
        <input
          type="password"
          style={inputStyle}
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter your password"
        />
        
        <button style={buttonStyle} type="submit">
          Login
        </button>
        <div style={{ marginTop: 20, textAlign: "center", width: "100%" }}>
          <span style={{ color: "#ccc" }}>Don't have an account? </span>
          <Link to="/register" style={{ color: "#4f8cff", textDecoration: "underline" }}>Register here</Link>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
