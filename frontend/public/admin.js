// Verifica login de admin
let loggedAdmin = JSON.parse(localStorage.getItem("loggedAdmin"));
if(!loggedAdmin) {
    alert("You must be logged in as admin!");
    window.location.href = "admin-signIn.html";
}

document.getElementById("welcomeAdmin").textContent = `Welcome, ${loggedAdmin.name}!`;

// Carrega dados
const appointments = JSON.parse(localStorage.getItem("appointments") || "{}");
const adminDateInput = document.getElementById("adminDate");
const appointmentsContainer = document.getElementById("appointmentsContainer");
const logoutAdminBtn = document.getElementById("logoutAdminBtn");

// Logout
logoutAdminBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedAdmin");
    window.location.href = "index.html";
});

// Inicializa calendário inline
flatpickr("#adminDate", {
    minDate: "today",
    inline: true,          // Mostra o mês inteiro
    onChange: function(selectedDates, dateStr) {
        showAppointments(dateStr);
    }
});

// Mostra agendamentos da data selecionada
function showAppointments(date) {
    appointmentsContainer.innerHTML = "";
    const appointmentsForDay = appointments[date] || [];

    if(appointmentsForDay.length === 0){
        appointmentsContainer.textContent = "No appointments for this date.";
        return;
    }

    appointmentsForDay.forEach(a => {
        const div = document.createElement("div");
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const client = users.find(u => u.name === a.user);
        const phone = client ? client.phone : "N/A";
        div.textContent = `${a.time} - ${a.user} (${phone}) `;

        // Botão para cancelar agendamento
        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";
        cancelBtn.style.marginLeft = "10px";
        cancelBtn.addEventListener("click", () => {
            cancelAppointment(date, a.time);
        });

        div.appendChild(cancelBtn);
        appointmentsContainer.appendChild(div);
    });
}

// Função para cancelar agendamento
function cancelAppointment(date, time) {
    if (!appointments[date]) return;
    appointments[date] = appointments[date].filter(a => a.time !== time);
    if (appointments[date].length === 0) delete appointments[date];
    localStorage.setItem("appointments", JSON.stringify(appointments));
    showAppointments(date);
    alert(`❌ Appointment at ${time} on ${date} has been cancelled.`);
}
