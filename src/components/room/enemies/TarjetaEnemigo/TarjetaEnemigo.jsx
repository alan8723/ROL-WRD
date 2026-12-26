import { BarraRecurso } from '../../BarraRecurso/BarraRecurso';
import './TarjetaEnemigo.css';

export function TarjetaEnemigo({
  enemigo,
  esTurnoActivo = false,
  soloLectura = false,
  onSeleccionar,
  onAlternarVisibilidad,
  onEliminar,
}) {
  const derrotado = enemigo.vidaActual <= 0;
  const visible = Boolean(enemigo.visibleParaJugadores);
  const editable = !soloLectura;

  const contenido = (
    <>
      <div className="enemigo-fila-top">
        <div className="enemigo-identidad">
          <span className="enemigo-nombre">{enemigo.nombre}</span>
          {derrotado && <span className="badge-derrotado">KO</span>}
        </div>
        <div className="enemigo-chips">
          <span className="enemigo-chip">CA {enemigo.ca}</span>
          <span className="enemigo-chip">Mov {enemigo.movimiento}</span>
        </div>
      </div>

      <div className="enemigo-barras">
        <BarraRecurso
          etiqueta={`Vida de ${enemigo.nombre}`}
          tipo="vida"
          compacta
          actual={enemigo.vidaActual}
          maximo={enemigo.vidaMax}
        />
        {enemigo.manaMax > 0 && (
          <BarraRecurso
            etiqueta={`Maná de ${enemigo.nombre}`}
            tipo="mana"
            compacta
            actual={enemigo.manaActual}
            maximo={enemigo.manaMax}
          />
        )}
      </div>
    </>
  );

  return (
    <article
      className={[
        'enemigo-fila',
        derrotado ? 'enemigo-derrotado' : '',
        esTurnoActivo ? 'enemigo-fila--turno' : '',
        editable && !visible ? 'enemigo-fila--oculto' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {editable ? (
        <button
          type="button"
          className="enemigo-fila-principal enemigo-fila-principal--editable"
          onClick={() => onSeleccionar?.(enemigo)}
          aria-label={`Editar recursos de ${enemigo.nombre}`}
        >
          {contenido}
        </button>
      ) : (
        <div className="enemigo-fila-principal">{contenido}</div>
      )}

      {editable && onAlternarVisibilidad && (
        <button
          type="button"
          className={`enemigo-btn-vis ${visible ? 'enemigo-btn-vis--activo' : ''}`}
          onClick={() => onAlternarVisibilidad(enemigo.id)}
          title={visible ? 'Visible para jugadores (clic para ocultar)' : 'Oculto para jugadores (clic para revelar)'}
          aria-label={visible ? `Ocultar ${enemigo.nombre} a jugadores` : `Revelar ${enemigo.nombre} a jugadores`}
          aria-pressed={visible}
        >
          {visible ? 'Visible' : 'Oculto'}
        </button>
      )}

      {editable && onEliminar && (
        <button
          type="button"
          className="enemigo-btn-quitar"
          onClick={() => onEliminar(enemigo.id)}
          title={`Quitar ${enemigo.nombre}`}
          aria-label={`Quitar ${enemigo.nombre} de la mesa`}
        >
          ×
        </button>
      )}
    </article>
  );
}
