import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginUser() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        // ALTERADO aqui
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("token", data.token || "teste-token"); // só para teste
        navigate("/dashboard-user");
      } else {
        const errorData = await res.json().catch(() => ({}));
        alert(
          "Login falhou: " + (errorData.message || "Email ou senha inválidos")
        );
      }
    } catch (err) {
      console.error("Erro no fetch:", err);
      alert("Não foi possível conectar ao servidor.");
    }
  };

  return (
    <div>
      <h2>Login Usuário</h2>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Senha"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}

export default LoginUser;
