import './ToastAviso.css';

export function ToastAviso({ mensaje, tipo = 'info', onCerrar }) {
  if (!mensaje) return null;

  return (
    <div className={`toast-aviso toast-${tipo}`} role="status">
      <span>{mensaje}</span>
      {onCerrar && (
        <button
          type="button"
          className="toast-cerrar"
          onClick={onCerrar}
          aria-label="Cerrar aviso"
        >
          ×
        </button>
      )}
    </div>
  );
}
