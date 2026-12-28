import { useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  obtenerMaximosPersonaje,
  construirObjetivoEdicion,
} from '../../utils/salaRecursos';
import { useSesionJugador } from '../../hooks/useSesionJugador';
import { TarjetaJugadorMesa } from '../../components/room/TarjetaJugadorMesa/TarjetaJugadorMesa';
import { DrawerRecursos } from '../../components/room/DrawerRecursos/DrawerRecursos';
import { TiradorDados } from '../../components/room/dice/TiradorDados/TiradorDados';
import { ListaEnemigosVisibles } from '../../components/room/enemies/ListaEnemigosVisibles/ListaEnemigosVisibles';
import { PanelTurnos } from '../../components/room/turns/PanelTurnos/PanelTurnos';
import './SalaJugador.css';

export function SalaJugador({ onNotificar }) {
  const { codigo } = useParams();
  const location = useLocation();
  const { usuario } = useAuth();
  const personajeIdInicial = location.state?.personajeId || null;

  const {
    sala,
    cargando,
    error,
    personaje,
    companeros,
    todosPersonajes,
    recursosJugadores,
    enemigosVisibles,
    combateVisible,
    tiradas,
    ajustarRecursoPropio,
    restaurarPropio,
    registrarTirada,
  } = useSesionJugador({
    codigo,
    userId: usuario?.id,
    personajeIdInicial,
    onNotificar,
  });

  const [editandoPropio, setEditandoPropio] = useState(false);

  if (cargando) {
    return (
      <div className="panel-ix sala-juego sala-jugador">
        <p className="sala-subtitulo">Cargando sala...</p>
      </div>
    );
  }

  if (error || !sala) {
    return (
      <div className="panel-ix sala-juego sala-jugador">
        <p className="sala-subtitulo">{error || 'Sala no encontrada.'}</p>
        <Link to="/salas" className="btn-ix btn-ix-primario" style={{ marginTop: 12 }}>
          Volver a Salas
        </Link>
      </div>
    );
  }

  const enemigosSeguros = enemigosVisibles.filter(
    (e) => e.visibleParaJugadores === true
  );

  const objetivoEdicion =
    editandoPropio && personaje
      ? construirObjetivoEdicion({
          seleccion: { tipo: 'jugador', id: personaje.id },
          personajesMesa: [personaje],
          recursosJugadores,
          enemigosActivos: [],
        })
      : null;

  const maxPersonaje = personaje ? obtenerMaximosPersonaje(personaje) : null;

  return (
    <div className="panel-ix sala-juego sala-jugador">
      <header className="cabecera-ix sala-header">
        <div>
          <span className="sala-badge-rol sala-badge-jugador">
            JUGADOR · {sala.codigo}
          </span>
          <h1>{sala.nombre}</h1>
          <p className="sala-subtitulo">
            Mesa Virtual — Tu aventurero, compañeros, enemigos revelados y tiradas
          </p>
        </div>

        <div className="sala-header-acciones">
          <Link to="/salas" className="btn-ix btn-ix-secundario">
            Volver a Salas
          </Link>
        </div>
      </header>

      <PanelTurnos
        estadoCombate={combateVisible}
        personajes={todosPersonajes}
        enemigos={enemigosSeguros}
        soloLectura
      />

      <div className="sala-layout">
        <div className="sala-columna-principal">
          <section className="sala-panel-grupo">
            <h2 className="sala-seccion-titulo">Tu Aventurero</h2>

            {!personaje ? (
              <div className="sala-vacia">
                <p>No estás sentado con un personaje en esta mesa.</p>
                <Link to="/salas" className="btn-ix btn-ix-primario">
                  Ir a Salas
                </Link>
              </div>
            ) : (
              <div className="sala-lista-personajes">
                <TarjetaJugadorMesa
                  personaje={personaje}
                  actual={recursosJugadores[personaje.id] || maxPersonaje}
                  maximos={maxPersonaje}
                  esTurnoActivo={combateVisible.turnoActivoId === `pj-${personaje.id}`}
                  onSeleccionar={() => setEditandoPropio(true)}
                />
              </div>
            )}
          </section>

          {companeros.length > 0 && (
            <section className="sala-panel-grupo sala-panel-companeros">
              <h2 className="sala-seccion-titulo">
                Compañeros en mesa ({companeros.length})
              </h2>
              <div className="sala-lista-personajes">
                {companeros.map((comp) => {
                  const pj = comp.personaje;
                  const max = obtenerMaximosPersonaje(pj);
                  return (
                    <TarjetaJugadorMesa
                      key={comp.id}
                      personaje={pj}
                      actual={recursosJugadores[pj.id] || max}
                      maximos={max}
                      puedeEditar={false}
                      esTurnoActivo={combateVisible.turnoActivoId === `pj-${pj.id}`}
                    />
                  );
                })}
              </div>
            </section>
          )}

          <ListaEnemigosVisibles
            enemigos={enemigosSeguros}
            turnoActivoId={combateVisible.turnoActivoId}
          />
        </div>

        <aside className="sala-panel-dados">
          <TiradorDados
            autorFijo={personaje?.nombre || 'Aventurero'}
            historial={tiradas}
            onRegistrarTirada={registrarTirada}
          />
        </aside>
      </div>

      <DrawerRecursos
        objetivo={objetivoEdicion}
        onAjustarRecurso={ajustarRecursoPropio}
        onRestaurar={restaurarPropio}
        onCerrar={() => setEditandoPropio(false)}
      />
    </div>
  );
}
