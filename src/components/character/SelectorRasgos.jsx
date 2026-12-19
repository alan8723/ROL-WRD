import { datosRasgos } from '../../data';

export function SelectorRasgos({ rasgosActivos, textoPasivas, onToggleRasgo }) {
  return (
    <>
      <h3>Rasgos Seleccionados ({rasgosActivos.length}/5)</h3>
      <div className="lista-checkboxes">
        {Object.entries(datosRasgos).map(([idRasgo, datos]) => (
          <label key={idRasgo} className="rasgo-label" title={datos.efecto}>
            <input
              type="checkbox"
              checked={rasgosActivos.includes(idRasgo)}
              onChange={() => onToggleRasgo(idRasgo)}
            />
            <span className="rasgo-texto">{datos.nombre}</span>
          </label>
        ))}
      </div>

      <div className="seccion-pasivas">
        <label>Efectos Pasivos, Dotes y Habilidades:</label>
        <textarea
          rows={5}
          readOnly
          value={textoPasivas}
          placeholder="Aquí aparecerán automáticamente las habilidades de tu raza, dote y rasgos..."
        />
      </div>
    </>
  );
}
