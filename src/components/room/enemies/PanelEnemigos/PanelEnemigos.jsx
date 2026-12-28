import { useState, useEffect } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import {
  obtenerBestiarioUsuario,
  crearPlantillaBestiario,
  eliminarPlantillaBestiarioDB,
} from '../../../../service/bestiarioService';
import { construirDatosEnemigoSala } from '../../../../utils/enemigos';
import { FormEnemigoGenerico } from '../FormEnemigoGenerico';
import { TarjetaEnemigo } from '../TarjetaEnemigo/TarjetaEnemigo';
import './PanelEnemigos.css';

export function PanelEnemigos({
  enemigos,
  turnoActivoId = null,
  onAgregarEnemigo,
  onSeleccionarEnemigo,
  onAlternarVisibilidad,
  onEliminarEnemigo,
  onNotificar,
}) {
  const { usuario } = useAuth();
  const [plantillas, setPlantillas] = useState([]);
  const [cargandoBestiario, setCargandoBestiario] = useState(Boolean(usuario?.id));
  const [mostrarForm, setMostrarForm] = useState(false);

  useEffect(() => {
    if (!usuario?.id) return;
    let activo = true;

    const cargar = async () => {
      setCargandoBestiario(true);
      try {
        const lista = await obtenerBestiarioUsuario(usuario.id);
        if (activo) setPlantillas(lista);
      } catch (err) {
        console.error('Error al cargar bestiario:', err);
        if (activo) onNotificar?.(err.message || 'No se pudo cargar el bestiario.', 'error');
      } finally {
        if (activo) setCargandoBestiario(false);
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, [usuario?.id, onNotificar]);

  const agregarInstancia = async (plantilla) => {
    const datos = construirDatosEnemigoSala(
      { ...plantilla, visibleParaJugadores: false },
      enemigos
    );
    await onAgregarEnemigo?.(datos);
  };

  const guardarYAgregar = async (datos) => {
    if (!usuario?.id) return;
    try {
      const plantilla = await crearPlantillaBestiario(datos, usuario.id);
      setPlantillas((prev) => [...prev, plantilla]);
      await agregarInstancia(plantilla);
      onNotificar?.(
        `"${plantilla.nombre}" guardado en el Bestiario y añadido a la batalla.`,
        'exito'
      );
    } catch (err) {
      console.error('Error al guardar en bestiario:', err);
      onNotificar?.(err.message || 'No se pudo guardar en el bestiario.', 'error');
    }
  };

  const borrarPlantilla = async (plantilla) => {
    if (!window.confirm(`¿Eliminar "${plantilla.nombre}" del Bestiario?`)) return;
    try {
      await eliminarPlantillaBestiarioDB(plantilla.id);
      setPlantillas((prev) => prev.filter((p) => p.id !== plantilla.id));
      onNotificar?.(`Plantilla "${plantilla.nombre}" eliminada del Bestiario.`, 'info');
    } catch (err) {
      console.error('Error al eliminar del bestiario:', err);
      onNotificar?.(err.message || 'No se pudo eliminar del bestiario.', 'error');
    }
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
            onAgregarBatalla={async (datos) => {
              await agregarInstancia(datos);
              onNotificar?.(
                `Enemigo "${datos.nombre}" añadido a la batalla (oculto).`,
                'info'
              );
            }}
            onGuardarEnBestiario={guardarYAgregar}
            onNotificar={onNotificar}
          />
        )}

        {!cargandoBestiario && plantillas.length > 0 && (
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
              onEliminar={onEliminarEnemigo}
            />
          ))}
        </div>
      )}
    </section>
  );
}
