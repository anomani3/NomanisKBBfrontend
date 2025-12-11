import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Nomanis Kabab</h2>

      <div style={styles.menu}>
        {!userName ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/signup" style={styles.link}>Signup</Link>
          </>
        ) : (
          <>
            <span style={styles.user}>👤 {userName}</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "#222",
    color: "white",
    padding: "12px 20px",
    display: "flex",
    justifyContent: "space-between"
  },
  menu: { display: "flex", gap: "20px", alignItems: "center" },
  link: { color: "white", textDecoration: "none" },
  user: { fontWeight: "bold" },
  logoutBtn: {
    background: "red",
    color: "white",
    padding: "6px 10px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px"
  }
};

export default Navbar;
