import { datosRazas, datosClases } from '../../data';
import { BarraRecurso } from './BarraRecurso/BarraRecurso';

export function TarjetaJugadorMesa({
  personaje,
  actual,
  maximos,
  onCambiarRecurso,
  onVerResumen,
  onDescanso,
}) {
  const raza = datosRazas[personaje.raza]?.nombre || personaje.raza || 'Sin raza';
  const clase = datosClases[personaje.clase]?.nombre || personaje.clase || 'Sin clase';
  const ca = personaje.estadisticasCalculadas?.claseArmadura ?? '-';
  const mov = personaje.estadisticasCalculadas?.movimiento ?? '-';

  return (
    <article className="tarjeta-ix sala-tarjeta-pj">
      <div className="sala-pj-cabecera">
        <div className="retrato-circular-ix">
          {personaje.imagen ? (
            <img src={personaje.imagen} alt={personaje.nombre} />
          ) : (
            <span>{(personaje.nombre || '?').charAt(0).toUpperCase()}</span>
          )}
        </div>
        <div className="sala-pj-info">
          <h3>{personaje.nombre}</h3>
          <p className="sala-pj-meta">
            {raza} · {clase} · Nivel {personaje.nivel}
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
          maximo={maximos.vida}
          onCambiar={(val) => onCambiarRecurso(personaje.id, 'vida', val)}
        />
        <BarraRecurso
          etiqueta="Maná"
          tipo="mana"
          actual={actual.mana}
          maximo={maximos.mana}
          onCambiar={(val) => onCambiarRecurso(personaje.id, 'mana', val)}
        />
      </div>

      <div className="sala-pj-acciones">
        <button
          type="button"
          className="btn-ix btn-ix-primario btn-ix-sm"
          onClick={() => onVerResumen(personaje)}
        >
          Ver Resumen
        </button>
        <button
          type="button"
          className="btn-ix btn-ix-secundario btn-ix-sm"
          onClick={() => onDescanso(personaje)}
        >
          Descanso
        </button>
      </div>
    </article>
  );
}
