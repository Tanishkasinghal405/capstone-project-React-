function Dashboard({ appointments = [] }) {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        Dashboard
      </h1>

      {appointments.length === 0 ? (
        <p className="text-center text-gray-500">
          No Appointments Yet
        </p>
      ) : (
        <div className="min-h-screen bg-gray-100 p-6">
          {appointments.map((app, index) => (
            <div
              key={index}
              className="bg-white p-5 rounded-2xl shadow-md"
            >
              <h2 className="text-xl font-semibold text-blue-600">
                {app.name}
              </h2>
              <p>Date: {app.date}</p>
              <p>Doctor: {app.doctor}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;