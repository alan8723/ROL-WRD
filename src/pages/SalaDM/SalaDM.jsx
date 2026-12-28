import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  obtenerMaximosPersonaje,
  construirObjetivoEdicion,
} from '../../utils/salaRecursos';
import { useSesionDM } from '../../hooks/useSesionDM';
import { TarjetaJugadorMesa } from '../../components/room/TarjetaJugadorMesa/TarjetaJugadorMesa';
import { DrawerRecursos } from '../../components/room/DrawerRecursos/DrawerRecursos';
import { TiradorDados } from '../../components/room/dice/TiradorDados/TiradorDados';
import { PanelEnemigos } from '../../components/room/enemies/PanelEnemigos/PanelEnemigos';
import { PanelTurnos } from '../../components/room/turns/PanelTurnos/PanelTurnos';
import { HojaResumenDM } from '../../components/character/readonly/HojaResumenDM';
import './SalaDM.css';

export function SalaDM({ onNotificar }) {
  const { codigo } = useParams();
  const { usuario } = useAuth();

  const {
    sala,
    cargando,
    error,
    personajes,
    recursosJugadores,
    enemigosActivos,
    tiradas,
    estadoCombate,
    setEstadoCombate,
    ajustarRecurso,
    restaurarObjetivo,
    restaurarTodos,
    agregarEnemigo,
    alternarVisibilidadEnemigo,
    eliminarEnemigo,
    registrarTirada,
    limpiarTiradas,
  } = useSesionDM({ codigo, userId: usuario?.id, onNotificar });

  const [seleccionEdicion, setSeleccionEdicion] = useState(null);
  const [personajeResumen, setPersonajeResumen] = useState(null);

  if (cargando) {
    return (
      <div className="panel-ix sala-juego sala-dm">
        <p className="sala-subtitulo">Cargando sala...</p>
      </div>
    );
  }

  if (error || !sala) {
    return (
      <div className="panel-ix sala-juego sala-dm">
        <p className="sala-subtitulo">{error || 'Sala no encontrada.'}</p>
        <Link to="/salas" className="btn-ix btn-ix-primario" style={{ marginTop: 12 }}>
          Volver a Salas
        </Link>
      </div>
    );
  }

  const turnoActivoId =
    estadoCombate.orden[estadoCombate.indice_activo]?.id || null;

  const objetivoEdicion = construirObjetivoEdicion({
    seleccion: seleccionEdicion,
    personajesMesa: personajes,
    recursosJugadores,
    enemigosActivos,
  });

  const abrirResumenDesdeDrawer = (personaje) => {
    setSeleccionEdicion(null);
    setPersonajeResumen(personaje);
  };

  return (
    <div className="panel-ix sala-juego sala-dm">
      <header className="cabecera-ix sala-header">
        <div>
          <span className="sala-badge-rol sala-badge-dm">
            DIRECTOR DE JUEGO · {sala.codigo}
          </span>
          <h1>{sala.nombre}</h1>
          <p className="sala-subtitulo">
            Mesa Virtual — Turnos, enemigos, visibilidad y tiradas en vivo
          </p>
        </div>

        <div className="sala-header-acciones">
          <Link to="/salas" className="btn-ix btn-ix-secundario">
            Volver a Salas
          </Link>
          {personajes.length > 0 && (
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

      <PanelTurnos
        estadoCombate={estadoCombate}
        personajes={personajes}
        enemigos={enemigosActivos}
        onCambiarEstado={setEstadoCombate}
      />

      <div className="sala-layout">
        <div className="sala-columna-principal">
          <section className="sala-panel-grupo">
            <h2 className="sala-seccion-titulo">
              Aventureros ({personajes.length})
            </h2>

            {personajes.length === 0 ? (
              <div className="sala-vacia">
                <p>Ningún aventurero se ha unido todavía con el código {sala.codigo}.</p>
              </div>
            ) : (
              <div className="sala-lista-personajes">
                {personajes.map((p) => {
                  const max = obtenerMaximosPersonaje(p);
                  return (
                    <TarjetaJugadorMesa
                      key={p.id}
                      personaje={p}
                      actual={recursosJugadores[p.id] || max}
                      maximos={max}
                      esTurnoActivo={turnoActivoId === `pj-${p.id}`}
                      onSeleccionar={(pj) =>
                        setSeleccionEdicion({ tipo: 'jugador', id: pj.id })
                      }
                    />
                  );
                })}
              </div>
            )}
          </section>

          <PanelEnemigos
            enemigos={enemigosActivos}
            turnoActivoId={turnoActivoId}
            onAgregarEnemigo={agregarEnemigo}
            onSeleccionarEnemigo={(enm) =>
              setSeleccionEdicion({ tipo: 'enemigo', id: enm.id })
            }
            onAlternarVisibilidad={alternarVisibilidadEnemigo}
            onEliminarEnemigo={eliminarEnemigo}
            onNotificar={onNotificar}
          />
        </div>

        <aside className="sala-panel-dados">
          <TiradorDados
            mostrarSelectorAutor
            personajes={personajes}
            historial={tiradas}
            onRegistrarTirada={registrarTirada}
            onLimpiarHistorial={limpiarTiradas}
          />
        </aside>
      </div>

      <DrawerRecursos
        objetivo={objetivoEdicion}
        onAjustarRecurso={ajustarRecurso}
        onRestaurar={restaurarObjetivo}
        onVerResumen={abrirResumenDesdeDrawer}
        onCerrar={() => setSeleccionEdicion(null)}
      />

      <HojaResumenDM
        personaje={personajeResumen}
        onCerrar={() => setPersonajeResumen(null)}
      />
    </div>
  );
}
