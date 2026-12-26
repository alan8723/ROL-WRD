import { useEffect } from 'react';
import { ControlRecursoRapido } from './ControlRecursoRapido';
import './DrawerRecursos.css';

export function DrawerRecursos({
  objetivo,
  onAjustarRecurso,
  onRestaurar,
  onVerResumen,
  onCerrar,
}) {
  useEffect(() => {
    if (!objetivo) return;
    const manejarTecla = (e) => {
      if (e.key === 'Escape') onCerrar?.();
    };
    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [objetivo, onCerrar]);

  if (!objetivo) return null;

  const esJugador = objetivo.tipo === 'jugador';
  const mostrarMana = esJugador || objetivo.manaMax > 0;

  return (
    <div
      className="drawer-recursos-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Editar recursos de ${objetivo.nombre}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar?.();
      }}
    >
      <aside className="drawer-recursos-panel">
        <header className="drawer-recursos-header">
          <div className="drawer-recursos-titulo">
            <span
              className={`drawer-recursos-badge ${
                esJugador ? '' : 'drawer-recursos-badge--enemigo'
              }`}
            >
              {esJugador ? 'Aventurero' : 'Enemigo'}
            </span>
            <h2>{objetivo.nombre}</h2>
            <p className="drawer-recursos-sub">{objetivo.subtitulo}</p>
          </div>
          <button
            type="button"
            className="btn-ix btn-ix-secundario btn-ix-sm"
            onClick={onCerrar}
          >
            Cerrar
          </button>
        </header>

        <div className="drawer-recursos-body">
          <ControlRecursoRapido
            key={`${objetivo.tipo}-${objetivo.id}-vida`}
            etiqueta="Vida"
            tipo="vida"
            actual={objetivo.vida}
            maximo={objetivo.vidaMax}
            onCambiar={(valor) =>
              onAjustarRecurso?.(objetivo.tipo, objetivo.id, 'vida', valor)
            }
          />

          {mostrarMana && (
            <ControlRecursoRapido
              key={`${objetivo.tipo}-${objetivo.id}-mana`}
              etiqueta="Maná"
              tipo="mana"
              actual={objetivo.mana}
              maximo={objetivo.manaMax}
              onCambiar={(valor) =>
                onAjustarRecurso?.(objetivo.tipo, objetivo.id, 'mana', valor)
              }
            />
          )}

          <div className="drawer-recursos-acciones">
            <button
              type="button"
              className="btn-ix btn-ix-secundario"
              onClick={() => onRestaurar?.(objetivo.tipo, objetivo.id)}
            >
              Descanso / Restaurar
            </button>

            {esJugador && onVerResumen && (
              <button
                type="button"
                className="btn-ix btn-ix-primario"
                onClick={() => onVerResumen(objetivo.personaje)}
              >
                Abrir Hoja Resumen (DM)
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
