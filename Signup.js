import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "./authService";
import Message from "./Message";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage(""); // clear old
    try {
      const resMessage = await registerUser(name, email, password);
      if (resMessage === "User registered successfully!") {
        setMessageType("success");
        setMessage(resMessage);
        setTimeout(() => navigate("/login"), 1600);
      } else {
        setMessageType("error");
        setMessage(resMessage);
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSignup}>
        <h2>Create Account</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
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
        <button type="submit" className="btn-primary">Sign Up</button>
        <p style={{fontSize: "0.9rem", marginTop: "8px", color: "#666"}}>
          Already have an account? <span style={{color:'#f39c12', cursor:'pointer'}} onClick={() => navigate("/login")}>Sign in</span>
        </p>
      </form>

      <Message message={message} type={messageType} onClose={() => setMessage("")} />
    </div>
  );
}
