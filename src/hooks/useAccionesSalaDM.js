import {
  actualizarRecursosParticipante,
  actualizarTurnoSala,
  estadoCombateASala,
} from '../service/salasService';
import {
  agregarEnemigoSala,
  actualizarEnemigoSala,
  eliminarEnemigoSala,
} from '../service/enemigosSalaService';
import {
  registrarTiradaSala,
  limpiarTiradasSala,
} from '../service/tiradasSalaService';
import { quitarTurno } from '../utils/combate';
import { obtenerMaximosPersonaje } from '../utils/salaRecursos';

const MAX_TIRADAS = 25;

export function upsertPorId(lista, item) {
  const idx = lista.findIndex((x) => x.id === item.id);
  if (idx === -1) return [...lista, item];
  return lista.map((x) => (x.id === item.id ? item : x));
}

export function useAccionesSalaDM({
  sala,
  userId,
  participantes,
  setParticipantes,
  enemigosActivos,
  setEnemigosActivos,
  setTiradas,
  estadoCombateRef,
  setEstadoCombate,
  enviarEvento,
  onNotificar,
}) {
  const ajustarRecurso = async (tipo, id, recurso, nuevoValor) => {
    const valor = Math.max(0, nuevoValor);
    const campo = recurso === 'vida' ? 'vidaActual' : 'manaActual';
    try {
      if (tipo === 'jugador') {
        const part = participantes.find((p) => p.personaje?.id === id);
        if (!part) return;
        setParticipantes((prev) =>
          prev.map((p) => (p.id === part.id ? { ...p, [campo]: valor } : p))
        );
        await actualizarRecursosParticipante(part.id, { [campo]: valor });
        return;
      }
      setEnemigosActivos((prev) =>
        prev.map((e) => (e.id === id ? { ...e, [campo]: valor } : e))
      );
      await actualizarEnemigoSala(id, { [campo]: valor });
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo actualizar el recurso.', 'error');
    }
  };

  const restaurarObjetivo = async (tipo, id) => {
    if (tipo === 'jugador') {
      const part = participantes.find((p) => p.personaje?.id === id);
      if (!part?.personaje) return;
      const max = obtenerMaximosPersonaje(part.personaje);
      setParticipantes((prev) =>
        prev.map((p) =>
          p.id === part.id ? { ...p, vidaActual: max.vida, manaActual: max.mana } : p
        )
      );
      await actualizarRecursosParticipante(part.id, {
        vidaActual: max.vida,
        manaActual: max.mana,
      }).catch((err) =>
        onNotificar?.(err.message || 'Error al restaurar personaje.', 'error')
      );
      return;
    }
    const enm = enemigosActivos.find((e) => e.id === id);
    if (!enm) return;
    setEnemigosActivos((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, vidaActual: e.vidaMax, manaActual: e.manaMax } : e
      )
    );
    await actualizarEnemigoSala(id, {
      vidaActual: enm.vidaMax,
      manaActual: enm.manaMax,
    }).catch((err) =>
      onNotificar?.(err.message || 'Error al restaurar enemigo.', 'error')
    );
  };

  const restaurarTodos = async () => {
    await Promise.all(
      participantes.map((p) =>
        p.personaje ? restaurarObjetivo('jugador', p.personaje.id) : null
      )
    );
  };

  const cambiarEstadoCombate = (updater) => {
    if (!sala?.id) return;
    const siguiente =
      typeof updater === 'function' ? updater(estadoCombateRef.current) : updater;
    setEstadoCombate(siguiente);
    actualizarTurnoSala(sala.id, estadoCombateASala(siguiente)).catch((err) =>
      onNotificar?.(err.message || 'No se pudo guardar el orden de turnos.', 'error')
    );
  };

  const agregarEnemigo = async (datos) => {
    if (!sala?.id) return;
    try {
      const creado = await agregarEnemigoSala(sala.id, datos);
      setEnemigosActivos((prev) => upsertPorId(prev, creado));
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo agregar el enemigo.', 'error');
    }
  };

  const alternarVisibilidadEnemigo = async (id) => {
    const enm = enemigosActivos.find((e) => e.id === id);
    if (!enm) return;
    const siguiente = !enm.visibleParaJugadores;
    setEnemigosActivos((prev) =>
      prev.map((e) => (e.id === id ? { ...e, visibleParaJugadores: siguiente } : e))
    );
    try {
      const actualizado = await actualizarEnemigoSala(id, {
        visibleParaJugadores: siguiente,
      });
      enviarEvento?.('enemigo-visibilidad', {
        enemigoId: id,
        visible: siguiente,
        enemigo: actualizado,
      });
    } catch (err) {
      setEnemigosActivos((prev) =>
        prev.map((e) => (e.id === id ? { ...e, visibleParaJugadores: !siguiente } : e))
      );
      onNotificar?.(err.message || 'No se pudo cambiar la visibilidad.', 'error');
    }
  };

  const eliminarEnemigo = async (id) => {
    setEnemigosActivos((prev) => prev.filter((e) => e.id !== id));
    cambiarEstadoCombate((prev) => quitarTurno(prev, `enm-${id}`));
    try {
      await eliminarEnemigoSala(id);
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo eliminar el enemigo.', 'error');
    }
  };

  const registrarTirada = async (tirada) => {
    if (!sala?.id || !userId) return;
    try {
      const guardada = await registrarTiradaSala({ salaId: sala.id, userId, tirada });
      setTiradas((prev) =>
        prev.some((x) => x.id === guardada.id)
          ? prev
          : [guardada, ...prev].slice(0, MAX_TIRADAS)
      );
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo registrar la tirada.', 'error');
    }
  };

  const limpiarTiradas = async () => {
    if (!sala?.id) return;
    try {
      await limpiarTiradasSala(sala.id);
      setTiradas([]);
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo limpiar el historial.', 'error');
    }
  };

  return {
    ajustarRecurso,
    restaurarObjetivo,
    restaurarTodos,
    cambiarEstadoCombate,
    agregarEnemigo,
    alternarVisibilidadEnemigo,
    eliminarEnemigo,
    registrarTirada,
    limpiarTiradas,
  };
}
