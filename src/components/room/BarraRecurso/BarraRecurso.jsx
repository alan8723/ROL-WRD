import './BarraRecurso.css';

export function BarraRecurso({
  etiqueta,
  actual,
  maximo,
  tipo = 'vida',
  compacta = false,
  mostrarEtiqueta = false,
  mostrarControles = false,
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
    <div
      className={`barra-recurso barra-recurso--${tipo} ${
        compacta ? 'barra-recurso--compacta' : ''
      }`}
    >
      {mostrarEtiqueta && (
        <span className="barra-recurso-etiqueta">{etiqueta}</span>
      )}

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
        <span className="barra-recurso-texto">
          {actualSeguro} / {maxSeguro}
        </span>
      </div>

      {mostrarControles && (
        <div className="barra-recurso-controles">
          {[-5, -1, 1, 5].map((delta) => (
            <button
              key={delta}
              type="button"
              className="btn-recurso"
              onClick={() => ajustar(delta)}
              disabled={delta < 0 ? actualSeguro <= 0 : actualSeguro >= maxSeguro}
              aria-label={`${delta < 0 ? 'Restar' : 'Sumar'} ${Math.abs(delta)} de ${etiqueta}`}
            >
              {delta > 0 ? `+${delta}` : delta}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
