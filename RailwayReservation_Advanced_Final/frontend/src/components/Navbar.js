import React from "react";
import { useAuth } from "../contexts/AuthContext";

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header style={{ padding: "20px 5%", background: "#14213d", color: "white" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <small style={{ fontSize: "1rem", opacity: 0.8 }}>SMART RAIL</small>
        <h1 style={{ fontSize: "2rem", margin: 0 }}>Advanced Railway Reservation</h1>
      </div>
      <nav style={{ marginLeft: "auto", display: "flex", gap: "15px" }}>
        {user ? (
          <>
            <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>Welcome, {user.email}</span>
            <button onClick={logout} style={{ padding: "8px 16px", border: "none", borderRadius: "6px", background: "#e94560", color: "white", cursor: "pointer" }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "6px",
                background: "#e94560",
                color: "white",
                cursor: "pointer",
              }}
              onClick={() => window.location.href = "/login"}
            >
              Login
            </button>
            <button
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "6px",
                background: "#006d77",
                color: "white",
                cursor: "pointer",
              }}
              onClick={() => window.location.href = "/register"}
            >
              Register
            </button>
          </>
        )}
      </nav>
    </header>
  );
};