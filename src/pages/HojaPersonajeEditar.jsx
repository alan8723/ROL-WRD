import { usePersonaje } from '../hooks/usePersonaje';
import { ResumenCabecera } from '../components/character/readonly/ResumenCabecera';
import { ResumenPasivas } from '../components/character/readonly/ResumenPasivas';
import { GridAtributos } from '../components/character/GridAtributos';
import { EquipoEInventario } from '../components/character/EquipoEInventario';
import '../components/character/HojaControles.css';
import './HojaPersonaje.css';
import './HojaPersonajeEditar.css';

export function HojaPersonajeEditar({
  personajeInicial,
  hayCambiosSinGuardar,
  setHayCambiosSinGuardar,
  onNotificar,
  onVolver,
}) {
  const {
    personaje,
    atributosMinimos,
    subatributosMinimos,
    puntosAtrDisponibles,
    obtenerSubatributoTotal,
    vidaTotal,
    manaTotal,
    actualizarPersonaje,
    cambiarNivel,
    sumarAtributo,
    restarAtributo,
    sumarSubatributo,
    restarSubatributo,
    guardarPersonajeLocal,
  } = usePersonaje({
    modo: 'editar',
    personajeInicial,
    hayCambiosSinGuardar,
    setHayCambiosSinGuardar,
    onNotificar,
  });

  return (
    <div className="hoja-personaje">
      <header className="header-hoja">
        <h1>PROGRESO DE PERSONAJE</h1>
        <div className="acciones-header-hoja">
          <button
            type="button"
            className="btn-ix btn-ix-primario"
            onClick={guardarPersonajeLocal}
          >
            Guardar Cambios
          </button>
          {onVolver && (
            <button
              type="button"
              className="btn-ix btn-ix-secundario"
              onClick={onVolver}
            >
              Volver a Mis Personajes
            </button>
          )}
          <span className="estado-guardado">
            {hayCambiosSinGuardar ? '• Cambios sin guardar' : '✓ Todo guardado'}
          </span>
        </div>
      </header>

      <ResumenCabecera
        personaje={personaje}
        estadisticasOverride={{ vida: vidaTotal, mana: manaTotal }}
      />

      <ResumenPasivas personaje={personaje} />

      <section className="control-nivel-editar">
        <div>
          <span className="control-nivel-label">NIVEL ACTUAL</span>
          <p className="control-nivel-ayuda">
            Sube de nivel para ganar puntos de atributo y subatributo. Los puntos ya confirmados no pueden bajarse.
          </p>
        </div>
        <div className="controles-puntos">
          <span className="valor-atributo control-nivel-valor">{personaje.nivel}</span>
          <button
            type="button"
            className="btn-punto"
            onClick={() => cambiarNivel(1)}
            disabled={personaje.nivel >= 20}
            aria-label="Subir un nivel"
          >
            +
          </button>
        </div>
      </section>

      <GridAtributos
        atributos={personaje.atributos}
        subatributos={personaje.subatributos}
        reservas={personaje.reservas}
        puntosAtrDisponibles={puntosAtrDisponibles}
        obtenerSubatributoTotal={obtenerSubatributoTotal}
        onSumarAtributo={sumarAtributo}
        onRestarAtributo={restarAtributo}
        onSumarSubatributo={sumarSubatributo}
        onRestarSubatributo={restarSubatributo}
        atributosMinimos={atributosMinimos}
        subatributosMinimos={subatributosMinimos}
      />

      <EquipoEInventario
        personaje={personaje}
        onActualizar={actualizarPersonaje}
      />
    </div>
  );
}
