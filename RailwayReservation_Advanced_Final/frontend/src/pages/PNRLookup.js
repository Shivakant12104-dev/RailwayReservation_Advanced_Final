import React, { useState } from "react";
import { Card, Input, Button } from "../components";

export const PNRLookup = () => {
  const [pnr, setPNR] = useState("");
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState("");

  const lookup = async (e) => {
    e.preventDefault();
    setError("");
    setBooking(null);
    try {
      // This would connect to backend: fetch(`/bookings/pnr/${pnr}`)
      // For now, simulate API call
      if (!pnr) {
        setError("Please enter a PNR number");
        return;
      }
      // In real implementation: const res = await fetch(`/api/bookings/pnr/${pnr}`)
      // setBooking(res.data);
      setBooking({
        pnr,
        train_id: 101,
        journey_date: "2024-01-15",
        passengers: 2,
        status: "CONFIRMED",
      });
    } catch (e) {
      setError("PNR lookup failed");
    }
  };

  return (
    <Card>
      <h2>PNR Status</h2>
      <form onSubmit={lookup} style={{ maxWidth: "400px", margin: "0 auto" }}>
        <Input label="PNR Number" placeholder="enter PNR" value={pnr} onChange={(e) => setPNR(e.target.value)} />
        <Button type="submit" variant="primary" style={{ width: "100%" }}>
          Check Status
        </Button>
      </form>
      {error && <p style={{ marginTop: "16px", textAlign: "center", color: "#e94560" }}>{error}</p>}
      {booking && (
        <div style={{ marginTop: "20px" }}>
          <p><strong>PNR:</strong> {booking.pnr}</p>
          <p><strong>Train ID:</strong> {booking.train_id}</p>
          <p><strong>Journey Date:</strong> {booking.journey_date}</p>
          <p><strong>Passengers:</strong> {booking.passengers}</p>
          <p>
            <strong>Status:</strong> {booking.status}{" "}
            {booking.status === "CONFIRMED" && "✅"}
            {booking.status === "RAC" && "🎫"}
          </p>
        </div>
      )}
    </Card>
  );
};