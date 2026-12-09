import { useState, useEffect } from 'react';

import Objetos from './Objetos';
import Personas from './Personas';
import Reportes from './Reportes';

function App() {
  const [seccion, setSeccion] = useState('objetos');

  const [objetos, setObjetos] = useState([]);
  const [personas, setPersonas] = useState([]);
  const [reportes, setReportes] = useState([]);

  // GET: Obtener los datos del servidor
  const manejarActualizar = async () => {
    try {
      const resObjetos = await fetch('http://localhost:3000/api/objeto');
      const resPersonas = await fetch('http://localhost:3000/api/personaRegistrado');
      const resReportes = await fetch('http://localhost:3000/api/reporteEncontrado');

      setObjetos(await resObjetos.json());
      setPersonas(await resPersonas.json());
      setReportes(await resReportes.json());
    } catch (error) {
      console.error('Error al obtener datos:', error);
    }
  };

  useEffect(() => {
    manejarActualizar();
  }, []);

  return (
    <div>
      <h1>Objetos Perdidos</h1>

      <nav>
        <button onClick={() => setSeccion('objetos')}>Objetos</button>
        <button onClick={() => setSeccion('personas')}>Personas</button>
        
        <button onClick={() => setSeccion('reportes')}>Reportes</button>
      </nav>

      {seccion === 'objetos' && (
        <Objetos objetos={objetos} onActualizar={manejarActualizar} />
      )}

      {seccion === 'personas' && (
        <Personas personas={personas} onActualizar={manejarActualizar} />
      )}

      {seccion === 'reportes' && (
        <Reportes
          reportes={reportes}
          objetos={objetos}
          personas={personas}
          onActualizar={manejarActualizar}
        />
      )}
    </div>
  );
}

export default App;
