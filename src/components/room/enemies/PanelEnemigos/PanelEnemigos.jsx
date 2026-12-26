import { useState } from 'react';
import {
  obtenerPlantillasBestiario,
  guardarPlantillaBestiario,
  eliminarPlantillaBestiario,
  crearInstanciaEnemigo,
} from '../../../../utils/bestiarioStorage';
import { FormEnemigoGenerico } from '../FormEnemigoGenerico';
import { TarjetaEnemigo } from '../TarjetaEnemigo/TarjetaEnemigo';
import './PanelEnemigos.css';

export function PanelEnemigos({
  enemigos,
  turnoActivoId = null,
  onCambiarEnemigos,
  onSeleccionarEnemigo,
  onAlternarVisibilidad,
  onEnemigoEliminado,
  onNotificar,
}) {
  const [plantillas, setPlantillas] = useState(() => obtenerPlantillasBestiario());
  const [mostrarForm, setMostrarForm] = useState(false);

  const agregarInstancia = (plantilla) => {
    onCambiarEnemigos((prev) => [...prev, crearInstanciaEnemigo(plantilla, prev)]);
  };

  const guardarYAgregar = (datos) => {
    const { plantilla, lista } = guardarPlantillaBestiario(datos);
    setPlantillas(lista);
    agregarInstancia(plantilla);
    onNotificar?.(
      `"${plantilla.nombre}" guardado en el Bestiario y añadido a la batalla.`,
      'exito'
    );
  };

  const borrarPlantilla = (plantilla) => {
    if (!window.confirm(`¿Eliminar "${plantilla.nombre}" del Bestiario?`)) return;
    setPlantillas(eliminarPlantillaBestiario(plantilla.id));
    onNotificar?.(`Plantilla "${plantilla.nombre}" eliminada del Bestiario.`, 'info');
  };

  const quitarEnemigo = (id) => {
    onCambiarEnemigos((prev) => prev.filter((e) => e.id !== id));
    onEnemigoEliminado?.(id);
  };

  return (
    <section className="panel-enemigos">
      <div className="panel-enemigos-controles">
        <div className="panel-enemigos-header">
          <h2 className="sala-seccion-titulo">Enemigos en Mesa ({enemigos.length})</h2>
          <button
            type="button"
            className="btn-ix btn-ix-primario btn-ix-sm"
            onClick={() => setMostrarForm((v) => !v)}
          >
            {mostrarForm ? 'Ocultar formulario' : '+ Crear enemigo'}
          </button>
        </div>

        {mostrarForm && (
          <FormEnemigoGenerico
            onAgregarBatalla={(datos) => {
              agregarInstancia(datos);
              onNotificar?.(`Enemigo "${datos.nombre}" añadido a la batalla (oculto).`, 'info');
            }}
            onGuardarEnBestiario={guardarYAgregar}
            onNotificar={onNotificar}
          />
        )}

        {plantillas.length > 0 && (
          <div className="bestiario-barra">
            <span className="bestiario-label">Bestiario guardado:</span>
            <div className="bestiario-chips">
              {plantillas.map((pl) => (
                <div key={pl.id} className="bestiario-chip">
                  <button
                    type="button"
                    className="bestiario-chip-add"
                    onClick={() => agregarInstancia(pl)}
                    title={`Agregar instancia de ${pl.nombre}`}
                  >
                    + {pl.nombre} (PV {pl.vidaMax})
                  </button>
                  <button
                    type="button"
                    className="bestiario-chip-del"
                    onClick={() => borrarPlantilla(pl)}
                    aria-label={`Eliminar ${pl.nombre} del bestiario`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {enemigos.length === 0 ? (
        <p className="enemigos-vacio">No hay enemigos activos en este encuentro.</p>
      ) : (
        <div className="enemigos-lista-scroll">
          {enemigos.map((enemigo) => (
            <TarjetaEnemigo
              key={enemigo.id}
              enemigo={enemigo}
              esTurnoActivo={turnoActivoId === `enm-${enemigo.id}`}
              onSeleccionar={onSeleccionarEnemigo}
              onAlternarVisibilidad={onAlternarVisibilidad}
              onEliminar={quitarEnemigo}
            />
          ))}
        </div>
      )}
    </section>
  );
}
