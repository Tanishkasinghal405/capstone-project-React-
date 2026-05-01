import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home.jsx";
import Doctors from "./pages/Doctors.jsx";
import Booking from "./pages/Booking.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  const navigate = useNavigate();

  // ✅ global state (appointments)
  const [appointments, setAppointments] = useState([]);

  return (
    <div className="flex min-h-screen">

      {/* 🔵 Sidebar */}
      <div className="w-60 bg-blue-600 text-white p-5">
        <h2 className="text-2xl font-bold mb-6">HealthCare</h2>

        <ul className="space-y-4">
          <li onClick={() => navigate("/")} className="cursor-pointer hover:underline">
            Home
          </li>
          <li onClick={() => navigate("/doctors")} className="cursor-pointer hover:underline">
            Doctors
          </li>
          <li onClick={() => navigate("/booking")} className="cursor-pointer hover:underline">
            Booking
          </li>
          <li onClick={() => navigate("/dashboard")} className="cursor-pointer hover:underline">
            Dashboard
          </li>
        </ul>
      </div>

      {/* ⚪ Main Content */}
      <div className="flex-1 bg-gray-100 p-6">
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/doctors" element={<Doctors />} />

          {/* ✅ Booking with state */}
          <Route
            path="/booking"
            element={
              <Booking
                appointments={appointments}
                setAppointments={setAppointments}
              />
            }
          />

          {/* ✅ Dashboard with data */}
          <Route
            path="/dashboard"
            element={<Dashboard appointments={appointments} />}
          />

        </Routes>
      </div>

    </div>
  );
}

export default App;