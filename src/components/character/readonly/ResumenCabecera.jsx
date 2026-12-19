import { datosRazas, datosClases, datosTrasfondos } from '../../../data';
import './ResumenBloques.css';

export function ResumenCabecera({ personaje, estadisticasOverride = null }) {
  const raza = datosRazas[personaje.raza]?.nombre || personaje.raza || 'Sin raza';
  const clase = datosClases[personaje.clase]?.nombre || personaje.clase || 'Sin clase';
  const trasfondo =
    datosTrasfondos[personaje.trasfondo]?.nombre || personaje.trasfondo || '';
  const stats = {
    ...(personaje.estadisticasCalculadas || {}),
    ...(estadisticasOverride || {}),
  };

  return (
    <section className="dm-resumen-cabecera">
      <div className="retrato-circular-ix dm-retrato">
        {personaje.imagen ? (
          <img src={personaje.imagen} alt={personaje.nombre} />
        ) : (
          <span>{(personaje.nombre || '?').charAt(0).toUpperCase()}</span>
        )}
      </div>

      <div className="dm-cabecera-info">
        <h2>{personaje.nombre || 'Sin nombre'}</h2>
        <p className="dm-cabecera-meta">
          {raza} · {clase} · Nivel {personaje.nivel || 1}
          {trasfondo ? ` · ${trasfondo}` : ''}
        </p>

        <div className="dm-stats-fila">
          <span className="dm-stat-chip dm-stat-vida">
            Vida: <strong>{stats.vida ?? '-'}</strong>
          </span>
          <span className="dm-stat-chip dm-stat-mana">
            Maná: <strong>{stats.mana ?? '-'}</strong>
          </span>
          <span className="dm-stat-chip">
            CA: <strong>{stats.claseArmadura ?? 8}</strong>
          </span>
          <span className="dm-stat-chip">
            Mov: <strong>{stats.movimiento ?? '30m'}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}
