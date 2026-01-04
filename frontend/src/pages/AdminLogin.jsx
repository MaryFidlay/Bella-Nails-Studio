import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import "../styles/admin.css";
import "../styles/style.css"

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Lista de admins do seu JS antigo
  const admins = [
    {
      name: "Mary's Manicure & Pedicure",
      email: "admin@company.com",
      password: "admin123",
    },
    { name: "Company B", email: "companyb@admin.com", password: "pass123" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const admin = admins.find(
      (a) => a.email === email.trim() && a.password === password.trim()
    );

    if (admin) {
      localStorage.setItem("loggedAdmin", JSON.stringify(admin));
      navigate("/admin-schedule"); // redireciona para a página de admin
    } else {
      alert("Invalid admin credentials!");
    }
  };



  

  return (
    <div className="admin-login-container">
      <a href="/" id="companyName">
        Bella Nails Studio
      </a>
      

      <form onSubmit={handleSubmit}>
      <h2 className="form-title">Admin Sign In</h2>

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default AdminLogin;
