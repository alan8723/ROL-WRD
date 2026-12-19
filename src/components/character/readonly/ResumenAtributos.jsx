import { hijosDe, NOMBRES_ATRIBUTOS, NOMBRES_SUBATRIBUTOS } from '../../../data';
import {
  calcularBonosRasgos,
  calcularSubatributoTotal,
} from '../../../utils/calculosPersonaje';

export function ResumenAtributos({ personaje }) {
  const bonosRasgos = calcularBonosRasgos(personaje.rasgosActivos || []);
  const subFinales = personaje.estadisticasCalculadas?.subatributosFinales;

  const obtenerSubValor = (sub) => {
    if (subFinales && typeof subFinales[sub] === 'number') {
      return subFinales[sub];
    }
    return calcularSubatributoTotal(sub, personaje, bonosRasgos);
  };

  return (
    <section className="dm-resumen-bloque">
      <h3>Atributos y Subatributos</h3>
      <div className="dm-atributos-grid">
        {Object.entries(hijosDe).map(([atr, hijos]) => (
          <div key={atr} className="dm-atributo-grupo">
            <div className="dm-atributo-titulo">
              <span>{NOMBRES_ATRIBUTOS[atr]}</span>
              <strong>{personaje.atributos?.[atr] ?? 1}</strong>
            </div>
            <ul className="dm-subatributos-lista">
              {hijos.map((sub) => (
                <li key={sub}>
                  <span>{NOMBRES_SUBATRIBUTOS[sub]}</span>
                  <strong>{obtenerSubValor(sub)}</strong>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
