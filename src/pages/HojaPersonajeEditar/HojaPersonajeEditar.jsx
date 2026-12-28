import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { obtenerPersonajePorId } from '../../service/personajeService';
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
    guardando,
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
            disabled={guardando}
          >
            {guardando ? 'Guardando...' : 'Guardar Cambios'}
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
  const navigate = useNavigate();
  const [personajeInicial, setPersonajeInicial] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    const cargar = async () => {
      setCargando(true);
      try {
        const encontrado = id ? await obtenerPersonajePorId(id) : null;
        if (!activo) return;
        if (!encontrado) {
          onNotificar?.('No se encontró el personaje solicitado.', 'error');
          navigate('/personajes', { replace: true });
          return;
        }
        setPersonajeInicial(encontrado);
      } catch (err) {
        console.error('Error al cargar personaje:', err);
        if (!activo) return;
        onNotificar?.('No se encontró el personaje solicitado.', 'error');
        navigate('/personajes', { replace: true });
      } finally {
        if (activo) setCargando(false);
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, [id, navigate, onNotificar]);

  if (cargando) {
    return (
      <div className="hoja-personaje">
        <p style={{ textAlign: 'center', padding: '40px 20px' }}>
          Cargando personaje...
        </p>
      </div>
    );
  }

  if (!personajeInicial) return null;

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
