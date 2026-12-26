export function ItemTurno({
  item,
  indice,
  total,
  esActivo,
  esDerrotado,
  soloLectura = false,
  arrastrando,
  sobre,
  onCambiarIniciativa,
  onMover,
  onQuitar,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}) {
  const inicial = (item.nombre || '?').charAt(0).toUpperCase();
  const esEnemigo = item.tipo === 'enemigo';

  const editable = !soloLectura;

  return (
    <li
      className={[
        'turno-item',
        esEnemigo ? 'turno-item--enemigo' : 'turno-item--jugador',
        esActivo ? 'turno-item--activo' : '',
        esDerrotado ? 'turno-item--derrotado' : '',
        arrastrando ? 'turno-item--arrastrando' : '',
        sobre ? 'turno-item--sobre' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      draggable={editable}
      onDragStart={() => editable && onDragStart?.(indice)}
      onDragOver={(e) => {
        if (!editable) return;
        e.preventDefault();
        onDragOver?.(indice);
      }}
      onDrop={(e) => {
        if (!editable) return;
        e.preventDefault();
        onDrop?.(indice);
      }}
      onDragEnd={onDragEnd}
    >
      <div className="turno-item-top">
        <div
          className={`turno-avatar ${
            esEnemigo ? 'turno-avatar--enemigo' : ''
          }`}
        >
          {item.imagen ? (
            <img src={item.imagen} alt={item.nombre} />
          ) : (
            <span>{inicial}</span>
          )}
        </div>

        <div className="turno-info">
          <span className="turno-nombre" title={item.nombre}>
            {item.nombre}
          </span>
          <div className="turno-meta">
            {esActivo && <span className="turno-badge-activo">Activo</span>}
            {esDerrotado && <span className="turno-badge-ko">KO</span>}
            {soloLectura && (
              <span className="turno-ini-texto">Ini {item.iniciativa}</span>
            )}
          </div>
        </div>
      </div>

      {editable && (
        <div className="turno-item-controles">
          <label className="turno-ini-label" title="Iniciativa">
            <span>Ini</span>
            <input
              type="number"
              className="turno-ini-input"
              value={item.iniciativa}
              onChange={(e) => onCambiarIniciativa?.(item.id, e.target.value)}
              aria-label={`Iniciativa de ${item.nombre}`}
            />
          </label>
          <div className="turno-item-btns">
            <button
              type="button"
              className="turno-btn-mini"
              disabled={indice === 0}
              onClick={() => onMover?.(indice, indice - 1)}
              aria-label={`Mover ${item.nombre} antes`}
              title="Subir turno"
            >
              ‹
            </button>
            <button
              type="button"
              className="turno-btn-mini"
              disabled={indice >= total - 1}
              onClick={() => onMover?.(indice, indice + 1)}
              aria-label={`Mover ${item.nombre} después`}
              title="Bajar turno"
            >
              ›
            </button>
            <button
              type="button"
              className="turno-btn-mini turno-btn-mini--peligro"
              onClick={() => onQuitar?.(item.id)}
              aria-label={`Saltar o quitar a ${item.nombre}`}
              title="Saltar / Quitar"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
