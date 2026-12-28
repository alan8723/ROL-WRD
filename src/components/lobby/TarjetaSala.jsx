export function TarjetaSala({ sala, onEntrarDM, onEntrarJugador, onEliminar }) {
  const cantidadJugadores =
    typeof sala.cantidadJugadores === 'number'
      ? sala.cantidadJugadores
      : sala.participantes?.length || 0;

  return (
    <article className="tarjeta-ix sala-card">
      <div className="sala-card-top">
        <div>
          <span className="sala-codigo">{sala.codigo}</span>
          <h3>{sala.nombre}</h3>
        </div>
        <span className="sala-estado">{sala.estado}</span>
      </div>

      <p className="sala-meta">
        {cantidadJugadores}{' '}
        {cantidadJugadores === 1 ? 'aventurero sentado' : 'aventureros sentados'}
      </p>

      <div className="sala-card-acciones">
        {onEntrarDM && (
          <button
            type="button"
            className="btn-ix btn-ix-primario btn-ix-sm"
            onClick={() => onEntrarDM(sala)}
          >
            Entrar como DM
          </button>
        )}
        {onEntrarJugador && (
          <button
            type="button"
            className="btn-ix btn-ix-secundario btn-ix-sm"
            onClick={() => onEntrarJugador(sala)}
          >
            Entrar como Jugador
          </button>
        )}
        {onEliminar && (
          <button
            type="button"
            className="btn-ix btn-ix-peligro btn-ix-sm"
            onClick={() => onEliminar(sala)}
          >
            Eliminar
          </button>
        )}
      </div>
    </article>
  );
}
