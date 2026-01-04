import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.min.css";
// import "../styles/admin.css";
import "../styles/style.css"

function AdminSchedule() {
  const navigate = useNavigate();
  const [loggedAdmin, setLoggedAdmin] = useState(null);
  const [appointments, setAppointments] = useState({});
  const [selectedDate, setSelectedDate] = useState("");
  const [appointmentsForDay, setAppointmentsForDay] = useState([]);

  // Verifica login
  useEffect(() => {
    const admin = JSON.parse(localStorage.getItem("loggedAdmin"));
    if (!admin) {
      alert("You must be logged in as admin!");
      navigate("/admin-login");
      return;
    }
    setLoggedAdmin(admin);

    // Carrega todos os agendamentos
    const storedAppointments = JSON.parse(
      localStorage.getItem("appointments") || "{}"
    );
    setAppointments(storedAppointments);
  }, [navigate]);

  // Atualiza agendamentos da data selecionada
  useEffect(() => {
    if (selectedDate && appointments) {
      const list = appointments[selectedDate] || [];
      setAppointmentsForDay(list);
    }
  }, [selectedDate, appointments]);

  const handleLogout = () => {
    localStorage.removeItem("loggedAdmin");
    navigate("/");
  };

  const cancelAppointment = (time) => {
    const updated = { ...appointments };
    updated[selectedDate] = updated[selectedDate].filter(
      (a) => a.time !== time
    );
    if (updated[selectedDate].length === 0) delete updated[selectedDate];
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);
    alert(`❌ Appointment at ${time} on ${selectedDate} has been cancelled.`);
  };

  const getClientPhone = (userName) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const client = users.find((u) => u.name === userName);
    return client ? client.phone : "N/A";
  };



  
  return (
    <div className="admin-schedule-container">

      {loggedAdmin && <h1 id="welcomeAdmin">Welcome, {loggedAdmin.name}!</h1>}

      <label htmlFor="adminDate">Select a date:</label>
      <Flatpickr
        value={selectedDate}
        onChange={([date]) => setSelectedDate(date.toISOString().split("T")[0])}
        options={{ minDate: "today", inline: true }}
      />

      <div className="allAppointments">
        <h3>Appointments for selected date:</h3>
        <div id="appointmentsContainer">
          {appointmentsForDay.length === 0 ? (
            <p>No appointments for this date.</p>
          ) : (
            appointmentsForDay.map((a) => (
              <div key={a.time}>
                {a.time} - {a.user} ({getClientPhone(a.user)})
                <button
                  style={{ marginLeft: "10px" }}
                  onClick={() => cancelAppointment(a.time)}
                >
                  Cancel
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <button onClick={handleLogout} id="logoutAdminBtn">
        Logout
      </button>
    </div>
  );
}

export default AdminSchedule;
