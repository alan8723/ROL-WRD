import { datosRazas, datosDotes, datosRasgos } from '../../../data';
import './ResumenBloques.css';

export function ResumenPasivas({ personaje }) {
  const infoRaza = datosRazas[personaje.raza];
  const dotes = (personaje.dotesActivos || [])
    .map((id) => datosDotes[id])
    .filter(Boolean);
  const rasgos = (personaje.rasgosActivos || [])
    .map((id) => datosRasgos[id])
    .filter(Boolean);

  const sinDatos = !infoRaza && dotes.length === 0 && rasgos.length === 0;

  return (
    <section className="dm-resumen-bloque">
      <h3>Pasivas, Dote y Rasgos</h3>

      {sinDatos ? (
        <p className="dm-texto-vacio">Sin pasivas ni rasgos registrados.</p>
      ) : (
        <div className="dm-pasivas-contenido">
          {infoRaza && (
            <div className="dm-pasiva-item">
              <h4>Raza: {infoRaza.nombre}</h4>
              <p>
                <strong>Tamaño:</strong> {infoRaza.detalles?.tamano || '-'} ·{' '}
                <strong>Idiomas:</strong> {infoRaza.idiomas || '-'}
              </p>
              <p>
                <strong>Habilidad:</strong> {infoRaza.habilidad}
              </p>
            </div>
          )}

          {dotes.length > 0 && (
            <div className="dm-pasiva-item">
              <h4>Dote de Raza</h4>
              <ul>
                {dotes.map((dote) => (
                  <li key={dote.nombre}>
                    <strong>{dote.nombre}:</strong> {dote.efecto}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {rasgos.length > 0 && (
            <div className="dm-pasiva-item">
              <h4>Rasgos ({rasgos.length})</h4>
              <ul>
                {rasgos.map((rasgo) => (
                  <li key={rasgo.nombre}>
                    <strong>{rasgo.nombre}:</strong> {rasgo.efecto || 'Sin descripción'}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
