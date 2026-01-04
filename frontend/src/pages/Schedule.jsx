import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.min.css";
// import "../styles/schedule.css";
import "../styles/style.css"
const availableTimes = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

function Schedule() {
  const navigate = useNavigate();

  const [loggedUser, setLoggedUser] = useState(null);
  const [appointments, setAppointments] = useState({});
  const [selectedDate, setSelectedDate] = useState("");
  const [userAppointments, setUserAppointments] = useState([]);

  // 🔐 Verifica login
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!user) {
      alert("You must be logged in to schedule!");
      navigate("/signIn"); // ✅ rota correta
      return;
    }

    setLoggedUser(user);

    const storedAppointments = JSON.parse(
      localStorage.getItem("appointments") || "{}"
    );
    setAppointments(storedAppointments);
  }, [navigate]);

  // 📅 Atualiza lista de agendamentos do usuário
  useEffect(() => {
    if (!loggedUser) return;

    const myAppointments = [];

    for (const date in appointments) {
      appointments[date].forEach((a) => {
        if (a.user === loggedUser.name) {
          myAppointments.push({ date, time: a.time });
        }
      });
    }

    setUserAppointments(myAppointments);
  }, [appointments, loggedUser]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  const saveAppointment = (date, time) => {
    if (!loggedUser || !date) return;

    const updated = { ...appointments };

    if (!updated[date]) updated[date] = [];

    updated[date].push({ user: loggedUser.name, time });

    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);

    alert(`✅ Appointment confirmed on ${date} at ${time}`);
  };

  const cancelAppointment = (date, time) => {
    if (!loggedUser) return;

    const updated = { ...appointments };

    if (!updated[date]) return;

    updated[date] = updated[date].filter(
      (a) => !(a.user === loggedUser.name && a.time === time)
    );

    if (updated[date].length === 0) delete updated[date];

    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);

    alert(`❌ Appointment cancelled on ${date} at ${time}`);
  };

  const timesForSelectedDate = () => {
    const bookedTimes =
      appointments[selectedDate]?.map((a) => a.time) || [];

    return availableTimes.map((time) => ({
      time,
      booked: bookedTimes.includes(time),
    }));
  };

  return (
    <div className="schedule-container">
      {loggedUser && (
        <h1 className="welcome" id="welcome">Welcome, {loggedUser.name}!</h1>
      )}

      <label htmlFor="date">Select a date:</label>

      <Flatpickr
        value={selectedDate}
        onChange={([date]) => {
          if (!date) return;
          setSelectedDate(date.toISOString().split("T")[0]);
        }}
        options={{ minDate: "today" }}
      />

      <div className="times">
        <h3>Available Times:</h3>

        <div id="timesContainer">
          {selectedDate ? (
            timesForSelectedDate().map((t) => (
              <button
                key={t.time}
                disabled={t.booked}
                style={
                  t.booked ? { backgroundColor: "#ff9999" } : {}
                }
                onClick={() =>
                  saveAppointment(selectedDate, t.time)
                }
              >
                {t.time} {t.booked ? "(booked)" : ""}
              </button>
            ))
          ) : (
            <p>Please select a date.</p>
          )}
        </div>
      </div>

      <div className="myAppointments">
        <h3>Your Appointments:</h3>

        <div id="myAppointments">
          {userAppointments.length === 0 ? (
            <p>No appointments yet.</p>
          ) : (
            userAppointments.map((a) => (
              <div key={`${a.date}-${a.time}`}>
                {a.date} at {a.time}{" "}
                <button
                  onClick={() =>
                    cancelAppointment(a.date, a.time)
                  }
                >
                  Cancel
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <button id="logoutBtn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Schedule;
