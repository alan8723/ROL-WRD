import { useState, useEffect } from 'react';
import { obtenerPersonajes } from '../utils/storage';
import { cargarSesionSala, guardarSesionSala } from '../utils/salaStorage';
import { TarjetaJugadorMesa } from '../components/room/TarjetaJugadorMesa';
import { TiradorDados } from '../components/room/dice/TiradorDados';
import { PanelEnemigos } from '../components/room/enemies/PanelEnemigos';
import { HojaResumenDM } from '../components/character/readonly/HojaResumenDM';
import './SalaJuego.css';

function obtenerMaximos(personaje) {
  return {
    vida: Math.max(0, Number(personaje.estadisticasCalculadas?.vida) || 0),
    mana: Math.max(0, Number(personaje.estadisticasCalculadas?.mana) || 0),
  };
}

function inicializarRecursos(personajes, guardados) {
  const resultado = {};
  personajes.forEach((p) => {
    const max = obtenerMaximos(p);
    const previo = guardados[p.id];
    resultado[p.id] = {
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
  return resultado;
}

export function SalaJuego({ onNavegar, onNotificar }) {
  const [personajes] = useState(() => obtenerPersonajes());
  const [sesionInicial] = useState(() => cargarSesionSala());
  const [recursosJugadores, setRecursosJugadores] = useState(() =>
    inicializarRecursos(personajes, sesionInicial.recursosJugadores)
  );
  const [enemigosActivos, setEnemigosActivos] = useState(
    () => sesionInicial.enemigosActivos
  );
  const [personajeResumen, setPersonajeResumen] = useState(null);

  useEffect(() => {
    guardarSesionSala({ recursosJugadores, enemigosActivos });
  }, [recursosJugadores, enemigosActivos]);

  const actualizarRecurso = (id, recurso, nuevoValor) => {
    setRecursosJugadores((prev) => ({
      ...prev,
      [id]: { ...prev[id], [recurso]: nuevoValor },
    }));
  };

  const restaurarPersonaje = (personaje) => {
    const max = obtenerMaximos(personaje);
    setRecursosJugadores((prev) => ({
      ...prev,
      [personaje.id]: { vida: max.vida, mana: max.mana },
    }));
  };

  const restaurarTodos = () => {
    const completo = {};
    personajes.forEach((p) => {
      const max = obtenerMaximos(p);
      completo[p.id] = { vida: max.vida, mana: max.mana };
    });
    setRecursosJugadores(completo);
  };

  return (
    <div className="panel-ix sala-juego">
      <header className="cabecera-ix sala-header">
        <div>
          <h1>SALA DE JUEGO</h1>
          <p className="sala-subtitulo">
            Mesa Virtual — Vista DM, enemigos y tiradas en vivo
          </p>
        </div>

        {personajes.length > 0 && (
          <button
            type="button"
            className="btn-ix btn-ix-secundario"
            onClick={restaurarTodos}
          >
            Restaurar Aventureros
          </button>
        )}
      </header>

      <div className="sala-layout">
        <div className="sala-columna-principal">
          <section className="sala-panel-grupo">
            <h2 className="sala-seccion-titulo">
              Aventureros ({personajes.length})
            </h2>

            {personajes.length === 0 ? (
              <div className="sala-vacia">
                <p>Aún no hay personajes guardados para añadir a la mesa.</p>
                <button
                  type="button"
                  className="btn-ix btn-ix-primario"
                  onClick={() => onNavegar?.('personaje')}
                >
                  Crear Personaje
                </button>
              </div>
            ) : (
              <div className="sala-lista-personajes">
                {personajes.map((p) => {
                  const max = obtenerMaximos(p);
                  return (
                    <TarjetaJugadorMesa
                      key={p.id}
                      personaje={p}
                      actual={recursosJugadores[p.id] || max}
                      maximos={max}
                      onCambiarRecurso={actualizarRecurso}
                      onVerResumen={setPersonajeResumen}
                      onDescanso={restaurarPersonaje}
                    />
                  );
                })}
              </div>
            )}
          </section>

          <PanelEnemigos
            enemigos={enemigosActivos}
            onCambiarEnemigos={setEnemigosActivos}
            onNotificar={onNotificar}
          />
        </div>

        <aside className="sala-panel-dados">
          <TiradorDados personajes={personajes} />
        </aside>
      </div>

      <HojaResumenDM
        personaje={personajeResumen}
        onCerrar={() => setPersonajeResumen(null)}
      />
    </div>
  );
}
