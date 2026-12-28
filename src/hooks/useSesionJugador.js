import { useState, useEffect, useMemo } from 'react';
import {
  obtenerEstadoSala,
  obtenerParticipantePorId,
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

function upsertPorId(lista, item) {
  const idx = lista.findIndex((x) => x.id === item.id);
  if (idx === -1) return [...lista, item];
  return lista.map((x) => (x.id === item.id ? item : x));
}

export function useSesionJugador({ codigo, userId, personajeIdInicial, onNotificar }) {
  const [sala, setSala] = useState(null);
  const [participantes, setParticipantes] = useState([]);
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
        setSala(res.sala);
        setParticipantes(res.participantes);
        setEnemigosVisibles(res.enemigos.filter((e) => e.visibleParaJugadores === true));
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
    if (enm.visibleParaJugadores === true) {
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
    onParticipanteInsertado: async (part) => {
      const completo = await obtenerParticipantePorId(part.id).catch(() => null);
      if (completo?.personaje) {
        setParticipantes((prev) => upsertPorId(prev, completo));
      }
    },
    onParticipanteActualizado: (part) => {
      setParticipantes((prev) =>
        prev.map((p) =>
          p.id === part.id
            ? { ...p, vidaActual: part.vidaActual, manaActual: part.manaActual }
            : p
        )
      );
    },
    onParticipanteEliminado: (id) => {
      setParticipantes((prev) => prev.filter((p) => p.id !== id));
    },
    onEnemigoInsertado: manejarEnemigoTiempoReal,
    onEnemigoActualizado: manejarEnemigoTiempoReal,
    onEnemigoEliminado: (id) => {
      setEnemigosVisibles((prev) => prev.filter((e) => e.id !== id));
    },
    onEnemigoVisibilidadBroadcast: ({ enemigoId, visible, enemigo }) => {
      if (visible && enemigo) {
        setEnemigosVisibles((prev) => upsertOrdenado(prev, enemigo));
      } else {
        setEnemigosVisibles((prev) => prev.filter((e) => e.id !== enemigoId));
      }
    },
    onTiradaInsertada: (t) =>
      setTiradas((prev) =>
        prev.some((x) => x.id === t.id) ? prev : [t, ...prev].slice(0, MAX_TIRADAS)
      ),
    onTiradaEliminada: (id) => setTiradas((prev) => prev.filter((t) => t.id !== id)),
  });

  const miParticipante = useMemo(
    () =>
      participantes.find((p) => p.personajeId === personajeIdInicial) ||
      participantes.find((p) => p.userId === userId) ||
      null,
    [participantes, personajeIdInicial, userId]
  );
  const personaje = miParticipante?.personaje || null;

  const companeros = useMemo(
    () =>
      participantes.filter((p) => p.id !== miParticipante?.id && p.personaje),
    [participantes, miParticipante]
  );

  const todosPersonajes = useMemo(
    () => participantes.map((p) => p.personaje).filter(Boolean),
    [participantes]
  );

  const recursosJugadores = useMemo(() => {
    const mapa = {};
    participantes.forEach((p) => {
      if (p.personaje) {
        mapa[p.personaje.id] = { vida: p.vidaActual, mana: p.manaActual };
      }
    });
    return mapa;
  }, [participantes]);

  const combateVisible = useMemo(
    () => filtrarCombateVisible(estadoCombate, enemigosVisibles),
    [estadoCombate, enemigosVisibles]
  );

  const ajustarRecursoPropio = async (_tipo, id, recurso, nuevoValor) => {
    if (!miParticipante || !personaje || id !== personaje.id) return;
    const campo = recurso === 'vida' ? 'vidaActual' : 'manaActual';
    const valor = Math.max(0, nuevoValor);
    setParticipantes((prev) =>
      prev.map((p) => (p.id === miParticipante.id ? { ...p, [campo]: valor } : p))
    );
    await actualizarRecursosParticipante(miParticipante.id, { [campo]: valor }).catch((err) =>
      onNotificar?.(err.message || 'No se pudo actualizar tu recurso.', 'error')
    );
  };

  const restaurarPropio = async (_tipo, id) => {
    if (!miParticipante || !personaje || id !== personaje.id) return;
    const max = obtenerMaximosPersonaje(personaje);
    setParticipantes((prev) =>
      prev.map((p) =>
        p.id === miParticipante.id ? { ...p, vidaActual: max.vida, manaActual: max.mana } : p
      )
    );
    await actualizarRecursosParticipante(miParticipante.id, {
      vidaActual: max.vida,
      manaActual: max.mana,
    }).catch((err) => onNotificar?.(err.message || 'No se pudo restaurar tu personaje.', 'error'));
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
        prev.some((x) => x.id === guardada.id) ? prev : [guardada, ...prev].slice(0, MAX_TIRADAS)
      );
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo registrar la tirada.', 'error');
    }
  };

  return {
    sala, cargando, error, personaje, companeros, todosPersonajes,
    recursosJugadores, enemigosVisibles, combateVisible, tiradas,
    ajustarRecursoPropio, restaurarPropio, registrarTirada,
  };
}
