const adminSignInForm = document.getElementById("adminSignInForm");


const admins = [
  {
    name: "Mary's Manicure & Pedicure",
    email: "admin@company.com",
    password: "admin123",
  },
  { name: "Company B", email: "companyb@admin.com", password: "pass123" },
];

adminSignInForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value.trim();

  const admin = admins.find(
    (a) => a.email === email && a.password === password
  );

  if (admin) {
    localStorage.setItem("loggedAdmin", JSON.stringify(admin));
    window.location.href = "admin.html";
  } else {
    alert("Invalid admin credentials!");
  }
});
