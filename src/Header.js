// src/Header.js
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const name = localStorage.getItem("userName");

  const logout = () => {
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 25px",
      background: "#222",
      color: "white",
      fontSize: "18px",
      alignItems: "center"
    }}>
      
      <div style={{ fontWeight: "bold", fontSize: "22px" }}>
        🍽️ NomanisKabab
      </div>

      {name ? (
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <span>Hello, <b>{name}</b></span>
          <button
            onClick={logout}
            style={{
              padding: "8px 16px",
              background: "crimson",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Logout
          </button>
        </div>
      ) : null}
    </div>
  );
}
