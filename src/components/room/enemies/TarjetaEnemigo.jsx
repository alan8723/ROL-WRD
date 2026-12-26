import { BarraRecurso } from '../BarraRecurso/BarraRecurso';

export function TarjetaEnemigo({
  enemigo,
  onCambiarRecurso,
  onRestaurar,
  onEliminar,
}) {
  const derrotado = enemigo.vidaActual <= 0;

  return (
    <article
      className={`tarjeta-ix tarjeta-enemigo ${derrotado ? 'enemigo-derrotado' : ''}`}
    >
      <div className="enemigo-cabecera">
        <div>
          <h3>{enemigo.nombre}</h3>
          <p className="enemigo-stats">
            CA: {enemigo.ca} · Mov: {enemigo.movimiento}
          </p>
        </div>
        {derrotado && <span className="badge-derrotado">Derrotado</span>}
      </div>

      <div className="enemigo-recursos">
        <BarraRecurso
          etiqueta="Vida"
          tipo="vida"
          actual={enemigo.vidaActual}
          maximo={enemigo.vidaMax}
          onCambiar={(valor) => onCambiarRecurso(enemigo.id, 'vidaActual', valor)}
        />
        {enemigo.manaMax > 0 && (
          <BarraRecurso
            etiqueta="Maná"
            tipo="mana"
            actual={enemigo.manaActual}
            maximo={enemigo.manaMax}
            onCambiar={(valor) => onCambiarRecurso(enemigo.id, 'manaActual', valor)}
          />
        )}
      </div>

      <div className="enemigo-acciones">
        <button
          type="button"
          className="btn-ix btn-ix-secundario btn-ix-sm"
          onClick={() => onRestaurar(enemigo.id)}
        >
          Restaurar
        </button>
        <button
          type="button"
          className="btn-ix btn-ix-peligro btn-ix-sm"
          onClick={() => onEliminar(enemigo.id)}
        >
          Quitar
        </button>
      </div>
    </article>
  );
}
