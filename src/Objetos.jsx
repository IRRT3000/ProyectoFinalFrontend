import { useState } from 'react';

const API_URL = 'http://localhost:3000/api/objeto';

function Objetos({ objetos, onActualizar }) {
  const [nombreObjeto, setNombreObjeto] = useState('');
  const [tamaño, setTamaño] = useState('');
  const [color, setColor] = useState('');

  // POST: Registrar objeto
  const registrarObjeto = async (e) => {
    e.preventDefault();

    if (!nombreObjeto.trim() || !tamaño.trim() || !color.trim()) {
      return alert('Completa todos los campos');
    }

    try {
      const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombreObjeto, tamaño, color })
      });

      if (respuesta.ok) {
        setNombreObjeto('');
        setTamaño('');
        setColor('');
        onActualizar();
      }
    } catch (error) {
      console.error('Error al registrar objeto:', error);
    }
  };

  // PUT: Editar objeto
  const editarObjeto = async (objeto) => {
    const nuevoNombre = prompt('¿Qué es?', objeto.nombreObjeto);
    if (nuevoNombre === null) return;

    const nuevoTamaño = prompt('Nuevo tamaño:', objeto.tamaño);
    if (nuevoTamaño === null) return;

    const nuevoColor = prompt('Nuevo color:', objeto.color);
    if (nuevoColor === null) return;

    try {
      const respuesta = await fetch(`${API_URL}/${objeto.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombreObjeto: nuevoNombre,
          tamaño: nuevoTamaño,
          color: nuevoColor
        })
      });

      if (respuesta.ok) onActualizar();
    } catch (error) {
      console.error('Error al editar objeto:', error);
    }
  };

  // DELETE: Eliminar objeto
  const eliminarObjeto = async (id) => {
    if (!window.confirm('¿Deseas eliminar este objeto?')) return;

    try {
      const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

      if (respuesta.ok) onActualizar();
    } catch (error) {
      console.error('Error al eliminar objeto:', error);
    }
  };

  return (
    <section>
      <h2>Objetos</h2>

      <form onSubmit={registrarObjeto}>
        <input
          placeholder="¿Qué es?"
          value={nombreObjeto}
          onChange={(e) => setNombreObjeto(e.target.value)}
        />

        <input
          placeholder="Tamaño"
          value={tamaño}
          onChange={(e) => setTamaño(e.target.value)}
        />

        <input
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <button type="submit">Registrar objeto</button>
      </form>

      {objetos.map((item) => (
        <div key={item.id}>
          <h3>{item.nombreObjeto}</h3>
          <p>Tamaño: {item.tamaño}</p>
          <p>Color: {item.color}</p>

          <button onClick={() => editarObjeto(item)}>Editar</button>
          <button onClick={() => eliminarObjeto(item.id)}>Eliminar</button>
        </div>
      ))}
    </section>
  );
}

export default Objetos;
