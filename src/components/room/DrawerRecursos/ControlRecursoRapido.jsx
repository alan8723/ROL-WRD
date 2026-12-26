import { useState } from 'react';
import { BarraRecurso } from '../BarraRecurso/BarraRecurso';

export function ControlRecursoRapido({
  etiqueta,
  tipo,
  actual,
  maximo,
  onCambiar,
}) {
  const [deltaTexto, setDeltaTexto] = useState('');
  const maxSeguro = Math.max(0, Number(maximo) || 0);
  const actualSeguro = Math.max(0, Math.min(maxSeguro, Number(actual) || 0));

  const aplicarDelta = (e) => {
    e.preventDefault();
    const delta = parseInt(deltaTexto, 10);
    if (!Number.isFinite(delta) || delta === 0) return;
    const nuevoValor = Math.max(0, Math.min(maxSeguro, actualSeguro + delta));
    onCambiar?.(nuevoValor);
    setDeltaTexto('');
  };

  return (
    <section className="drawer-recurso-bloque">
      <BarraRecurso
        etiqueta={etiqueta}
        tipo={tipo}
        actual={actualSeguro}
        maximo={maxSeguro}
        mostrarEtiqueta
        mostrarControles
        onCambiar={onCambiar}
      />

      <form className="drawer-recurso-form" onSubmit={aplicarDelta}>
        <label className="drawer-delta-label">
          <span>Ajuste directo (+/-)</span>
          <input
            className="input-ix drawer-delta-input"
            type="number"
            step="1"
            inputMode="numeric"
            placeholder="Ej: -17 o +10"
            value={deltaTexto}
            onChange={(e) => setDeltaTexto(e.target.value)}
            aria-label={`Ajuste numérico directo para ${etiqueta}`}
          />
        </label>
        <button
          type="submit"
          className="btn-ix btn-ix-secundario btn-ix-sm"
          disabled={deltaTexto.trim() === '' || parseInt(deltaTexto, 10) === 0}
        >
          Aplicar
        </button>
      </form>
    </section>
  );
}
