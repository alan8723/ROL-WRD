import './BarraRecurso.css';

export function BarraRecurso({
  etiqueta,
  actual,
  maximo,
  tipo = 'vida',
  onCambiar,
}) {
  const maxSeguro = Math.max(0, Number(maximo) || 0);
  const actualSeguro = Math.max(0, Math.min(maxSeguro, Number(actual) || 0));
  const porcentaje = maxSeguro > 0 ? (actualSeguro / maxSeguro) * 100 : 0;

  const ajustar = (delta) => {
    const nuevoValor = Math.max(0, Math.min(maxSeguro, actualSeguro + delta));
    onCambiar?.(nuevoValor);
  };

  return (
    <div className={`barra-recurso barra-recurso--${tipo}`}>
      <div className="barra-recurso-cabecera">
        <span className="barra-recurso-etiqueta">{etiqueta}</span>
        <span className="barra-recurso-valor">
          {actualSeguro} / {maxSeguro}
        </span>
      </div>

      <div
        className="barra-recurso-pista"
        role="progressbar"
        aria-label={etiqueta}
        aria-valuenow={actualSeguro}
        aria-valuemin={0}
        aria-valuemax={maxSeguro}
      >
        <div
          className="barra-recurso-relleno"
          style={{ width: `${porcentaje}%` }}
        />
      </div>

      <div className="barra-recurso-controles">
        <button
          type="button"
          className="btn-recurso"
          onClick={() => ajustar(-5)}
          disabled={actualSeguro <= 0}
          aria-label={`Restar 5 de ${etiqueta}`}
        >
          -5
        </button>
        <button
          type="button"
          className="btn-recurso"
          onClick={() => ajustar(-1)}
          disabled={actualSeguro <= 0}
          aria-label={`Restar 1 de ${etiqueta}`}
        >
          -1
        </button>
        <button
          type="button"
          className="btn-recurso"
          onClick={() => ajustar(1)}
          disabled={actualSeguro >= maxSeguro}
          aria-label={`Sumar 1 de ${etiqueta}`}
        >
          +1
        </button>
        <button
          type="button"
          className="btn-recurso"
          onClick={() => ajustar(5)}
          disabled={actualSeguro >= maxSeguro}
          aria-label={`Sumar 5 de ${etiqueta}`}
        >
          +5
        </button>
      </div>
    </div>
  );
}
