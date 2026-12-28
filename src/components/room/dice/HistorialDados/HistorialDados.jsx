import { formatearFormula } from '../../../../utils/dados';
import './HistorialDados.css';

function formatearDesglose(tirada) {
  const lista = `[${tirada.valores.join(', ')}]`;
  if (!tirada.modificador) {
    return `${lista} = ${tirada.total}`;
  }
  const signo = tirada.modificador > 0 ? '+' : '-';
  return `${lista} ${signo} ${Math.abs(tirada.modificador)} = ${tirada.total}`;
}

export function HistorialDados({ historial, onLimpiar }) {
  return (
    <div className="tirador-historial">
      <div className="historial-cabecera">
        <h3>Últimas tiradas ({historial.length})</h3>
        {historial.length > 0 && onLimpiar && (
          <button
            type="button"
            className="btn-ix btn-ix-secundario btn-ix-sm"
            onClick={onLimpiar}
          >
            Limpiar
          </button>
        )}
      </div>

      {historial.length === 0 ? (
        <p className="historial-vacio">Sin tiradas en esta sesión.</p>
      ) : (
        <ul className="historial-lista">
          {historial.map((t) => {
            const clase = t.esCritico
              ? 'item-critico'
              : t.esPifia
                ? 'item-pifia'
                : t.esMixto
                  ? 'item-mixto'
                  : '';

            return (
              <li key={t.id} className={`historial-item ${clase}`}>
                <div className="historial-item-top">
                  <span className="historial-lanzador">
                    {t.lanzador} · {formatearFormula(t)}
                  </span>
                  <span className="historial-hora">{t.hora}</span>
                </div>
                <div className="historial-item-desglose">
                  <span>{formatearDesglose(t)}</span>
                  {t.esCritico && <strong className="badge-critico">Crítico</strong>}
                  {t.esPifia && <strong className="badge-pifia">Pifia</strong>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
