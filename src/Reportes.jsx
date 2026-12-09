import { useState } from 'react';

const API_URL = 'http://localhost:3000/api/reporteEncontrado';

function Reportes({ reportes, objetos, personas, onActualizar }) {
  const [idObjeto, setIdObjeto] = useState('');
  const [idPersona, setIdPersona] = useState('');
  const [lugar, setLugar] = useState('');
  const [hora, setHora] = useState('');
  const [fecha, setFecha] = useState('');

  // POST: Registrar reporte
  const registrarReporte = async (e) => {
    e.preventDefault();

    if (!idObjeto || !idPersona || !lugar.trim() || !hora || !fecha) {
      return alert('Completa todos los campos');
    }

    try {
      const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idObjeto: Number(idObjeto),
          idPersona: Number(idPersona),
          lugar,
          hora,
          fecha
        })
      });

      if (respuesta.ok) {
        setIdObjeto('');
        setIdPersona('');
        setLugar('');
        setHora('');
        setFecha('');
        onActualizar();
      }
    } catch (error) {
      console.error('Error al registrar reporte:', error);
    }
  };

  // PUT: Editar reporte
  const editarReporte = async (reporte) => {
    const nuevoLugar = prompt('Nuevo lugar:', reporte.lugar);
    if (nuevoLugar === null) return;

    const nuevaHora = prompt('Nueva hora:', reporte.hora);
    if (nuevaHora === null) return;

    const nuevaFecha = prompt('Nueva fecha:', reporte.fecha);
    if (nuevaFecha === null) return;

    try {
      const respuesta = await fetch(`${API_URL}/${reporte.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lugar: nuevoLugar,
          hora: nuevaHora,
          fecha: nuevaFecha
        })
      });

      if (respuesta.ok) onActualizar();
    } catch (error) {
      console.error('Error al editar reporte:', error);
    }
  };

  // DELETE: Eliminar reporte
  const eliminarReporte = async (id) => {
    if (!window.confirm('¿Deseas eliminar este reporte?')) return;

    try {
      const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

      if (respuesta.ok) onActualizar();
    } catch (error) {
      console.error('Error al eliminar reporte:', error);
    }
  };

  // Buscar el nombre del objeto con su id
  const buscarObjeto = (id) => {
    const objeto = objetos.find(item => item.id === id);
    return objeto ? objeto.nombreObjeto : 'No encontrado';
  };

  // Buscar el nombre de la persona con su id
  const buscarPersona = (id) => {
    const persona = personas.find(item => item.id === id);
    return persona ? persona.nombre : 'No encontrada';
  };

  return (
    <section>
      <h2>Reportes</h2>

      <form onSubmit={registrarReporte}>
        <select value={idObjeto} onChange={(e) => setIdObjeto(e.target.value)}>
          <option value="">Seleccionar objeto</option>
          {objetos.map((item) => (
            <option key={item.id} value={item.id}>{item.nombreObjeto}</option>
          ))}
        </select>

        <select value={idPersona} onChange={(e) => setIdPersona(e.target.value)}>
          <option value="">Seleccionar persona</option>
          {personas.map((item) => (
            <option key={item.id} value={item.id}>{item.nombre}</option>
          ))}
        </select>

        <input
          placeholder="Lugar"
          value={lugar}
          onChange={(e) => setLugar(e.target.value)}
        />

        <input
          type="time"
          value={hora}
          onChange={(e) => setHora(e.target.value)}
        />

        <input
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />

        <button type="submit">Registrar reporte</button>
      </form>

      {reportes.map((item) => (
        <div key={item.id}>
          <h3>{buscarObjeto(item.idObjeto)}</h3>
          <p>Registrado por: {buscarPersona(item.idPersona)}</p>
          <p>Lugar: {item.lugar}</p>
          <p>Hora: {item.hora}</p>
          <p>Fecha: {item.fecha}</p>

          <button onClick={() => editarReporte(item)}>Editar</button>
          <button onClick={() => eliminarReporte(item.id)}>Eliminar</button>
        </div>
      ))}
    </section>
  );
}

export default Reportes;
