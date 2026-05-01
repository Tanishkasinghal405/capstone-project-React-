import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 flex items-center justify-center p-6">

      {/* Main Card */}
      <div className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl p-10 max-w-2xl w-full text-center border border-blue-100">

        {/* Icon / Logo */}
        <div className="text-5xl mb-4">🏥</div>

        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-blue-800 mb-3">
          HealthCare Appointment
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Book appointments with top doctors in just a few clicks. Fast, simple and reliable healthcare access.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <button
            onClick={() => navigate("/doctors")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition transform hover:scale-105"
          >
            👨‍⚕️ View Doctors
          </button>

          <button
            onClick={() => navigate("/booking")}
            className="bg-white border border-blue-500 text-blue-700 px-6 py-3 rounded-xl shadow-md hover:bg-blue-50 transition transform hover:scale-105"
          >
            📅 Book Appointment
          </button>

        </div>

        {/* Small footer text */}
        <p className="text-xs text-gray-500 mt-6">
          Your health, one click away 💙
        </p>

      </div>
    </div>
  );
}

export default Home;