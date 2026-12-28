import { useNavigate } from 'react-router-dom';
import { usePersonaje } from '../../hooks/usePersonaje';
import { InfoBasica } from '../../components/character/InfoBasica';
import { TrasfondoYDotes } from '../../components/character/TrasfondoYDotes';
import { SelectorRasgos } from '../../components/character/SelectorRasgos';
import { EstadisticasCombate } from '../../components/character/EstadisticasCombate';
import { GridAtributos } from '../../components/character/GridAtributos';
import { EquipoEInventario } from '../../components/character/EquipoEInventario';
import { RetratoSelector } from '../../components/character/RetratoSelector/RetratoSelector';
import '../../components/character/HojaControles.css';
import './HojaPersonaje.css';



export function HojaPersonaje({
  modo = 'crear',
  personajeInicial = null,
  hayCambiosSinGuardar,
  setHayCambiosSinGuardar,
  onNotificar,
}) {
  const navigate = useNavigate();

  const {
    personaje,
    guardando,
    puntosAtrDisponibles,
    obtenerSubatributoTotal,
    vidaTotal,
    manaTotal,
    textoPasivasAutomatico,
    actualizarPersonaje,
    cambiarNivel,
    sumarAtributo,
    restarAtributo,
    sumarSubatributo,
    restarSubatributo,
    manejarCambioRaza,
    manejarCambioTrasfondo,
    toggleDote,
    toggleRasgo,
    guardarPersonajeLocal,
    reiniciarHoja,
  } = usePersonaje({
    modo,
    personajeInicial,
    hayCambiosSinGuardar,
    setHayCambiosSinGuardar,
    onNotificar,
    onGuardadoExitoso: () => navigate('/personajes'),
  });


  return (
    <div className="hoja-personaje">
      <header className="header-hoja">
        <h1>HOJA DE PERSONAJE — SISTEMA IX</h1>
        <div className="acciones-header-hoja">
          <button
            type="button"
            className="btn-hoja btn-guardar-hoja"
            onClick={guardarPersonajeLocal}
            disabled={guardando}
          >
            {guardando ? 'Guardando...' : 'Guardar Personaje'}
          </button>
          <button type="button" className="btn-hoja btn-limpiar-hoja" onClick={reiniciarHoja}>
            Limpiar Hoja
          </button>
          <span className="estado-guardado">
            {hayCambiosSinGuardar ? '• Cambios sin guardar' : '✓ Todo guardado'}
          </span>
        </div>
      </header>

      <RetratoSelector
        imagen={personaje.imagen}
        nombre={personaje.nombre}
        onActualizar={actualizarPersonaje}
        onNotificar={onNotificar}
      />

      <InfoBasica
        nombre={personaje.nombre}
        raza={personaje.raza}
        clase={personaje.clase}
        nivel={personaje.nivel}
        onActualizar={actualizarPersonaje}
        onCambiarRaza={manejarCambioRaza}
        onCambiarNivel={cambiarNivel}
      />

      <TrasfondoYDotes
        raza={personaje.raza}
        trasfondo={personaje.trasfondo}
        dotesActivos={personaje.dotesActivos}
        onCambiarTrasfondo={manejarCambioTrasfondo}
        onToggleDote={toggleDote}
      />

      <div className="seccion-rasgos">
        <SelectorRasgos
          rasgosActivos={personaje.rasgosActivos}
          textoPasivas={textoPasivasAutomatico}
          onToggleRasgo={toggleRasgo}
        />

        <EstadisticasCombate vida={vidaTotal} mana={manaTotal} />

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
        />

        <EquipoEInventario
          personaje={personaje}
          onActualizar={actualizarPersonaje}
        />
      </div>
    </div>
  );
}
