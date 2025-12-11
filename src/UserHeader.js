import React from "react";
import { useNavigate } from "react-router-dom";

function UserHeader() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  if (!userName) return null;

  return (
    <div style={{
      display: "flex",
      justifyContent: "flex-end",
      padding: "15px",
      backgroundColor: "#111",
      color: "#fff"
    }}>
      <span style={{ marginRight: "15px", fontWeight: "bold" }}>
        Welcome, {userName}
      </span>
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "red",
          color: "#fff",
          border: "none",
          padding: "6px 14px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default UserHeader;
