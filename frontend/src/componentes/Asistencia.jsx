import { useState, useEffect } from "react";
import axios from "axios";

export default function Asistencia({ empleado, rol }) {
  const [mensaje, setMensaje] = useState("");
  const [asistencias, setAsistencias] = useState([]);

  const registrarAsistencia = async () => {
    try {
      const usuario = JSON.parse(localStorage.getItem("usuario"));

      await axios.post("http://localhost:3001/rrhh/asistencia/marcar", {
        usuario_id: usuario.id,
      });

      setMensaje(`Asistencia registrada para ${usuario.nombre}`);
      cargarAsistencias();
    } catch (e) {
      console.error(e);
      setMensaje("Error al registrar asistencia");
    }
  };

  const cargarAsistencias = async () => {
    try {
      const res = await axios.get("http://localhost:3001/rrhh/asistencia");
      setAsistencias(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (rol === "rrhh") cargarAsistencias();
  }, [rol]);

  return (
    <div style={{ padding: "20px" }}>
      <h3>Registro de Asistencia</h3>

      <p><b>Empleado:</b> {empleado}</p>
      <button onClick={registrarAsistencia}>Marcar asistencia</button>
      <p>{mensaje}</p>

      {rol === "rrhh" && (
        <table border="1" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Empleado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {asistencias.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.empleado}</td>
                <td>{a.fecha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
