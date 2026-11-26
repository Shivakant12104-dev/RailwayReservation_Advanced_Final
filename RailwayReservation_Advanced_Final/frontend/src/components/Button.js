import React from "react";

export const Button = ({
  children,
  type = "button",
  variant = "primary",
  onClick,
  loading = false,
  disabled = false,
  className,
}) => {
  const variants = {
    primary: { background: "#14213d", color: "white" },
    success: { background: "#2a9d8f", color: "white" },
    danger: { background: "#e94560", color: "white" },
    secondary: { background: "transparent", color: "#14213d", border: "1px solid #14213d" },
  };

  const style = {
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    cursor: "pointer",
    ...(loading && { opacity: 0.7, pointerEvents: "none" }),
    ...(disabled && { opacity: 0.5, cursor: "not-allowed" }),
    ...variants[variant],
    ...className && { className },
  };

  return (
    <button type={type} style={style} onClick={onClick} disabled={loading || disabled}>
      {loading ? "Loading..." : children}
    </button>
  );
};