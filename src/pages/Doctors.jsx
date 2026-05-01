import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import doc1 from "../assets/doctor1.jpg";
import doc2 from "../assets/doctor2.jpg";
import doc3 from "../assets/doctor3.jpg";
import doc4 from "../assets/doctor4.jpg";
import doc5 from "../assets/doctor5.jpg";
import doc6 from "../assets/doctor6.jpg";



function Doctors() {
  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=6")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((item, index) => ({
          id: index,

          // ✅ fixed names
          name: [
            "Dr. Sharma",
            "Dr. Mehta",
            "Dr. Gupta",
            "Dr. Verma",
            "Dr. Khan",
          ][index % 5],

          // ✅ random specialization
          spec: [
            "Cardiologist",
            "Dermatologist",
            "Neurologist",
            "Pediatrician",
          ][Math.floor(Math.random() * 4)],

          // ✅ local images (safe)
          img: [doc1, doc2, doc3, doc4, doc5, doc6]
          [index],

          status: Math.random() > 0.5 ? "Online" : "Offline",
          experience: Math.floor(Math.random() * 10) + " years",
          rating: (Math.random() * 1 + 4).toFixed(1),
          fees: "₹" + (Math.floor(Math.random() * 500) + 300),
        }));

        setDoctors(formatted);
        setLoading(false); // 🔥 important fix
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // ✅ loading screen
  if (loading) {
    return (
      <h1 className="text-white text-center mt-10 text-2xl">
        Loading...
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <h1 className="text-4xl font-bold text-center mb-4 text-blue-400">
        Find Your Doctor
      </h1>

      <input
        type="text"
        placeholder="Search doctor..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full max-w-md mx-auto block mb-6 text-black"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {doctors
          .filter((doc) =>
            doc.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((doc) => (
            <div
              key={doc.id}
              className="bg-white text-black p-5 rounded-2xl shadow-md text-center"
            >
              <img
                src={doc.img}
                alt={doc.name}
                className="w-full h-40 object-cover rounded-xl mb-3"
              />

              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  doc.status === "Online"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {doc.status}
              </span>

              <h2 className="text-xl font-semibold text-blue-600 mt-2">
                {doc.name}
              </h2>

              <p className="text-sm text-gray-500">
                Experience: {doc.experience}
              </p>

              <p className="text-yellow-500">⭐ {doc.rating}</p>

              <p className="text-green-600 font-semibold">{doc.fees}</p>

              <p className="text-gray-600 mb-3">{doc.spec}</p>

              <Link to="/booking" state={{ doctor: doc }}>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-2 hover:bg-blue-700">
                  Book Appointment
                </button>
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Doctors;