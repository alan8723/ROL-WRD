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
import { LoginPage } from './pages/LoginPage/LoginPage';
import { RegisterPage } from './pages/RegisterPage/RegisterPage';
import { RutaProtegida } from './components/auth/RutaProtejida';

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
<Route path="/login" element={<LoginPage onNotificar={mostrarAviso} />} />
<Route path="/register" element={<RegisterPage onNotificar={mostrarAviso} />} />

<Route
  path="/personajes"
  element={
    <RutaProtegida>
      <MisPersonajes onNotificar={mostrarAviso} />
    </RutaProtegida>
  }
/>
<Route
  path="/personaje/nuevo"
  element={
    <RutaProtegida>
      <HojaPersonaje
        modo="crear"
        hayCambiosSinGuardar={hayCambiosSinGuardar}
        setHayCambiosSinGuardar={setHayCambiosSinGuardar}
        onNotificar={mostrarAviso}
      />
    </RutaProtegida>
  }
/>
<Route
  path="/personaje/:id/editar"
  element={
    <RutaProtegida>
      <HojaPersonajeEditar
        hayCambiosSinGuardar={hayCambiosSinGuardar}
        setHayCambiosSinGuardar={setHayCambiosSinGuardar}
        onNotificar={mostrarAviso}
      />
    </RutaProtegida>
  }
/>
<Route
  path="/salas"
  element={
    <RutaProtegida>
      <Salas onNotificar={mostrarAviso} />
    </RutaProtegida>
  }
/>
<Route
  path="/sala/:codigo/dm"
  element={
    <RutaProtegida>
      <SalaDM onNotificar={mostrarAviso} />
    </RutaProtegida>
  }
/>
<Route
  path="/sala/:codigo/jugador"
  element={
    <RutaProtegida>
      <SalaJugador onNotificar={mostrarAviso} />
    </RutaProtegida>
  }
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
