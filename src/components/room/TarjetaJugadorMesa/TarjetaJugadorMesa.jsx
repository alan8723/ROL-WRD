import { datosRazas, datosClases } from '../../../data';
import { BarraRecurso } from '../BarraRecurso/BarraRecurso';
import './TarjetaJugadorMesa.css';

export function TarjetaJugadorMesa({
  personaje,
  actual,
  maximos,
  puedeEditar = true,
  esTurnoActivo = false,
  onSeleccionar,
}) {
  const raza = datosRazas[personaje.raza]?.nombre || personaje.raza || 'Sin raza';
  const clase = datosClases[personaje.clase]?.nombre || personaje.clase || 'Sin clase';
  const ca = personaje.estadisticasCalculadas?.claseArmadura ?? '-';
  const mov = personaje.estadisticasCalculadas?.movimiento ?? '-';
  const nivel = personaje.nivel || 1;
  const sinVida = actual.vida <= 0;

  const abrirEditor = () => {
    if (puedeEditar) onSeleccionar?.(personaje);
  };

  const manejarTecla = (e) => {
    if (!puedeEditar) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      abrirEditor();
    }
  };

  return (
    <article
      className={[
        'tarjeta-ix',
        'pj-mesa-card',
        puedeEditar ? 'pj-mesa-card--editable' : '',
        esTurnoActivo ? 'pj-mesa-card--turno' : '',
        sinVida ? 'pj-mesa-card--caido' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      role={puedeEditar ? 'button' : undefined}
      tabIndex={puedeEditar ? 0 : undefined}
      aria-label={
        puedeEditar
          ? `Editar recursos de ${personaje.nombre || 'aventurero'}`
          : undefined
      }
      onClick={abrirEditor}
      onKeyDown={manejarTecla}
    >
      <div className="pj-retrato-wrap">
        <div className="retrato-circular-ix pj-retrato-circular">
          {personaje.imagen ? (
            <img src={personaje.imagen} alt={personaje.nombre} />
          ) : (
            <span>{(personaje.nombre || '?').charAt(0).toUpperCase()}</span>
          )}
        </div>
        <span className="pj-badge-nivel" title={`Nivel ${nivel}`}>
          {nivel}
        </span>
      </div>

      <div className="pj-mesa-cuerpo">
        <div className="pj-mesa-cabecera">
          <div className="pj-mesa-identidad">
            <h3>{personaje.nombre}</h3>
            <p className="pj-mesa-meta">
              {raza} · {clase}
            </p>
          </div>
          <div className="pj-mesa-chips">
            <span className="pj-chip">CA {ca}</span>
            <span className="pj-chip">Mov {mov}</span>
          </div>
        </div>

        <div className="pj-mesa-barras">
          <BarraRecurso
            etiqueta="Vida"
            tipo="vida"
            compacta
            actual={actual.vida}
            maximo={maximos.vida}
          />
          <BarraRecurso
            etiqueta="Maná"
            tipo="mana"
            compacta
            actual={actual.mana}
            maximo={maximos.mana}
          />
        </div>
      </div>
    </article>
  );
}
