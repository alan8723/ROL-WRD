import { useEffect } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { obtenerPersonajePorId } from '../../utils/storage';
import { usePersonaje } from '../../hooks/usePersonaje';
import { ResumenCabecera } from '../../components/character/readonly/ResumenCabecera';
import { ResumenPasivas } from '../../components/character/readonly/ResumenPasivas';
import { GridAtributos } from '../../components/character/GridAtributos';
import { EquipoEInventario } from '../../components/character/EquipoEInventario';
import '../../components/character/HojaControles.css';
import '../HojaPersonaje/HojaPersonaje.css';
import './HojaPersonajeEditar.css';

function EditorPersonaje({
  personajeInicial,
  hayCambiosSinGuardar,
  setHayCambiosSinGuardar,
  onNotificar,
}) {
  const navigate = useNavigate();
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

  const volverAMisPersonajes = () => {
    if (hayCambiosSinGuardar) {
      const confirmar = window.confirm(
        'Tienes cambios sin guardar en tu Hoja de Personaje. Si sales ahora podrías perderlos. ¿Deseas continuar?'
      );
      if (!confirmar) return;
      setHayCambiosSinGuardar(false);
    }
    navigate('/personajes');
  };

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
          <button
            type="button"
            className="btn-ix btn-ix-secundario"
            onClick={volverAMisPersonajes}
          >
            Volver a Mis Personajes
          </button>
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

export function HojaPersonajeEditar({
  hayCambiosSinGuardar,
  setHayCambiosSinGuardar,
  onNotificar,
}) {
  const { id } = useParams();
  const personajeInicial = id ? obtenerPersonajePorId(id) : null;
  const noEncontrado = !personajeInicial;

  useEffect(() => {
    if (noEncontrado) {
      onNotificar?.('No se encontró el personaje solicitado.', 'error');
    }
  }, [id, noEncontrado, onNotificar]);

  if (noEncontrado) {
    return <Navigate to="/personajes" replace />;
  }

  return (
    <EditorPersonaje
      key={personajeInicial.id}
      personajeInicial={personajeInicial}
      hayCambiosSinGuardar={hayCambiosSinGuardar}
      setHayCambiosSinGuardar={setHayCambiosSinGuardar}
      onNotificar={onNotificar}
    />
  );
}
