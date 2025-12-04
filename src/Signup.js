import React, { useState } from "react";
import { registerUser } from "./authService";
import Message from "./Message";
import "./Auth.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [type, setType] = useState("success");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const res = await registerUser(name, email, password); // expects string or { message }
      const message = res?.message || res || "Something went wrong";
      setType(message === "User registered successfully!" ? "success" : "error");
      setMsg(message);
      if (message === "User registered successfully!") {
        // clear fields & optionally redirect
        setName(""); setEmail(""); setPassword("");
      }
    } catch (err) {
      setType("error");
      setMsg("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-title">
          <div className="brand-dot" />
          <h2>Create your account</h2>
        </div>
        <div className="auth-sub">Join NOMANI's KABAB — taste the tradition.</div>

        <form className="auth-form" onSubmit={handleSignup}>
          <div className="input">
            <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required />
          </div>

          <div className="input">
            <input type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>

          <div className="input">
            <input type="password" placeholder="Password (min 6 chars)" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6} />
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create account"}
          </button>

          <div className="secondary-line">
            By creating you agree to our <span className="helper" style={{color:'rgba(255,255,255,0.7)'}}>Terms</span>
          </div>
        </form>
      </div>

      <Message message={msg} type={type} onClose={() => setMsg("")} />
    </div>
  );
}
