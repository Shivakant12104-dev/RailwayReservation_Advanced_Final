import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { API_BASE, endpoints } from "../services/api";
import { Card, Input, Button, Loading } from "../components";
import { useNavigate, useParams } from "react-router-dom";

export const SeatAvailability = () => {
  const { user } = useAuth();
  const [trainId, setTrainId] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const [seats, setSeats] = useState({ total: 0, occupied: 0, available: 0 });
  const [status, setStatus] = useState("");
  const [pnr, setPNR] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { train_id } = useParams();

  // If train ID is passed in params (from MyBookings or PNR status)
  if (train_id) {
    setTrainId(train_id);
  }

  const loadTrainDetails = async () => {
    try {
      const res = await fetch(`${API_BASE}/trains?train_id=${trainId}`, {
        headers: { Authorization: `Bearer ${user?.token || ""}` },
      });
      const data = await res.json();
      if (data.train) {
        setSeats({
          total: data.train.total_seats || 0,
          occupied: 0,
          available: data.train.total_seats || 0,
        });
      }
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    if (trainId) loadTrainDetails();
  }, [trainId, user?.token]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!trainId || !journeyDate) {
      setError("Please select a train and date");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await fetch(`${API_BASE}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.token}`,
        },
        body: JSON.stringify({
          train_id: parseInt(trainId),
          journey_date: journeyDate,
          passengers: 1,
        }),
      });
      const data = await result.json();
      if (result.ok) {
        setPNR(data.pnr);
        setStatus(data.status);
        // Small delay then navigate to PNR status
        setTimeout(() => navigate(`/pnr/${data.pnr}`), 1500);
      } else {
        setError(data.detail || "Booking failed");
      }
    } catch (e) {
      setError("Booking request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2>Seat Availability & Booking</h2>
      {error && <p style={{ color: "#e94560" }}>{error}</p>}

      {!trainId && (
        <>
          <Input label="Train ID" placeholder="e.g., 101" value={trainId} onChange={(e) => setTrainId(e.target.value)} />
          <Input label="Journey Date" type="date" value={journeyDate} onChange={(e) => setJourneyDate(e.target.value)} />
          <Button variant="primary" onClick={loadTrainDetails} style={{ width: "100%" }}>
            Check Availability
          </Button>
        </>
      )}

      {trainId && (
        <>
          <p>
            <strong>Total Seats:</strong> {seats.total} &nbsp;|&nbsp;
            <strong>Available:</strong> {seats.available} &nbsp;|&nbsp;
            <strong>Occupied:</strong> {seats.occupied}
          </p>
          {status && (
            <p style={{ marginTop: "12px" }}>
              <strong>PNR:</strong> {pnr} &nbsp;|&nbsp; <strong>Status:</strong> {status}
            </p>
          )}
          {status === "CONFIRMED" && (
            <p style={{ marginTop: "8px", color: "#2a9d8f" }}>
              ✅ Your booking is CONFIRMED
            </p>
          )}
          {status === "RAC" && (
            <p style={{ marginTop: "8px", color: "#e94560" }}>
              🎫 Your booking is RAC (Reservation Against Cancellation)
            </p>
          )}
          {(!status || status === "CONFIRMED") && (
            <form onSubmit={handleBook} style={{ marginTop: "20px" }}>
              <Button type="submit" variant="primary" style={{ width: "100%" }}>
                Book Seat
              </Button>
            </form>
          )}
        </>
      )}
    </Card>
  );
};