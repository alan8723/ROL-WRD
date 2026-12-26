import { TarjetaEnemigo } from '../TarjetaEnemigo/TarjetaEnemigo';
import './ListaEnemigosVisibles.css';

export function ListaEnemigosVisibles({ enemigos = [], turnoActivoId = null }) {
  return (
    <section className="lista-enemigos-visibles">
      <h2 className="sala-seccion-titulo">
        Enemigos en Mesa ({enemigos.length})
      </h2>

      {enemigos.length === 0 ? (
        <p className="enemigos-visibles-vacio">
          No hay enemigos revelados por el Director de Juego.
        </p>
      ) : (
        <div className="enemigos-visibles-scroll">
          {enemigos.map((enemigo) => (
            <TarjetaEnemigo
              key={enemigo.id}
              enemigo={enemigo}
              esTurnoActivo={turnoActivoId === `enm-${enemigo.id}`}
              soloLectura
            />
          ))}
        </div>
      )}
    </section>
  );
}
