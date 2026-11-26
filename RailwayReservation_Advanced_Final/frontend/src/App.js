import React from "react";
 {import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { TrainSearch } from "./pages/TrainSearch";
import { SeatAvailability } from "./pages/SeatAvailability";
import { MyBookings } from "./pages/MyBookings";
import { PNRLookup } from "./pages/PNRLookup";
import { AdminDashboard } from "./pages/AdminDashboard";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/trains" element={<TrainSearch />} />
          <Route path="/bookings/:train_id?" element={<SeatAvailability />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/pnr/:pnr" element={<PNRLookup />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;