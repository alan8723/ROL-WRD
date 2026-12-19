import { useState, useEffect } from 'react';
import { datosRazas, datosClases } from '../data';
import { obtenerPersonajes } from '../utils/storage';
import { BarraRecurso } from '../components/room/BarraRecurso';
import { TiradorDados } from '../components/room/TiradorDados';
import './SalaJuego.css';

const SESSION_KEY_SALA = 'sistema_ix_sala_estado_vivo';

function obtenerMaximos(personaje) {
  return {
    vida: Math.max(0, Number(personaje.estadisticasCalculadas?.vida) || 0),
    mana: Math.max(0, Number(personaje.estadisticasCalculadas?.mana) || 0),
  };
}

function inicializarEstadoVivo(personajes) {
  let guardado = {};
  try {
    const raw = sessionStorage.getItem(SESSION_KEY_SALA);
    guardado = raw ? JSON.parse(raw) : {};
  } catch {
    guardado = {};
  }

  const estado = {};
  personajes.forEach((p) => {
    const max = obtenerMaximos(p);
    const previo = guardado[p.id];
    estado[p.id] = {
      vida:
        previo && typeof previo.vida === 'number'
          ? Math.max(0, Math.min(max.vida, previo.vida))
          : max.vida,
      mana:
        previo && typeof previo.mana === 'number'
          ? Math.max(0, Math.min(max.mana, previo.mana))
          : max.mana,
    };
  });
  return estado;
}

export function SalaJuego({ onNavegar, onAbrirPersonaje }) {
  const [personajes] = useState(() => obtenerPersonajes());
  const [estadoVivo, setEstadoVivo] = useState(() =>
    inicializarEstadoVivo(personajes)
  );

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY_SALA, JSON.stringify(estadoVivo));
    } catch {
      // Si sessionStorage no está disponible, el estado sigue viviendo en memoria
    }
  }, [estadoVivo]);

  const actualizarRecurso = (id, recurso, nuevoValor) => {
    setEstadoVivo((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [recurso]: nuevoValor,
      },
    }));
  };

  const restaurarPersonaje = (personaje) => {
    const max = obtenerMaximos(personaje);
    setEstadoVivo((prev) => ({
      ...prev,
      [personaje.id]: { vida: max.vida, mana: max.mana },
    }));
  };

  const restaurarTodos = () => {
    const estadoCompleto = {};
    personajes.forEach((p) => {
      const max = obtenerMaximos(p);
      estadoCompleto[p.id] = { vida: max.vida, mana: max.mana };
    });
    setEstadoVivo(estadoCompleto);
  };

  return (
    <div className="sala-juego">
      <header className="sala-header">
        <div>
          <h1>SALA DE JUEGO</h1>
          <p className="sala-subtitulo">
            Mesa Virtual — Control en vivo de recursos y tiradas
          </p>
        </div>

        {personajes.length > 0 && (
          <button
            type="button"
            className="btn-sala btn-sala-secundario"
            onClick={restaurarTodos}
          >
            Restaurar Todos
          </button>
        )}
      </header>

      <div className="sala-layout">
        <section className="sala-panel-grupo">
          <h2 className="sala-seccion-titulo">
            Aventureros ({personajes.length})
          </h2>

          {personajes.length === 0 ? (
            <div className="sala-vacia">
              <p>Aún no hay personajes guardados para añadir a la mesa.</p>
              <button
                type="button"
                className="btn-sala btn-sala-primario"
                onClick={() => onNavegar?.('personaje')}
              >
                Crear Personaje
              </button>
            </div>
          ) : (
            <div className="sala-lista-personajes">
              {personajes.map((p) => {
                const max = obtenerMaximos(p);
                const actual = estadoVivo[p.id] || max;
                const nombreRaza = datosRazas[p.raza]?.nombre || p.raza || 'Sin raza';
                const nombreClase =
                  datosClases[p.clase]?.nombre || p.clase || 'Sin clase';
                const ca = p.estadisticasCalculadas?.claseArmadura ?? '-';
                const mov = p.estadisticasCalculadas?.movimiento ?? '-';

                return (
                  <article key={p.id} className="sala-tarjeta-pj">
                    <div className="sala-pj-cabecera">
                      <div className="sala-pj-retrato">
                        {p.imagen ? (
                          <img src={p.imagen} alt={p.nombre} />
                        ) : (
                          <span>{(p.nombre || '?').charAt(0).toUpperCase()}</span>
                        )}
                      </div>

                      <div className="sala-pj-info">
                        <h3>{p.nombre}</h3>
                        <p className="sala-pj-meta">
                          {nombreRaza} · {nombreClase} · Nivel {p.nivel}
                        </p>
                        <div className="sala-pj-extra">
                          <span>CA: {ca}</span>
                          <span>Mov: {mov}</span>
                        </div>
                      </div>
                    </div>

                    <div className="sala-pj-recursos">
                      <BarraRecurso
                        etiqueta="Vida"
                        tipo="vida"
                        actual={actual.vida}
                        maximo={max.vida}
                        onCambiar={(valor) =>
                          actualizarRecurso(p.id, 'vida', valor)
                        }
                      />
                      <BarraRecurso
                        etiqueta="Maná"
                        tipo="mana"
                        actual={actual.mana}
                        maximo={max.mana}
                        onCambiar={(valor) =>
                          actualizarRecurso(p.id, 'mana', valor)
                        }
                      />
                    </div>

                    <div className="sala-pj-acciones">
                      <button
                        type="button"
                        className="btn-sala btn-sala-primario"
                        onClick={() => onAbrirPersonaje?.(p)}
                      >
                        Abrir Ficha
                      </button>
                      <button
                        type="button"
                        className="btn-sala btn-sala-secundario"
                        onClick={() => restaurarPersonaje(p)}
                      >
                        Descanso
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <aside className="sala-panel-dados">
          <TiradorDados />
        </aside>
      </div>
    </div>
  );
}
