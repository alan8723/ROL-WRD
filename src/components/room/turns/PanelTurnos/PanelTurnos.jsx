import { useState } from 'react';
import {
  cargarParticipantesEnTurnos,
  ordenarTurnosPorIniciativa,
  moverTurno,
  avanzarTurno,
  quitarTurno,
  actualizarIniciativa,
  limpiarCombate,
} from '../../../../utils/combate';
import { ItemTurno } from './ItemTurno';
import './PanelTurnos.css';

export function PanelTurnos({
  estadoCombate,
  personajes = [],
  enemigos = [],
  soloLectura = false,
  onCambiarEstado,
}) {
  const [indiceArrastre, setIndiceArrastre] = useState(null);
  const [indiceSobre, setIndiceSobre] = useState(null);

  const { ronda, indice_activo: indiceActivo, orden } = estadoCombate;
  if (soloLectura && orden.length === 0) return null;

  const enemigosCaidos = new Set(
    enemigos.filter((e) => e.vidaActual <= 0).map((e) => e.id)
  );

  const cargar = () => {
    onCambiarEstado((prev) =>
      cargarParticipantesEnTurnos(prev, personajes, enemigos)
    );
  };

  const ordenar = () => {
    onCambiarEstado((prev) => ordenarTurnosPorIniciativa(prev));
  };

  const siguiente = () => {
    onCambiarEstado((prev) => avanzarTurno(prev));
  };

  const limpiar = () => {
    if (orden.length === 0) return;
    if (!window.confirm('¿Limpiar el orden de turnos y reiniciar la ronda?')) return;
    onCambiarEstado(limpiarCombate());
  };

  const finalizarArrastre = () => {
    setIndiceArrastre(null);
    setIndiceSobre(null);
  };

  const soltarEn = (destino) => {
    if (indiceArrastre !== null && indiceArrastre !== destino) {
      onCambiarEstado((prev) => moverTurno(prev, indiceArrastre, destino));
    }
    finalizarArrastre();
  };

  return (
    <section className="panel-turnos" aria-label="Orden de turnos">
      <div className="panel-turnos-header">
        <div className="panel-turnos-titulo">
          <h2>Iniciativa y Turnos</h2>
          <span className="turnos-ronda-badge">Ronda {ronda}</span>
        </div>

        {!soloLectura && (
          <div className="panel-turnos-acciones">
            <button
              type="button"
              className="btn-ix btn-ix-secundario btn-ix-sm"
              onClick={cargar}
            >
              Cargar a turnos
            </button>
            <button
              type="button"
              className="btn-ix btn-ix-secundario btn-ix-sm"
              onClick={ordenar}
              disabled={orden.length < 2}
            >
              Ordenar
            </button>
            <button
              type="button"
              className="btn-ix btn-ix-primario btn-ix-sm"
              onClick={siguiente}
              disabled={orden.length === 0}
            >
              Siguiente turno
            </button>
            <button
              type="button"
              className="btn-ix btn-ix-peligro btn-ix-sm"
              onClick={limpiar}
              disabled={orden.length === 0}
            >
              Limpiar
            </button>
          </div>
        )}
      </div>

      {orden.length === 0 ? (
        <p className="turnos-vacio">
          Sin combate activo. Pulsa &quot;Cargar a turnos&quot; para añadir aventureros y enemigos.
        </p>
      ) : (
        <ol className="turnos-lista">
          {orden.map((item, idx) => (
            <ItemTurno
              key={item.id}
              item={item}
              indice={idx}
              total={orden.length}
              esActivo={idx === indiceActivo}
              esDerrotado={
                item.tipo === 'enemigo' && enemigosCaidos.has(item.entidadId)
              }
              soloLectura={soloLectura}
              arrastrando={indiceArrastre === idx}
              sobre={indiceSobre === idx && indiceArrastre !== idx}
              onCambiarIniciativa={(id, val) =>
                onCambiarEstado((prev) => actualizarIniciativa(prev, id, val))
              }
              onMover={(origen, destino) =>
                onCambiarEstado((prev) => moverTurno(prev, origen, destino))
              }
              onQuitar={(id) => onCambiarEstado((prev) => quitarTurno(prev, id))}
              onDragStart={setIndiceArrastre}
              onDragOver={setIndiceSobre}
              onDrop={soltarEn}
              onDragEnd={finalizarArrastre}
            />
          ))}
        </ol>
      )}
    </section>
  );
}
