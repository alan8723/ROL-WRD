import { useState, useEffect, useMemo, useRef } from 'react';
import {
  obtenerEstadoSala,
  obtenerParticipantePorId,
  salaAEstadoCombate,
} from '../service/salasService';
import { useSalaRealtime } from './useSalaRealtime';
import { useAccionesSalaDM, upsertPorId } from './useAccionesSalaDM';
import { ESTADO_COMBATE_INICIAL } from '../utils/combate';

const MAX_TIRADAS = 25;

export function useSesionDM({ codigo, userId, onNotificar }) {
  const [sala, setSala] = useState(null);
  const [participantes, setParticipantes] = useState([]);
  const [enemigosActivos, setEnemigosActivos] = useState([]);
  const [tiradas, setTiradas] = useState([]);
  const [estadoCombate, setEstadoCombate] = useState(ESTADO_COMBATE_INICIAL);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const estadoCombateRef = useRef(estadoCombate);
  const enviarEventoRef = useRef(null);

  useEffect(() => {
    estadoCombateRef.current = estadoCombate;
  }, [estadoCombate]);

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
        setEnemigosActivos(res.enemigos);
        setTiradas(res.tiradas);
        setEstadoCombate(salaAEstadoCombate(res.sala));
      } catch (err) {
        console.error('Error al cargar sala DM:', err);
        if (activo) setError(err.message || 'No se pudo cargar la sala.');
      } finally {
        if (activo) setCargando(false);
      }
    };
    cargar();
    return () => {
      activo = false;
    };
  }, [codigo]);

  const { enviarEvento } = useSalaRealtime(sala?.id, {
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
    onEnemigoInsertado: (enm) => setEnemigosActivos((prev) => upsertPorId(prev, enm)),
    onEnemigoActualizado: (enm) => setEnemigosActivos((prev) => upsertPorId(prev, enm)),
    onEnemigoEliminado: (id) =>
      setEnemigosActivos((prev) => prev.filter((e) => e.id !== id)),
    onTiradaInsertada: (t) =>
      setTiradas((prev) =>
        prev.some((x) => x.id === t.id) ? prev : [t, ...prev].slice(0, MAX_TIRADAS)
      ),
    onTiradaEliminada: (id) => setTiradas((prev) => prev.filter((t) => t.id !== id)),
  });

  useEffect(() => {
    enviarEventoRef.current = enviarEvento;
  }, [enviarEvento]);

  const personajes = useMemo(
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

  const acciones = useAccionesSalaDM({
    sala,
    userId,
    participantes,
    setParticipantes,
    enemigosActivos,
    setEnemigosActivos,
    setTiradas,
    estadoCombateRef,
    setEstadoCombate,
    enviarEvento: (evento, payload) => enviarEventoRef.current?.(evento, payload),
    onNotificar,
  });

  return {
    sala,
    cargando,
    error,
    personajes,
    recursosJugadores,
    enemigosActivos,
    tiradas,
    estadoCombate,
    setEstadoCombate: acciones.cambiarEstadoCombate,
    ajustarRecurso: acciones.ajustarRecurso,
    restaurarObjetivo: acciones.restaurarObjetivo,
    restaurarTodos: acciones.restaurarTodos,
    agregarEnemigo: acciones.agregarEnemigo,
    alternarVisibilidadEnemigo: acciones.alternarVisibilidadEnemigo,
    eliminarEnemigo: acciones.eliminarEnemigo,
    registrarTirada: acciones.registrarTirada,
    limpiarTiradas: acciones.limpiarTiradas,
  };
}
