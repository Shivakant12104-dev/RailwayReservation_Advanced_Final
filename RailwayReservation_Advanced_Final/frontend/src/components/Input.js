import React from "react";

export const Input = ({ label, type = "text", placeholder, value, onChange, error }) => {
  const style = {
    width: "100%",
    padding: "12px 16px",
    border: "1px solid #ccd3df",
    borderRadius: "8px",
    fontSize: "1rem",
    marginBottom: "16px",
    ...(error && { borderColor: "#e94560" }),
  };

  return (
    <>
      <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", color: "#14213d" }}>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={style}
      />
      {error && (
        <p style={{ margin: "8px 0 0", fontSize: "0.875rem", color: "#e94560" }}>{error}</p>
      )}
    </>
  );
};