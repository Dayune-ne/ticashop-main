import { useState, useEffect } from "react";
import axios from "axios";

export default function MarcarAsistencia({ usuario }) {
  const [mensaje, setMensaje] = useState("");
  const [registro, setRegistro] = useState(null);
  const [estado, setEstado] = useState("");

  const cargarAsistencia = async () => {
    try {
      const res = await axios.get("http://localhost:3001/rrhh/asistencia");

      const hoy = new Date().toISOString().slice(0, 10);

      const registroHoy = res.data.find(
        (r) => r.usuario_id === usuario.id && r.fecha.startsWith(hoy)
      );

      setRegistro(registroHoy || null);

      if (!registroHoy) setEstado("Debes marcar tu entrada");
      else if (!registroHoy.hora_colacion_inicio)
        setEstado("Debes marcar inicio de colación");
      else if (!registroHoy.hora_colacion_fin)
        setEstado("Debes marcar fin de colación");
      else if (!registroHoy.hora_salida)
        setEstado("Debes marcar tu salida");
      else setEstado("Jornada completada");
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    cargarAsistencia();
  }, []);

  const marcar = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3001/rrhh/asistencia/marcar",
        { usuario_id: usuario.id }
      );
      setMensaje(res.data.mensaje);
      cargarAsistencia();
    } catch (e) {
      console.error(e);
      setMensaje("Error al marcar asistencia");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Registro de Asistencia</h2>
      <h3>{estado}</h3>

      <button onClick={marcar}>Marcar asistencia</button>
      <p>{mensaje}</p>

      {registro && (
        <div>
          <p>Entrada: {registro.hora_inicio ?? "-"}</p>
          <p>Inicio colación: {registro.hora_colacion_inicio ?? "-"}</p>
          <p>Fin colación: {registro.hora_colacion_fin ?? "-"}</p>
          <p>Salida: {registro.hora_salida ?? "-"}</p>
          <p>Horas extras: {registro.horas_extras ?? "0"}</p>
        </div>
      )}
    </div>
  );
}
