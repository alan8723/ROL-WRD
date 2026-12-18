import { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { ToastAviso } from './components/common/ToastAviso/ToastAviso';
import { Inicio } from './pages/Inicio';
import { HojaPersonaje } from './components/character/HojaPersonaje';
import { SalaJuego } from './pages/SalaJuego';

export function App() {
  const [vistaActual, setVistaActual] = useState('inicio');
  const [hayCambiosSinGuardar, setHayCambiosSinGuardar] = useState(false);
  const [toast, setToast] = useState({ mensaje: '', tipo: 'info' });

  const mostrarAviso = (mensaje, tipo = 'info') => {
    setToast({ mensaje, tipo });
    setTimeout(() => {
      setToast({ mensaje: '', tipo: 'info' });
    }, 3500);
  };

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
            onNotificar={mostrarAviso}
          />
        )}
        {vistaActual === 'sala' && <SalaJuego onNavegar={manejarNavegacion} />}
      </main>

      <ToastAviso
        mensaje={toast.mensaje}
        tipo={toast.tipo}
        onCerrar={() => setToast({ mensaje: '', tipo: 'info' })}
      />
    </div>
  );
}

export default App;
