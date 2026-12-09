import { useState } from 'react';

const API_URL = 'http://localhost:3000/api/personaRegistrado';

function Personas({ personas, onActualizar }) {
  const [nombre, setNombre] = useState('');
  const [tipoDePersona, setTipoDePersona] = useState('');

  // POST: Registrar persona
  const registrarPersona = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !tipoDePersona.trim()) {
      return alert('Completa todos los campos');
    }

    try {
      const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, tipoDePersona })
      });

      if (respuesta.ok) {
        setNombre('');
        setTipoDePersona('');
        onActualizar();
      }
    } catch (error) {
      console.error('Error al registrar persona:', error);
    }
  };

  // PUT: Editar persona
  const editarPersona = async (persona) => {
    const nuevoNombre = prompt('Nuevo nombre:', persona.nombre);
    if (nuevoNombre === null) return;

    const nuevoTipo = prompt('Nuevo tipo de persona:', persona.tipoDePersona);
    if (nuevoTipo === null) return;

    try {
      const respuesta = await fetch(`${API_URL}/${persona.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: nuevoNombre,
          tipoDePersona: nuevoTipo
        })
      });

      if (respuesta.ok) onActualizar();
    } catch (error) {
      console.error('Error al editar persona:', error);
    }
  };

  // DELETE: Eliminar persona
  const eliminarPersona = async (id) => {
    if (!window.confirm('¿Deseas eliminar esta persona?')) return;

    try {
      const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

      if (respuesta.ok) onActualizar();
    } catch (error) {
      console.error('Error al eliminar persona:', error);
    }
  };

  return (
    <section>
      <h2>Personas</h2>

      <form onSubmit={registrarPersona}>
        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          placeholder="Tipo de persona"
          value={tipoDePersona}
          onChange={(e) => setTipoDePersona(e.target.value)}
        />

        <button type="submit">Registrar persona</button>
      </form>

      {personas.map((item) => (
        <div key={item.id}>
          <h3>{item.nombre}</h3>
          <p>Tipo de persona: {item.tipoDePersona}</p>

          <button onClick={() => editarPersona(item)}>Editar</button>
          <button onClick={() => eliminarPersona(item.id)}>Eliminar</button>
        </div>
      ))}
    </section>
  );
}

export default Personas;
