import { hijosDe, NOMBRES_ATRIBUTOS, NOMBRES_SUBATRIBUTOS } from '../../data';

export function GridAtributos({
  atributos,
  subatributos,
  reservas,
  puntosAtrDisponibles,
  obtenerSubatributoTotal,
  onSumarAtributo,
  onRestarAtributo,
  onSumarSubatributo,
  onRestarSubatributo,
  atributosMinimos = { fisico: 1, capacidad: 1, constitucion: 1 },
  subatributosMinimos = {
    fuerza: 0,
    destreza: 0,
    carisma: 0,
    sabiduria: 0,
    resistencia: 0,
    canalizacion: 0,
  },
}) {
  return (
    <div className="grid-atributos">
      <div className="header-atributos">
        <label>ATRIBUTOS PRINCIPALES</label>
        <div style={{ fontSize: '0.85rem', color: '#5a3a22' }}>
          Puntos disponibles: <strong>{puntosAtrDisponibles}</strong>
        </div>
      </div>
      <div className="header-atributos">
        <label>SUBATRIBUTOS VINCULADOS (Máx. 10)</label>
      </div>

      {Object.entries(hijosDe).map(([padre, hijos]) => (
        <div key={padre} style={{ display: 'contents' }}>
          <div className="campo-atributo">
            <div>
              <label>{NOMBRES_ATRIBUTOS[padre]}</label>
              <div style={{ fontSize: '0.8rem', color: '#664d3c' }}>
                Reserva subatributos: <strong>{reservas[padre]}</strong>
              </div>
            </div>
            <div className="controles-puntos">
              <button
                type="button"
                className="btn-punto"
                onClick={() => onRestarAtributo(padre)}
                disabled={atributos[padre] <= (atributosMinimos[padre] ?? 1)}
              >
                -
              </button>
              <span className="valor-atributo">{atributos[padre]}</span>
              <button
                type="button"
                className="btn-punto"
                onClick={() => onSumarAtributo(padre)}
                disabled={puntosAtrDisponibles <= 0 || atributos[padre] >= 10}
              >
                +
              </button>
            </div>
          </div>

          <div className="campo-subatributo">
            {hijos.map((hijo) => {
              const totalHijo = obtenerSubatributoTotal(hijo);
              return (
                <div key={hijo} className="sub-item">
                  <label>{NOMBRES_SUBATRIBUTOS[hijo]}:</label>
                  <div className="controles-puntos">
                    <button
                      type="button"
                      className="btn-punto"
                      onClick={() => onRestarSubatributo(hijo, padre)}
                      disabled={subatributos[hijo] <= (subatributosMinimos[hijo] ?? 0)}
                    >
                      -
                    </button>
                    <span className="valor-atributo">{totalHijo}</span>
                    <button
                      type="button"
                      className="btn-punto"
                      onClick={() => onSumarSubatributo(hijo, padre)}
                      disabled={reservas[padre] <= 0 || totalHijo >= 10}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
