import React, { useState } from "react";
import { loginUser } from "./authService";
import Message from "./Message";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [type, setType] = useState("success");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const res = await loginUser(email, password); // response may be object or string
      const message = res?.message || res || "Login failed";
      setType(message === "Login Successful!" ? "success" : "error");
      setMsg(message);

      if (message === "Login Successful!") {
        if (res.token) localStorage.setItem("token", res.token);
        // redirect after short delay
        setTimeout(()=> window.location.href = "/", 1000);
      }
    } catch (err) {
      setType("error"); setMsg("Network error. Try again.");
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-title">
          <div className="brand-dot" />
          <h2>Welcome back</h2>
        </div>

        <div className="auth-sub">Sign in to continue to your account.</div>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="input">
            <input type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>

          <div className="input">
            <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <div className="secondary-line">
            <span className="helper">Don't have an account?</span>
            <a href="/signup">Create account</a>
          </div>
        </form>
      </div>

      <Message message={msg} type={type} onClose={() => setMsg("")} />
    </div>
  );
}
