import React, { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { API_BASE } from "../services/api";
import { Card, Button, Loading, Input } from "../components";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/trains");
    }
  }, [user]);

  return (
    <div style={{ textAlign: "center", padding: "80px 20px" }}>
      <h1 style={{ fontSize: "3rem", color: "#14213d", marginBottom: "20px" }}>
        Advanced Railway Reservation
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#5f6368", marginBottom: "40px" }}>
        Smart seat allocation • RAC/WL workflow • PNR generation • Admin analytics
      </p>
      {!user && (
        <>
          <Button variant="primary" onClick={() => navigate("/login")}>
            Login
          </Button>
          <Button variant="secondary" onClick={() => navigate("/register")}>
            Register
          </Button>
        />}
      </{!user ? "continue" : "signed in"}>
    </div>
  );
};