import { useState, useEffect } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { obtenerPersonajes } from '../../utils/storage';
import { obtenerSalaPorCodigo, cargarSesionSala, guardarSesionSala } from '../../utils/salaStorage';
import { TarjetaJugadorMesa } from '../../components/room/TarjetaJugadorMesa';
import { TiradorDados } from '../../components/room/dice/TiradorDados/TiradorDados';
import { PanelEnemigos } from '../../components/room/enemies/PanelEnemigos/PanelEnemigos';
import { HojaResumenDM } from '../../components/character/readonly/HojaResumenDM';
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

export function SalaJuego({ onNotificar }) {
  const { codigo } = useParams();
  const location = useLocation();
  const sala = obtenerSalaPorCodigo(codigo);
  const rol = location.state?.rol === 'jugador' ? 'jugador' : 'dm';
  const esDM = rol === 'dm';
  const personajeIdJugador = location.state?.personajeId || null;

  const [todosPersonajes] = useState(() => obtenerPersonajes());
  const personajesMesa = esDM
    ? todosPersonajes
    : todosPersonajes.filter((p) => p.id === personajeIdJugador);

  const personajeJugador = !esDM ? personajesMesa[0] || null : null;

  const [sesionInicial] = useState(() => cargarSesionSala(codigo));
  const [recursosJugadores, setRecursosJugadores] = useState(() =>
    inicializarRecursos(todosPersonajes, sesionInicial.recursosJugadores)
  );
  const [enemigosActivos, setEnemigosActivos] = useState(
    () => sesionInicial.enemigosActivos
  );
  const [personajeResumen, setPersonajeResumen] = useState(null);

  useEffect(() => {
    guardarSesionSala(codigo, { recursosJugadores, enemigosActivos });
  }, [codigo, recursosJugadores, enemigosActivos]);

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
    personajesMesa.forEach((p) => {
      const max = obtenerMaximos(p);
      completo[p.id] = { vida: max.vida, mana: max.mana };
    });
    setRecursosJugadores((prev) => ({ ...prev, ...completo }));
  };

  return (
    <div className="panel-ix sala-juego">
      <header className="cabecera-ix sala-header">
        <div>
          <span className="sala-badge-rol">
            {esDM ? 'DIRECTOR DE JUEGO' : 'JUGADOR'} · {codigo?.toUpperCase()}
          </span>
          <h1>{sala?.nombre || 'SALA DE JUEGO'}</h1>
          <p className="sala-subtitulo">
            {esDM
              ? 'Mesa Virtual — Vista DM, enemigos y tiradas en vivo'
              : 'Mesa Virtual — Estado de tu aventurero y tiradas'}
          </p>
        </div>

        <div className="sala-header-acciones">
          <Link to="/salas" className="btn-ix btn-ix-secundario">
            Volver a Salas
          </Link>
          {esDM && personajesMesa.length > 0 && (
            <button
              type="button"
              className="btn-ix btn-ix-secundario"
              onClick={restaurarTodos}
            >
              Restaurar Aventureros
            </button>
          )}
        </div>
      </header>

      <div className="sala-layout">
        <div className="sala-columna-principal">
          <section className="sala-panel-grupo">
            <h2 className="sala-seccion-titulo">
              {esDM ? `Aventureros (${personajesMesa.length})` : 'Tu Aventurero'}
            </h2>

            {personajesMesa.length === 0 ? (
              <div className="sala-vacia">
                <p>Aún no hay personajes asignados en esta mesa.</p>
                <Link to="/salas" className="btn-ix btn-ix-primario">
                  Ir a Salas
                </Link>
              </div>
            ) : (
              <div className="sala-lista-personajes">
                {personajesMesa.map((p) => {
                  const max = obtenerMaximos(p);
                  return (
                    <TarjetaJugadorMesa
                      key={p.id}
                      personaje={p}
                      actual={recursosJugadores[p.id] || max}
                      maximos={max}
                      onCambiarRecurso={actualizarRecurso}
                      onVerResumen={esDM ? setPersonajeResumen : undefined}
                      onDescanso={restaurarPersonaje}
                    />
                  );
                })}
              </div>
            )}
          </section>

          {esDM && (
            <PanelEnemigos
              enemigos={enemigosActivos}
              onCambiarEnemigos={setEnemigosActivos}
              onNotificar={onNotificar}
            />
          )}
        </div>

        <aside className="sala-panel-dados">
          <TiradorDados
            esDM={esDM}
            nombreJugador={personajeJugador?.nombre || 'Aventurero'}
            personajes={personajesMesa}
          />
        </aside>
      </div>

      {esDM && (
        <HojaResumenDM
          personaje={personajeResumen}
          onCerrar={() => setPersonajeResumen(null)}
        />
      )}
    </div>
  );
}
