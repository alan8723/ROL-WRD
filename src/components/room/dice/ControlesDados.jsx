import {
  DADOS_DISPONIBLES,
  MIN_CANTIDAD_DADOS,
  MAX_CANTIDAD_DADOS,
} from '../../../utils/dados';

export function ControlesDados({
  caras,
  onCambiarCaras,
  cantidad,
  onCambiarCantidad,
  modificador,
  onCambiarModificador,
  lanzador,
  onCambiarLanzador,
  mostrarSelectorAutor = false,
  personajes = [],
  tirando,
  onLanzar,
}) {
  return (
    <div className="controles-dados">
      <div className="dados-selector-grid" role="group" aria-label="Tipo de dado">
        {DADOS_DISPONIBLES.map((valor) => (
          <button
            key={valor}
            type="button"
            className={`btn-tipo-dado ${caras === valor ? 'activo' : ''}`}
            onClick={() => onCambiarCaras(valor)}
            disabled={tirando}
          >
            d{valor}
          </button>
        ))}
      </div>

      <div className="dados-campos-fila">
        <label className="dados-campo">
          <span>Cantidad</span>
          <input
            className="input-ix"
            type="number"
            min={MIN_CANTIDAD_DADOS}
            max={MAX_CANTIDAD_DADOS}
            value={cantidad}
            disabled={tirando}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              const acotado = Number.isNaN(val)
                ? MIN_CANTIDAD_DADOS
                : Math.max(MIN_CANTIDAD_DADOS, Math.min(MAX_CANTIDAD_DADOS, val));
              onCambiarCantidad(acotado);
            }}
          />
        </label>

        <label className="dados-campo">
          <span>Modificador</span>
          <input
            className="input-ix"
            type="number"
            value={modificador}
            disabled={tirando}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              onCambiarModificador(Number.isNaN(val) ? 0 : val);
            }}
          />
        </label>
      </div>

      {mostrarSelectorAutor && (
        <label className="dados-campo">
          <span>Quién tira</span>
          <select
            className="input-ix"
            value={lanzador}
            disabled={tirando}
            onChange={(e) => onCambiarLanzador(e.target.value)}
          >
            <option value="DM">DM</option>
            {personajes.map((p) => (
              <option key={p.id} value={p.nombre}>
                {p.nombre}
              </option>
            ))}
          </select>
        </label>
      )}

      <button
        type="button"
        className="btn-ix btn-ix-primario btn-lanzar-dados"
        onClick={onLanzar}
        disabled={tirando}
      >
        {tirando ? 'Tirando...' : `Lanzar ${cantidad}d${caras}`}
      </button>
    </div>
  );
}
