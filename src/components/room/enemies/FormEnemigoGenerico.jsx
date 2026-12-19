import { useState } from 'react';

const FORM_INICIAL = {
  nombre: '',
  vidaMax: 10,
  manaMax: 0,
  ca: 8,
  movimiento: '30m',
};

export function FormEnemigoGenerico({ onAgregarBatalla, onGuardarEnBestiario, onNotificar }) {
  const [form, setForm] = useState(FORM_INICIAL);

  const actualizar = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  };

  const construirDatos = () => {
    const nombre = form.nombre.trim();
    if (!nombre) {
      onNotificar?.('Ingresa un nombre para el enemigo.', 'error');
      return null;
    }
    return {
      nombre,
      vidaMax: Math.max(1, parseInt(form.vidaMax, 10) || 1),
      manaMax: Math.max(0, parseInt(form.manaMax, 10) || 0),
      ca: Math.max(0, parseInt(form.ca, 10) || 0),
      movimiento: form.movimiento.trim() || '30m',
    };
  };

  const soloBatalla = (e) => {
    e.preventDefault();
    const datos = construirDatos();
    if (!datos) return;
    onAgregarBatalla(datos);
    setForm(FORM_INICIAL);
  };

  const guardarYAgregar = () => {
    const datos = construirDatos();
    if (!datos) return;
    onGuardarEnBestiario(datos);
    setForm(FORM_INICIAL);
  };

  return (
    <form className="tarjeta-ix form-enemigo" onSubmit={soloBatalla}>
      <h3>Enemigo genérico rápido</h3>

      <div className="form-enemigo-grid">
        <label className="form-enemigo-nombre">
          <span>Nombre</span>
          <input
            className="input-ix"
            type="text"
            placeholder="Ej: Lobo, Bandido..."
            value={form.nombre}
            onChange={(e) => actualizar('nombre', e.target.value)}
          />
        </label>

        <label>
          <span>Vida máx.</span>
          <input
            className="input-ix"
            type="number"
            min="1"
            value={form.vidaMax}
            onChange={(e) => actualizar('vidaMax', e.target.value)}
          />
        </label>

        <label>
          <span>Maná máx.</span>
          <input
            className="input-ix"
            type="number"
            min="0"
            value={form.manaMax}
            onChange={(e) => actualizar('manaMax', e.target.value)}
          />
        </label>

        <label>
          <span>CA</span>
          <input
            className="input-ix"
            type="number"
            min="0"
            value={form.ca}
            onChange={(e) => actualizar('ca', e.target.value)}
          />
        </label>

        <label>
          <span>Movimiento</span>
          <input
            className="input-ix"
            type="text"
            value={form.movimiento}
            onChange={(e) => actualizar('movimiento', e.target.value)}
          />
        </label>
      </div>

      <div className="form-enemigo-acciones">
        <button type="submit" className="btn-ix btn-ix-secundario btn-ix-sm">
          Solo agregar a esta batalla
        </button>
        <button
          type="button"
          className="btn-ix btn-ix-primario btn-ix-sm"
          onClick={guardarYAgregar}
        >
          Guardar también en mi Bestiario
        </button>
      </div>
    </form>
  );
}
