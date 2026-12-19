import { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { ToastAviso } from './components/common/ToastAviso/ToastAviso';
import { Inicio } from './pages/Inicio';
import { HojaPersonaje } from './pages/HojaPersonaje';
import { HojaPersonajeEditar } from './pages/HojaPersonajeEditar';
import { MisPersonajes } from './pages/MisPersonajes';
import { SalaJuego } from './pages/SalaJuego';

export function App() {
  const [vistaActual, setVistaActual] = useState('inicio');
  const [modoHoja, setModoHoja] = useState('crear');
  const [personajeActivo, setPersonajeActivo] = useState(null);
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
      setHayCambiosSinGuardar(false);
    }

    if (nuevaVista === 'personaje') {
      setModoHoja('crear');
      setPersonajeActivo(null);
    }

    setVistaActual(nuevaVista);
  };

  const abrirNuevoPersonaje = () => {
    setModoHoja('crear');
    setPersonajeActivo(null);
    setHayCambiosSinGuardar(false);
    setVistaActual('personaje');
  };

  const abrirEditarPersonaje = (personaje) => {
    setModoHoja('editar');
    setPersonajeActivo(personaje);
    setHayCambiosSinGuardar(false);
    setVistaActual('personaje');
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
        {vistaActual === 'personaje' &&
          (modoHoja === 'editar' && personajeActivo ? (
            <HojaPersonajeEditar
              key={personajeActivo.id}
              personajeInicial={personajeActivo}
              hayCambiosSinGuardar={hayCambiosSinGuardar}
              setHayCambiosSinGuardar={setHayCambiosSinGuardar}
              onNotificar={mostrarAviso}
              onVolver={() => manejarNavegacion('mis-personajes')}
            />
          ) : (
            <HojaPersonaje
              key="nuevo"
              modo="crear"
              hayCambiosSinGuardar={hayCambiosSinGuardar}
              setHayCambiosSinGuardar={setHayCambiosSinGuardar}
              onNotificar={mostrarAviso}
              onGuardadoExitoso={() => {
                setPersonajeActivo(null);
                setModoHoja('crear');
                setVistaActual('mis-personajes');
              }}
            />
          ))}
        {vistaActual === 'mis-personajes' && (
          <MisPersonajes
            onCrearNuevo={abrirNuevoPersonaje}
            onEditarPersonaje={abrirEditarPersonaje}
            onNotificar={mostrarAviso}
          />
        )}
        {vistaActual === 'sala' && (
          <SalaJuego
            onNavegar={manejarNavegacion}
            onNotificar={mostrarAviso}
          />
        )}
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
