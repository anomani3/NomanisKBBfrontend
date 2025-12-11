import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "./authService";
import Message from "./Message";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("error");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const result = await loginUser(email, password);
    console.log("Login Response:", result);

    if (result.message === "Login Successful!") {
      localStorage.setItem("userName", result.name); // store name
      setMessage("Login Successful!");
      setType("success");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } else {
      setMessage(result.message || "Login Failed");
      setType("error");
    }
  };

  return (
    <div className="login-box">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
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

        <button type="submit">Login</button>
      </form>

      {message && <Message message={message} type={type} />}
    </div>
  );
}

export default Login;
