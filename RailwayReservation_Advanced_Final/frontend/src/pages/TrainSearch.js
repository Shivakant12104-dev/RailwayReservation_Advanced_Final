import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { API_BASE, endpoints } from "../services/api";
import { Card, Button, Loading, Table } from "../components";
import { useNavigate, useParams } from "react-router-dom";

export const TrainSearch = () => {
  const { user } = useAuth();
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrains = async () => {
      try {
        const res = await fetch(endpoints.trains.list(), {
          headers: { Authorization: `Bearer ${user?.token || ""}` },
        });
        const data = await res.json();
        setTrains(data.trains || data);
      } catch (e) {
        setError(e.message);
      }
      setLoading(false);
    };
    fetchTrains();
  }, [user?.token]);

  if (loading) return <Loading />;

  return (
    <Card>
      <h2>Train Search</h2>
      {error && <p style={{ color: "#e94560" }}>{error}</p>}
      {trains.length === 0 && <p>No trains found. Please check with admin.</p>}
      <Table data={trains} columns={[
        { key: "id", label: "ID" },
        { key: "train_number", label: "Train Number" },
        { key: "name", label: "Train Name" },
        { key: "source", label: "From" },
        { key: "destination", label: "To" },
        { key: "total_seats", label: "Total Seats" },
      ]} />
    </Card>
  );
};