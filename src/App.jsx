import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Inicio } from './pages/Inicio';
import { HojaPersonaje } from './pages/HojaPersonaje';
import { SalaJuego } from './pages/SalaJuego';

export function App() {
  const [vistaActual, setVistaActual] = useState('inicio');
  const [hayCambiosSinGuardar, setHayCambiosSinGuardar] = useState(false);

  const manejarNavegacion = (nuevaVista) => {
    if (nuevaVista === vistaActual) return;

    if (vistaActual === 'personaje' && hayCambiosSinGuardar) {
      const confirmar = window.confirm(
        'Tienes cambios sin guardar en tu Hoja de Personaje. Si sales ahora podrías perderlos. ¿Deseas continuar?'
      );
      if (!confirmar) return;
    }

    setVistaActual(nuevaVista);
  };

  return (
    <div className="app-layout">
      <Navbar
        vistaActual={vistaActual}
        onNavegar={manejarNavegacion}
        hayCambiosSinGuardar={hayCambiosSinGuardar}
      />

      <main className="app-contenido">
        {vistaActual === 'inicio' && <Inicio onNavegar={manejarNavegacion} />}
        {vistaActual === 'personaje' && (
          <HojaPersonaje
            hayCambiosSinGuardar={hayCambiosSinGuardar}
            setHayCambiosSinGuardar={setHayCambiosSinGuardar}
          />
        )}
        {vistaActual === 'sala' && <SalaJuego onNavegar={manejarNavegacion} />}
      </main>
    </div>
  );
}

export default App;
