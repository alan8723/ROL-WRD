import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { datosRazas, datosClases } from '../../data';
import {
  obtenerPersonajesUsuario,
  eliminarPersonaje,
} from '../../service/personajeService';
import { useAuth } from '../../context/AuthContext';
import './MisPersonajes.css';

export function MisPersonajes({ onNotificar }) {
  const { usuario } = useAuth();
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(Boolean(usuario?.id));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!usuario?.id) return;

    let activo = true;
    const cargar = async () => {
      setCargando(true);
      setError('');
      try {
        const lista = await obtenerPersonajesUsuario(usuario.id);
        if (activo) setPersonajes(lista);
      } catch (err) {
        console.error('Error al cargar personajes:', err);
        if (activo) {
          const msg = err.message || 'No se pudieron cargar tus personajes.';
          setError(msg);
          onNotificar?.(msg, 'error');
        }
      } finally {
        if (activo) setCargando(false);
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, [usuario?.id, onNotificar]);

  const manejarEliminar = async (personaje) => {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar a "${personaje.nombre}"? Esta acción no se puede deshacer.`
    );
    if (!confirmar) return;

    try {
      await eliminarPersonaje(personaje.id);
      setPersonajes((prev) => prev.filter((p) => p.id !== personaje.id));
      onNotificar?.(`Personaje "${personaje.nombre}" eliminado.`, 'info');
    } catch (err) {
      console.error('Error al eliminar personaje:', err);
      onNotificar?.(err.message || 'No se pudo eliminar el personaje.', 'error');
    }
  };

  return (
    <div className="mis-personajes">
      <header className="mis-personajes-header">
        <div>
          <h1>Mis Personajes</h1>
          <p className="mis-personajes-subtitulo">
            Galería de héroes guardados en tu cuenta
          </p>
        </div>
        <Link to="/personaje/nuevo" className="btn-galeria btn-galeria-primario">
          + Nuevo Personaje
        </Link>
      </header>

      {cargando ? (
        <div className="galeria-vacia">
          <p>Cargando personajes...</p>
        </div>
      ) : error ? (
        <div className="galeria-vacia">
          <p>{error}</p>
        </div>
      ) : personajes.length === 0 ? (
        <div className="galeria-vacia">
          <p>Todavía no has creado ningún personaje.</p>
          <Link to="/personaje/nuevo" className="btn-galeria btn-galeria-primario">
            Crear mi primer personaje
          </Link>
        </div>
      ) : (
        <div className="galeria-grid">
          {personajes.map((p) => {
            const nombreRaza = datosRazas[p.raza]?.nombre || p.raza || 'Sin raza';
            const nombreClase = datosClases[p.clase]?.nombre || p.clase || 'Sin clase';
            const vida = p.estadisticasCalculadas?.vida ?? '-';
            const mana = p.estadisticasCalculadas?.mana ?? '-';

            return (
              <article key={p.id} className="tarjeta-personaje">
                <div className="tarjeta-retrato">
                  {p.imagen ? (
                    <img src={p.imagen} alt={p.nombre} />
                  ) : (
                    <span>{(p.nombre || '?').charAt(0).toUpperCase()}</span>
                  )}
                </div>

                <div className="tarjeta-info">
                  <h2>{p.nombre}</h2>
                  <p className="tarjeta-meta">
                    {nombreRaza} · {nombreClase} · Nivel {p.nivel}
                  </p>
                  <div className="tarjeta-stats">
                    <span>Vida: {vida}</span>
                    <span>Maná: {mana}</span>
                  </div>
                </div>

                <div className="tarjeta-acciones">
                  <Link
                    to={`/personaje/${p.id}/editar`}
                    className="btn-galeria btn-galeria-primario"
                  >
                    Abrir Hoja
                  </Link>
                  <button
                    type="button"
                    className="btn-galeria btn-galeria-peligro"
                    onClick={() => manejarEliminar(p)}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
