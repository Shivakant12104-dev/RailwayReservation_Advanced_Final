import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { API_BASE } from "../services/api";
import { Card, Input, Button } from "../components";
import { useNavigate } from "react-router-dom";

export const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    const result = await register({ name, email, password });
    if (!result.ok) {
      setError(result.error || "Registration failed");
      return;
    }
    navigate("/login");
  };

  return (
    <Card>
      <h2 style={{ textAlign: "center", margin: "-24px -24px 16px" }}>Register</h2>
      <form onSubmit={handleRegister} style={{ maxWidth: "400px", margin: "0 auto" }}>
        <Input label="Full Name" placeholder="enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Email" type="email" placeholder="enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" type="password" placeholder="enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" variant="primary" style={{ width: "100%" }}>
          Register
        </Button>
        {error && <p style={{ marginTop: "16px", textAlign: "center", color: "#e94560" }}>{error}</p>}
      </form>
    </Card>
  );
};