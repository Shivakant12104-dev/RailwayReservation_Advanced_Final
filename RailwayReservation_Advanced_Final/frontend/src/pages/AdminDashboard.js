import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { API_BASE } from "../services/api";
import { Card, Table, Loading, Button } from "../components";
import { useNavigate } from "react-router-dom";

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Check if user is admin
  useEffect(() => {
    if (user && user.role !== "ADMIN") {
      navigate("/trains");
    }
  }, [user?.role, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookRes, trainRes] = await Promise.all([
          fetch(`${API_BASE}/admin/analytics`, {
            headers: { Authorization: `Bearer ${user?.token}` },
          }),
          fetch(`${API_BASE}/trains`, {
            headers: { Authorization: `Bearer ${user?.token}` },
          }),
        ]);
        const bookData = await bookRes.json();
        const trainData = await trainRes.json();
        setBookings(bookData.booking_status || []);
        setTrains(trainData.trains || trainData);
      } catch (e) {
        setError(e.message);
      }
      setLoading(false);
    };
    fetchData();
  }, [user?.token]);

  if (loading) return <Loading />;

  return (
    <Card>
      <h2>Admin Dashboard</h2>
      {error && <p style={{ color: "#e94560" }}>{error}</p>}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {/* Booking Status Summary */}
        <Card>
          <h3>Booking Status Summary</h3>
          <Table data={bookings} columns={[
            { key: "status", label: "Status" },
            { key: "total", label: "Total" },
          ]} />
        </Card>

        {/* Trains Overview */}
        <Card>
          <h3>Trains Overview</h3>
          <Table data={trains} columns={[
            { key: "id", label: "ID" },
            { key: "train_number", label: "Train Number" },
            { key: "name", label: "Name" },
            { key: "source", label: "From" },
            { key: "destination", label: "To" },
            { key: "total_seats", label: "Total Seats" },
          ]} />
          <Button variant="secondary" onClick={() => navigate("/trains")} style={{ width: "100%", marginTop: "12px" }}>
            Refresh Trains
          </Button>
        </Card>
      </div>
    </Card>
  );
};