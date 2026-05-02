import { useState, useEffect } from "react";

export default function ReservaForm({ guardarReserva, reservaEditando }) {
  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");

  useEffect(() => {
    if (reservaEditando) {
      setNombre(reservaEditando.nombre);
      setFecha(reservaEditando.fecha);
    }
  }, [reservaEditando]);

  const enviar = (e) => {
    e.preventDefault();

    if (!nombre || !fecha) return;

    guardarReserva({ nombre, fecha });

    setNombre("");
    setFecha("");
  };

  return (
    <div>
      <h2>{reservaEditando ? "Editar Reserva" : "Crear Reserva"}</h2>

      <form onSubmit={enviar}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />

        <button type="submit">
          {reservaEditando ? "Actualizar" : "Reservar"}
        </button>
      </form>
    </div>
  );
}