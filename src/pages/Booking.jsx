import { useState } from "react";
import { useLocation } from "react-router-dom";

function Booking({ appointments, setAppointments }) {
  const location = useLocation();
  const selectedDoctor = location.state?.doctor;

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [doctor, setDoctor] = useState(selectedDoctor?.name || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newAppointment = {
      name,
      date,
      doctor,
    };

    setAppointments([...appointments, newAppointment]);

    alert("Appointment Booked ✅");

    setName("");
    setDate("");
    setDoctor("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow w-80"
      >
        <h1 className="text-2xl text-center mb-4">
          Book Appointment
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="date"
          className="w-full border p-2 mb-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          className="w-full border p-2 mb-3"
          value={doctor}
          readOnly
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default Booking;