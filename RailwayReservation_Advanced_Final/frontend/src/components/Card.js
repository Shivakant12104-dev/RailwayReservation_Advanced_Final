import React from "react";

export const Card = ({ title, children, className }) => (
  <div
    style={{
      background: "white",
      borderRadius: "12px",
      padding: "24px",
      marginBottom: "20px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      ...className && { className },
    }}
  >
    {title && <h2 style={{ margin: "-24px -24px 16px", padding: "16px 0", background: "#f1f3f6", fontSize: "0.85rem", textTransform: "uppercase", color: "#7d8593" }}>{title}</h2>}
    <div>{children}</div>
  </div>
);