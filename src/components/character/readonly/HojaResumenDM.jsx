import { useEffect } from 'react';
import { ResumenCabecera } from './ResumenCabecera';
import { ResumenAtributos } from './ResumenAtributos';
import { ResumenPasivas } from './ResumenPasivas';
import { ResumenEquipoNotas } from './ResumenEquipoNotas';
import './HojaResumenDM.css';

export function HojaResumenDM({ personaje, onCerrar }) {
  useEffect(() => {
    if (!personaje) return;
    const manejarTecla = (e) => {
      if (e.key === 'Escape') onCerrar?.();
    };
    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [personaje, onCerrar]);

  if (!personaje) return null;

  return (
    <div
      className="dm-drawer-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Resumen de ${personaje.nombre}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar?.();
      }}
    >
      <aside className="dm-drawer-panel">
        <header className="dm-drawer-header">
          <span className="dm-badge-solo-lectura">Vista DM · Solo lectura</span>
          <button
            type="button"
            className="btn-ix btn-ix-secundario btn-ix-sm"
            onClick={onCerrar}
          >
            Cerrar
          </button>
        </header>

        <div className="dm-drawer-contenido">
          <ResumenCabecera personaje={personaje} />
          <ResumenAtributos personaje={personaje} />
          <ResumenPasivas personaje={personaje} />
          <ResumenEquipoNotas personaje={personaje} />
        </div>
      </aside>
    </div>
  );
}
