import { datosRazas, datosDotes, datosTrasfondos } from '../../data';

export function TrasfondoYDotes({
  raza,
  trasfondo,
  dotesActivos,
  onCambiarTrasfondo,
  onToggleDote,
}) {
  const dotesDisponibles = raza ? datosRazas[raza]?.dotesPermitidos || [] : [];

  return (
    <div className="grid-trasfondo">
      <div className="campo">
        <label>TRASFONDO</label>
        <select value={trasfondo} onChange={(e) => onCambiarTrasfondo(e.target.value)}>
          <option value="">Selecciona...</option>
          {Object.entries(datosTrasfondos).map(([id, item]) => (
            <option key={id} value={id}>
              {item.nombre}
            </option>
          ))}
        </select>
        {trasfondo && datosTrasfondos[trasfondo] && (
          <p className="descripcion-trasfondo-box">
            {datosTrasfondos[trasfondo].descripcion}
          </p>
        )}
      </div>

      <div className="campo">
        <label>DOTE DE RAZA (Máx. 1)</label>
        <div className="lista-checkboxes">
          {dotesDisponibles.length === 0 ? (
            <span style={{ color: '#8c5a35', fontSize: '0.9rem' }}>
              Selecciona una raza primero...
            </span>
          ) : (
            dotesDisponibles.map((idDote) => {
              const infoDote = datosDotes[idDote];
              if (!infoDote) return null;
              return (
                <label key={idDote} className="rasgo-label" title={infoDote.efecto}>
                  <input
                    type="checkbox"
                    checked={dotesActivos.includes(idDote)}
                    onChange={() => onToggleDote(idDote)}
                  />
                  <span className="rasgo-texto">{infoDote.nombre}</span>
                </label>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
