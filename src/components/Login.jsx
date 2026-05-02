import { useState } from "react";

export default function Login({ setUsuario }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();

    if (!email || !password) return;

    // Guardar sesión
    localStorage.setItem("usuario", email);

    // Pasar usuario a App.jsx
    setUsuario(email);
  };

  return (
    <div style={{ maxWidth: "300px", margin: "auto", textAlign: "center" }}>
      <h2>Login del Sistema</h2>

      <form onSubmit={login}>
        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", margin: "10px auto", padding: "8px" }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", margin: "10px auto", padding: "8px" }}
        />

        <button type="submit" style={{ padding: "8px 15px" }}>
          Ingresar
        </button>
      </form>
    </div>
  );
}