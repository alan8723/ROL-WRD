import { useState } from 'react';
import {
  obtenerPlantillasBestiario,
  guardarPlantillaBestiario,
  eliminarPlantillaBestiario,
  crearInstanciaEnemigo,
} from '../../../../utils/bestiarioStorage';
import { FormEnemigoGenerico } from '../FormEnemigoGenerico';
import { TarjetaEnemigo } from '../TarjetaEnemigo';
import './Enemigos.css';

export function PanelEnemigos({
  enemigos,
  onCambiarEnemigos,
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
    onNotificar?.(`"${plantilla.nombre}" guardado en el Bestiario y añadido a la batalla.`, 'exito');
  };

  const borrarPlantilla = (plantilla) => {
    if (!window.confirm(`¿Eliminar "${plantilla.nombre}" del Bestiario?`)) return;
    setPlantillas(eliminarPlantillaBestiario(plantilla.id));
    onNotificar?.(`Plantilla "${plantilla.nombre}" eliminada del Bestiario.`, 'info');
  };

  const actualizarRecurso = (id, campo, valor) => {
    onCambiarEnemigos((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [campo]: valor } : e))
    );
  };

  const restaurarEnemigo = (id) => {
    onCambiarEnemigos((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, vidaActual: e.vidaMax, manaActual: e.manaMax } : e
      )
    );
  };

  const quitarEnemigo = (id) => {
    onCambiarEnemigos((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <section className="panel-enemigos">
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
            onNotificar?.(`Enemigo "${datos.nombre}" añadido a la batalla.`, 'info');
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

      {enemigos.length === 0 ? (
        <p className="enemigos-vacio">No hay enemigos activos en este encuentro.</p>
      ) : (
        <div className="enemigos-grid">
          {enemigos.map((enemigo) => (
            <TarjetaEnemigo
              key={enemigo.id}
              enemigo={enemigo}
              onCambiarRecurso={actualizarRecurso}
              onRestaurar={restaurarEnemigo}
              onEliminar={quitarEnemigo}
            />
          ))}
        </div>
      )}
    </section>
  );
}
