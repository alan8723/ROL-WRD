import { useState, useRef, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/common/Navbar/Navbar';
import { ToastAviso } from './components/common/ToastAviso/ToastAviso';
import { Inicio } from './pages/Inicio/Inicio';
import { Salas } from './pages/Salas/Salas';
import { HojaPersonaje } from './pages/HojaPersonaje/HojaPersonaje';
import { HojaPersonajeEditar } from './pages/HojaPersonajeEditar/HojaPersonajeEditar';
import { MisPersonajes } from './pages/MisPersonajes/MisPersonajes';
import { SalaDM } from './pages/SalaDM/SalaDM';
import { SalaJugador } from './pages/SalaJugador/SalaJugador';
import { NoEncontrada } from './pages/NoEncontrada';

export function App() {
  const [hayCambiosSinGuardar, setHayCambiosSinGuardar] = useState(false);
  const [toast, setToast] = useState({ mensaje: '', tipo: 'info' });
  const toastTimerRef = useRef(null);

  const mostrarAviso = useCallback((mensaje, tipo = 'info') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ mensaje, tipo });
    toastTimerRef.current = setTimeout(() => {
      setToast({ mensaje: '', tipo: 'info' });
    }, 3500);
  }, []);

  return (
    <div className="app-layout">
      <Navbar
        hayCambiosSinGuardar={hayCambiosSinGuardar}
        onConfirmarSalida={() => setHayCambiosSinGuardar(false)}
      />

      <main className="app-contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route
            path="/personajes"
            element={<MisPersonajes onNotificar={mostrarAviso} />}
          />
          <Route
            path="/personaje/nuevo"
            element={
              <HojaPersonaje
                modo="crear"
                hayCambiosSinGuardar={hayCambiosSinGuardar}
                setHayCambiosSinGuardar={setHayCambiosSinGuardar}
                onNotificar={mostrarAviso}
              />
            }
          />
          <Route
            path="/personaje/:id/editar"
            element={
              <HojaPersonajeEditar
                hayCambiosSinGuardar={hayCambiosSinGuardar}
                setHayCambiosSinGuardar={setHayCambiosSinGuardar}
                onNotificar={mostrarAviso}
              />
            }
          />
          <Route
            path="/salas"
            element={<Salas onNotificar={mostrarAviso} />}
          />
          <Route
            path="/sala/:codigo/dm"
            element={<SalaDM onNotificar={mostrarAviso} />}
          />
          <Route
            path="/sala/:codigo/jugador"
            element={<SalaJugador />}
          />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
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
