import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { obtenerPersonajesUsuario } from '../../service/personajeService';
import {
  obtenerSalasUsuario,
  crearSala,
  buscarSalaPorCodigo,
  unirseASala,
  eliminarSala,
} from '../../service/salasService';
import { FormCrearSala } from '../../components/lobby/FormCrearSala';
import { FormUnirseSala } from '../../components/lobby/FormUnirseSala';
import { TarjetaSala } from '../../components/lobby/TarjetaSala';
import './Salas.css';

export function Salas({ onNotificar }) {
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const [personajes, setPersonajes] = useState([]);
  const [salasDM, setSalasDM] = useState([]);
  const [salasJugador, setSalasJugador] = useState([]);
  const [cargando, setCargando] = useState(Boolean(usuario?.id));
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (!usuario?.id) return;
    let activo = true;

    const cargar = async () => {
      setCargando(true);
      try {
        const [listaPjs, resSalas] = await Promise.all([
          obtenerPersonajesUsuario(usuario.id),
          obtenerSalasUsuario(usuario.id),
        ]);
        if (!activo) return;
        setPersonajes(listaPjs);
        setSalasDM(resSalas.comoDM);
        setSalasJugador(resSalas.comoJugador);
      } catch (err) {
        console.error('Error al cargar salas:', err);
        if (activo) onNotificar?.(err.message || 'No se pudieron cargar las salas.', 'error');
      } finally {
        if (activo) setCargando(false);
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, [usuario?.id, onNotificar]);

  const manejarCrearSala = async (nombre) => {
    if (!usuario?.id) return false;
    setEnviando(true);
    try {
      const nueva = await crearSala({ nombre, dmId: usuario.id });
      setSalasDM((prev) => [nueva, ...prev]);
      onNotificar?.(`Sala "${nueva.nombre}" creada (${nueva.codigo}).`, 'exito');
      navigate(`/sala/${nueva.codigo}/dm`);
      return true;
    } catch (err) {
      console.error('Error al crear sala:', err);
      onNotificar?.(err.message || 'No se pudo crear la sala.', 'error');
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const manejarUnirse = async ({ codigo, personajeId }) => {
    if (!usuario?.id) return;
    const personaje = personajes.find((p) => p.id === personajeId);
    if (!personaje) {
      onNotificar?.('Selecciona un personaje válido.', 'error');
      return;
    }

    setEnviando(true);
    try {
      const sala = await buscarSalaPorCodigo(codigo);
      if (!sala) {
        onNotificar?.(`No se encontró ninguna sala con el código "${codigo}".`, 'error');
        return;
      }
      await unirseASala({ salaId: sala.id, userId: usuario.id, personaje });
      navigate(`/sala/${sala.codigo}/jugador`, {
        state: { personajeId: personaje.id },
      });
    } catch (err) {
      console.error('Error al unirse a la sala:', err);
      onNotificar?.(err.message || 'No se pudo unir a la sala.', 'error');
    } finally {
      setEnviando(false);
    }
  };

  const manejarEliminar = async (sala) => {
    if (!window.confirm(`¿Eliminar la sala "${sala.nombre}" (${sala.codigo})?`)) return;
    try {
      await eliminarSala(sala.id);
      setSalasDM((prev) => prev.filter((s) => s.id !== sala.id));
      onNotificar?.('Sala eliminada.', 'info');
    } catch (err) {
      console.error('Error al eliminar sala:', err);
      onNotificar?.(err.message || 'No se pudo eliminar la sala.', 'error');
    }
  };

  return (
    <section className="panel-ix antesala-page">
      <header className="cabecera-ix">
        <div>
          <span className="antesala-tag">ANTESALA DE CAMPAÑA</span>
          <h1>SALAS DE JUEGO</h1>
          <p className="antesala-subtitulo">
            Crea una mesa como Director de Juego o únete con código como Aventurero
          </p>
        </div>
      </header>

      <div className="lobby-formularios">
        <FormCrearSala onCrear={manejarCrearSala} deshabilitado={enviando} />
        <FormUnirseSala
          personajes={personajes}
          onUnirse={manejarUnirse}
          deshabilitado={enviando || cargando}
        />
      </div>

      {cargando ? (
        <p className="lobby-vacio">Cargando salas...</p>
      ) : (
        <>
          <section className="lobby-lista-seccion">
            <h2>Mis Salas como DM ({salasDM.length})</h2>
            {salasDM.length === 0 ? (
              <p className="lobby-vacio">Aún no has creado ninguna sala.</p>
            ) : (
              <div className="lobby-grid">
                {salasDM.map((sala) => (
                  <TarjetaSala
                    key={sala.id}
                    sala={sala}
                    onEntrarDM={(s) => navigate(`/sala/${s.codigo}/dm`)}
                    onEliminar={manejarEliminar}
                  />
                ))}
              </div>
            )}
          </section>

          {salasJugador.length > 0 && (
            <section className="lobby-lista-seccion">
              <h2>Mesas donde participo ({salasJugador.length})</h2>
              <div className="lobby-grid">
                {salasJugador.map((sala) => (
                  <TarjetaSala
                    key={sala.participanteId}
                    sala={sala}
                    onEntrarJugador={(s) =>
                      navigate(`/sala/${s.codigo}/jugador`, {
                        state: { personajeId: s.personajeId },
                      })
                    }
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </section>
  );
}
