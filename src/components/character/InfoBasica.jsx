import { datosRazas, datosClases } from '../../data';

export function InfoBasica({
  nombre,
  raza,
  clase,
  nivel,
  onActualizar,
  onCambiarRaza,
  onCambiarNivel,
}) {
  return (
    <div className="grid-basico">
      <div className="campo">
        <label>NOMBRE</label>
        <input
          type="text"
          placeholder="Nombre del personaje"
          value={nombre}
          onChange={(e) => onActualizar({ nombre: e.target.value })}
        />
      </div>

      <div className="campo">
        <label>RAZA</label>
        <select value={raza} onChange={(e) => onCambiarRaza(e.target.value)}>
          <option value="">Selecciona...</option>
          {Object.entries(datosRazas).map(([id, item]) => (
            <option key={id} value={id}>
              {item.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label>CLASE</label>
        <select value={clase} onChange={(e) => onActualizar({ clase: e.target.value })}>
          <option value="">Selecciona...</option>
          {Object.entries(datosClases).map(([id, item]) => (
            <option key={id} value={id}>
              {item.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label>NIVEL</label>
        <div className="controles-puntos">
          <button
            type="button"
            className="btn-punto"
            onClick={() => onCambiarNivel(-1)}
            disabled={nivel <= 1}
          >
            -
          </button>
          <span className="valor-atributo">{nivel}</span>
          <button
            type="button"
            className="btn-punto"
            onClick={() => onCambiarNivel(1)}
            disabled={nivel >= 20}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
