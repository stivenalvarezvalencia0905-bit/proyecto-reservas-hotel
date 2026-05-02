import { useState, useEffect } from "react";
import ReservaForm from "./components/ReservaForm";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [usuario, setUsuario] = useState(null);
  const [reservas, setReservas] = useState([]);

  // 🔧 edición
  const [reservaEditando, setReservaEditando] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("usuario");
    if (user) setUsuario(user);

    const data = localStorage.getItem("reservas");
    if (data) setReservas(JSON.parse(data));
  }, []);

  const guardarStorage = (data) => {
    localStorage.setItem("reservas", JSON.stringify(data));
  };

  // ➕ agregar o actualizar
  const guardarReserva = (reserva) => {
    let nuevas;

    if (reservaEditando !== null) {
      nuevas = reservas.map((r, index) =>
        index === reservaEditando ? reserva : r
      );
      setReservaEditando(null);
    } else {
      nuevas = [...reservas, reserva];
    }

    setReservas(nuevas);
    guardarStorage(nuevas);
  };

  // 🗑 eliminar
  const eliminarReserva = (index) => {
    const nuevas = reservas.filter((_, i) => i !== index);
    setReservas(nuevas);
    guardarStorage(nuevas);
  };

  // ✏️ editar
  const editarReserva = (index) => {
    setReservaEditando(index);
  };

  const logout = () => {
    localStorage.removeItem("usuario");
    setUsuario(null);
  };

  if (!usuario) {
    return <Login setUsuario={setUsuario} />;
  }

  return (
    <div>
      <h1>Sistema de Reservas de Hotel</h1>

      <p>Bienvenido: {usuario}</p>

      <button onClick={logout}>Cerrar sesión</button>

      <ReservaForm
        guardarReserva={guardarReserva}
        reservaEditando={
          reservaEditando !== null ? reservas[reservaEditando] : null
        }
      />

      <h2>Lista de Reservas</h2>

      <ul>
        {reservas.map((r, index) => (
          <li key={index}>
            {r.nombre} - {r.fecha}

            <button onClick={() => editarReserva(index)}>
              Editar
            </button>

            <button onClick={() => eliminarReserva(index)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;