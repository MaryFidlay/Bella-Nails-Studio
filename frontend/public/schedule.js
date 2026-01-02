const availableTimes = ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"];

let loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
if(!loggedUser) {
    alert("You must be logged in to schedule!");
    window.location.href = "signIn.html";
}

let user = loggedUser.name;
document.getElementById("welcome").textContent = `Welcome, ${user}!`;

const appointments = JSON.parse(localStorage.getItem("appointments") || "{}");

const dateInput = document.getElementById("date");
const timesContainer = document.getElementById("timesContainer");
const myAppointmentsContainer = document.getElementById("myAppointments");
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
});

flatpickr(dateInput, {
    minDate: "today",
    onChange: function(selectedDates, dateStr) { 
        showTimes(dateStr);
    }
});

function showTimes(date) {
    timesContainer.innerHTML = "";
    const appointmentsForDay = appointments[date] || [];

    availableTimes.forEach(time => {
        const btn = document.createElement("button");
        btn.textContent = time;

        const booked = appointmentsForDay.some(a => a.time === time);
        if (!booked) {
            btn.addEventListener("click", () => {
                saveAppointment(date, time);
                showTimes(date);
                showMyAppointments();
                alert(`✅ Appointment confirmed on ${date} at ${time}`);
            });
        } else {
            btn.disabled = true;
            btn.textContent += " (booked)";
            btn.style.backgroundColor = "#ff9999";
        }

        timesContainer.appendChild(btn);
    });
}

function saveAppointment(date, time) {
    if (!appointments[date]) appointments[date] = [];
    appointments[date].push({ user, time });
    localStorage.setItem("appointments", JSON.stringify(appointments));
}

function cancelAppointment(date, time) {
    if (!appointments[date]) return;
    appointments[date] = appointments[date].filter(a => !(a.user === user && a.time === time));
    if (appointments[date].length === 0) delete appointments[date];
    localStorage.setItem("appointments", JSON.stringify(appointments));
    showTimes(date);
    showMyAppointments();
    alert(`❌ Appointment cancelled on ${date} at ${time}`);
}

function showMyAppointments() {
    myAppointmentsContainer.innerHTML = "";
    for (const date in appointments) {
        appointments[date].forEach(a => {
            if (a.user === user) {
                const div = document.createElement("div");
                div.textContent = `${date} at ${a.time} `;
                const cancelBtn = document.createElement("button");
                cancelBtn.textContent = "Cancel";
                cancelBtn.addEventListener("click", () => cancelAppointment(date, a.time));
                div.appendChild(cancelBtn);
                myAppointmentsContainer.appendChild(div);
            }
        });
    }
}

showMyAppointments();
