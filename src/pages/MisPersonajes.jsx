import { useState } from 'react';
import { datosRazas, datosClases } from '../data';
import { obtenerPersonajes, eliminarPersonaje } from '../utils/storage';
import './MisPersonajes.css';

export function MisPersonajes({ onCrearNuevo, onEditarPersonaje, onNotificar }) {
  const [personajes, setPersonajes] = useState(() => obtenerPersonajes());

  const manejarEliminar = (personaje) => {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar a "${personaje.nombre}"? Esta acción no se puede deshacer.`
    );
    if (!confirmar) return;

    const actualizados = eliminarPersonaje(personaje.id);
    setPersonajes(actualizados);
    onNotificar?.(`Personaje "${personaje.nombre}" eliminado.`, 'info');
  };

  return (
    <div className="mis-personajes">
      <header className="mis-personajes-header">
        <div>
          <h1>Mis Personajes</h1>
          <p className="mis-personajes-subtitulo">
            Galería de héroes guardados en este dispositivo
          </p>
        </div>
        <button
          type="button"
          className="btn-galeria btn-galeria-primario"
          onClick={onCrearNuevo}
        >
          + Nuevo Personaje
        </button>
      </header>

      {personajes.length === 0 ? (
        <div className="galeria-vacia">
          <p>Todavía no has creado ningún personaje.</p>
          <button
            type="button"
            className="btn-galeria btn-galeria-primario"
            onClick={onCrearNuevo}
          >
            Crear mi primer personaje
          </button>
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
                  <button
                    type="button"
                    className="btn-galeria btn-galeria-primario"
                    onClick={() => onEditarPersonaje(p)}
                  >
                    Abrir Hoja
                  </button>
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
