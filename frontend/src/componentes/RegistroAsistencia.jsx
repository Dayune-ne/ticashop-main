import { useEffect, useState } from "react";
import axios from "axios";

export default function RegistroAsistenciaRRHH() {
  const [empleados, setEmpleados] = useState([]);
  const [registros, setRegistros] = useState([]);
  const [idEmpleado, setIdEmpleado] = useState("");
  const [fecha, setFecha] = useState("");
  const [horasExtras, setHorasExtras] = useState("");
  const [feriado, setFeriado] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [horaInicio, setHoraInicio] = useState("");
  const [horaColacionInicio, setHoraColacionInicio] = useState("");
  const [horaColacionFin, setHoraColacionFin] = useState("");
  const [horaSalida, setHoraSalida] = useState("");


  const cargarEmpleados = async () => {
    const res = await axios.get("http://localhost:3001/rrhh/empleados");
    setEmpleados(res.data);
  };

  const cargarRegistros = async () => {
    const res = await axios.get("http://localhost:3001/rrhh/asistencia");
    setRegistros(res.data);
  };

  const guardarRegistro = async () => {
    try {
        await axios.post("http://localhost:3001/rrhh/asistencia", {
          id_empleado: idEmpleado,
          fecha,
          hora_inicio: horaInicio,
          hora_colacion_inicio: horaColacionInicio,
          hora_colacion_fin: horaColacionFin,
          hora_salida: horaSalida,
          horas_extras: horasExtras,
          feriado_no_renunciable: feriado,
        });


      setMensaje("Registro ingresado correctamente");
      cargarRegistros();
    } catch (e) {
      console.error(e);
      setMensaje("Error al ingresar el registro");
    }
  };

  useEffect(() => {
    cargarEmpleados();
    cargarRegistros();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Registro Oficial de Asistencia</h2>

      <select value={idEmpleado} onChange={(e) => setIdEmpleado(e.target.value)}>
        <option value="">Seleccione empleado</option>
        {empleados.map((e) => (
          <option key={e.id} value={e.id}>{e.nombre}</option>
        ))}
      </select>

      <label>Hora Entrada:</label>
      <input type="time" value={horaInicio} onChange={(e) => setHoraInicio(e.target.value)} />

      <label>Inicio Colación:</label>
      <input type="time" value={horaColacionInicio} onChange={(e) => setHoraColacionInicio(e.target.value)} />

      <label>Fin Colación:</label>
      <input type="time" value={horaColacionFin} onChange={(e) => setHoraColacionFin(e.target.value)} />

      <label>Hora Salida:</label>
      <input type="time" value={horaSalida} onChange={(e) => setHoraSalida(e.target.value)} />


      <button onClick={guardarRegistro}>Guardar</button>
      <p>{mensaje}</p>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Empleado</th>
            <th>Entrada</th>
            <th>Inicio Colación</th>
            <th>Fin Colación</th>
            <th>Salida</th>
            <th>Horas Extras</th>
            <th>Feriado NR</th>
          </tr>
        </thead>
        <tbody>
          {registros.map((r) => (
            <tr key={r.id}>
              <td>{r.fecha}</td>
              <td>{r.empleado}</td>
              <td>{r.hora_inicio ?? "-"}</td>
              <td>{r.hora_colacion_inicio ?? "-"}</td>
              <td>{r.hora_colacion_fin ?? "-"}</td>
              <td>{r.hora_salida ?? "-"}</td>
              <td>{r.horas_extras}</td>
              <td>{r.feriado_no_renunciable ? "✔" : "✖"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
