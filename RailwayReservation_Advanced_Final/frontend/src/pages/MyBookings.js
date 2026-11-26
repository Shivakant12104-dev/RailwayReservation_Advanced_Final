import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { API_BASE, endpoints } from "../services/api";
import { Card, Table, Loading } from "../components";
import { useNavigate } from "react-router-dom";

export const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const res = await fetch(endpoints.bookings.myBookings(), {
          headers: { Authorization: `Bearer ${user?.token}` },
        });
        const data = await res.json();
        setBookings(data.bookings || data);
      } catch (e) {
        setError(e.message);
      }
      setLoading(false);
    };
    fetchMyBookings();
  }, [user?.token]);

  if (loading) return <Loading />;

  return (
    <Card>
      <h2>My Bookings</h2>
      {error && <p style={{ color: "#e94560" }}>{error}</p>}
      {bookings.length === 0 && <p>No bookings found.</p>}
      <Table data={bookings} columns={[
        { key: "pnr", label: "PNR" },
        { key: "train_id", label: "Train ID" },
        { key: "journey_date", label: "Journey Date" },
        { key: "passengers", label: "Passengers" },
        { key: "status", label: "Status" },
        { key: "created_at", label: "Booked At" },
      ]} />
    </Card>
  );
};