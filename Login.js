import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "./authService";
import Message from "./Message";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await loginUser(email, password);
      // loginUser returns object like { message, token } or message string
      if (res && res.token) {
        // save token
        localStorage.setItem("token", res.token);
        setMessageType("success");
        setMessage(res.message || "Login successful!");
        setTimeout(() => navigate("/"), 1200);
      } else {
        const text = (res && res.message) || res || "Login failed";
        setMessageType("error");
        setMessage(text);
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Sign In</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary">Login</button>
        <p style={{fontSize: "0.9rem", marginTop: "8px", color: "#666"}}>
          New here? <span style={{color:'#f39c12', cursor:'pointer'}} onClick={() => navigate("/signup")}>Create an account</span>
        </p>
      </form>

      <Message message={message} type={messageType} onClose={() => setMessage("")} />
    </div>
  );
}
