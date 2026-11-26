import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { API_BASE } from "../services/api";
import { Card, Input, Button } from "../components";
import { useNavigate, useRouter } from "react-router-dom";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const result = await login({ email, password });
    if (!result.ok) {
      setError(result.error || "Login failed");
      return;
    }
    navigate("/trains");
  };

  return (
    <Card>
      <h2 style={{ textAlign: "center", margin: "-24px -24px 16px" }}>Login</h2>
      <form onSubmit={handleLogin} style={{ maxWidth: "400px", margin: "0 auto" }}>
        <Input label="Email" type="email" placeholder="enter your email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} />
        <Input label="Password" type="password" placeholder="enter your password" value={password} onChange={(e) => setPassword(e.target.value)} error={error} />
        <Button type="submit" variant="primary" style={{ width: "100%" }}>
          Login
        </Button>
        {error && <p style={{ marginTop: "16px", textAlign: "center", color: "#e94560" }}>{error}</p>}
      </form>
    </Card>
  );
};