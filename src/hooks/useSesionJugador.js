import { useState, useEffect, useMemo } from 'react';
import {
  obtenerEstadoSala,
  actualizarRecursosParticipante,
  salaAEstadoCombate,
} from '../service/salasService';
import { registrarTiradaSala } from '../service/tiradasSalaService';
import { useSalaRealtime } from './useSalaRealtime';
import { ESTADO_COMBATE_INICIAL, filtrarCombateVisible } from '../utils/combate';
import { obtenerMaximosPersonaje } from '../utils/salaRecursos';

const MAX_TIRADAS = 25;

function upsertOrdenado(lista, item) {
  const sinItem = lista.filter((x) => x.id !== item.id);
  return [...sinItem, item].sort((a, b) => (a.orden || 0) - (b.orden || 0));
}

export function useSesionJugador({ codigo, userId, personajeIdInicial, onNotificar }) {
  const [sala, setSala] = useState(null);
  const [participante, setParticipante] = useState(null);
  const [enemigosVisibles, setEnemigosVisibles] = useState([]);
  const [tiradas, setTiradas] = useState([]);
  const [estadoCombate, setEstadoCombate] = useState(ESTADO_COMBATE_INICIAL);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    const cargar = async () => {
      setCargando(true);
      setError('');
      try {
        const res = await obtenerEstadoSala(codigo);
        if (!activo) return;
        if (!res) {
          setError(`No se encontró la sala "${codigo}".`);
          return;
        }
        const mio =
          res.participantes.find((p) => p.personajeId === personajeIdInicial) ||
          res.participantes.find((p) => p.userId === userId) ||
          null;

        setSala(res.sala);
        setParticipante(mio);
        setEnemigosVisibles(res.enemigos.filter((e) => e.visibleParaJugadores));
        setTiradas(res.tiradas);
        setEstadoCombate(salaAEstadoCombate(res.sala));
      } catch (err) {
        console.error('Error al cargar sala jugador:', err);
        if (activo) setError(err.message || 'No se pudo cargar la sala.');
      } finally {
        if (activo) setCargando(false);
      }
    };
    cargar();
    return () => {
      activo = false;
    };
  }, [codigo, userId, personajeIdInicial]);

  const manejarEnemigoTiempoReal = (enm) => {
    if (enm.visibleParaJugadores) {
      setEnemigosVisibles((prev) => upsertOrdenado(prev, enm));
    } else {
      setEnemigosVisibles((prev) => prev.filter((e) => e.id !== enm.id));
    }
  };

  useSalaRealtime(sala?.id, {
    onSalaActualizada: (nuevaSala) => {
      setSala(nuevaSala);
      setEstadoCombate(salaAEstadoCombate(nuevaSala));
    },
    onParticipanteActualizado: (part) => {
      setParticipante((prev) =>
        prev && prev.id === part.id
          ? { ...prev, vidaActual: part.vidaActual, manaActual: part.manaActual }
          : prev
      );
    },
    onEnemigoInsertado: manejarEnemigoTiempoReal,
    onEnemigoActualizado: manejarEnemigoTiempoReal,
    onEnemigoEliminado: (id) => {
      setEnemigosVisibles((prev) => prev.filter((e) => e.id !== id));
    },
    onTiradaInsertada: (t) =>
      setTiradas((prev) =>
        prev.some((x) => x.id === t.id) ? prev : [t, ...prev].slice(0, MAX_TIRADAS)
      ),
    onTiradaEliminada: (id) => setTiradas((prev) => prev.filter((t) => t.id !== id)),
  });

  const personaje = participante?.personaje || null;

  const recursosJugadores = useMemo(() => {
    if (!participante || !personaje) return {};
    return {
      [personaje.id]: {
        vida: participante.vidaActual,
        mana: participante.manaActual,
      },
    };
  }, [participante, personaje]);

  const combateVisible = useMemo(
    () => filtrarCombateVisible(estadoCombate, enemigosVisibles),
    [estadoCombate, enemigosVisibles]
  );

  const ajustarRecursoPropio = async (_tipo, id, recurso, nuevoValor) => {
    if (!participante || !personaje || id !== personaje.id) return;
    const campo = recurso === 'vida' ? 'vidaActual' : 'manaActual';
    const valor = Math.max(0, nuevoValor);
    setParticipante((prev) => (prev ? { ...prev, [campo]: valor } : prev));
    try {
      await actualizarRecursosParticipante(participante.id, { [campo]: valor });
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo actualizar tu recurso.', 'error');
    }
  };

  const restaurarPropio = async (_tipo, id) => {
    if (!participante || !personaje || id !== personaje.id) return;
    const max = obtenerMaximosPersonaje(personaje);
    setParticipante((prev) =>
      prev ? { ...prev, vidaActual: max.vida, manaActual: max.mana } : prev
    );
    try {
      await actualizarRecursosParticipante(participante.id, {
        vidaActual: max.vida,
        manaActual: max.mana,
      });
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo restaurar tu personaje.', 'error');
    }
  };

  const registrarTirada = async (tirada) => {
    if (!sala?.id || !userId) return;
    try {
      const guardada = await registrarTiradaSala({
        salaId: sala.id,
        userId,
        tirada: { ...tirada, lanzador: personaje?.nombre || 'Aventurero' },
      });
      setTiradas((prev) =>
        prev.some((x) => x.id === guardada.id)
          ? prev
          : [guardada, ...prev].slice(0, MAX_TIRADAS)
      );
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo registrar la tirada.', 'error');
    }
  };

  return {
    sala, cargando, error, personaje, recursosJugadores, enemigosVisibles,
    combateVisible, tiradas, ajustarRecursoPropio, restaurarPropio, registrarTirada,
  };
}
