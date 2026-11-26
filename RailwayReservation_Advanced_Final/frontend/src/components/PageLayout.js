import React from "react";
import { Navbar } from "./Navbar";
import { Card } from "./Card";

export const PageLayout = ({ title, children }) => (
  <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
    <Navbar />
    <h2 style={{ margin: "40px 0 20px", color: "#14213d" }}>{title}</h2>
    <Card>{children}</Card>
  </div>
);