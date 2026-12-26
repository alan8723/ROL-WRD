import { useState, useEffect } from 'react';
import { cargarSesionSala, guardarSesionSala } from '../utils/salaStorage';
import { quitarTurno } from '../utils/combate';
import {
  obtenerMaximosPersonaje,
  inicializarRecursosJugadores,
} from '../utils/salaRecursos';

export function useSesionDM({ codigo, personajes }) {
  const [sesionInicial] = useState(() => cargarSesionSala(codigo));
  const [recursosJugadores, setRecursosJugadores] = useState(() =>
    inicializarRecursosJugadores(personajes, sesionInicial.recursosJugadores)
  );
  const [enemigosActivos, setEnemigosActivos] = useState(
    () => sesionInicial.enemigosActivos
  );
  const [estadoCombate, setEstadoCombate] = useState(
    () => sesionInicial.estadoCombate
  );

  useEffect(() => {
    guardarSesionSala(codigo, { recursosJugadores, enemigosActivos, estadoCombate });
  }, [codigo, recursosJugadores, enemigosActivos, estadoCombate]);

  const ajustarRecurso = (tipo, id, recurso, nuevoValor) => {
    if (tipo === 'jugador') {
      setRecursosJugadores((prev) => ({
        ...prev,
        [id]: { ...prev[id], [recurso]: nuevoValor },
      }));
      return;
    }
    const campo = recurso === 'vida' ? 'vidaActual' : 'manaActual';
    setEnemigosActivos((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [campo]: nuevoValor } : e))
    );
  };

  const restaurarObjetivo = (tipo, id) => {
    if (tipo === 'jugador') {
      const pj = personajes.find((p) => p.id === id);
      if (!pj) return;
      const max = obtenerMaximosPersonaje(pj);
      setRecursosJugadores((prev) => ({
        ...prev,
        [id]: { vida: max.vida, mana: max.mana },
      }));
      return;
    }
    setEnemigosActivos((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, vidaActual: e.vidaMax, manaActual: e.manaMax } : e
      )
    );
  };

  const restaurarTodos = () => {
    const completo = {};
    personajes.forEach((p) => {
      const max = obtenerMaximosPersonaje(p);
      completo[p.id] = { vida: max.vida, mana: max.mana };
    });
    setRecursosJugadores((prev) => ({ ...prev, ...completo }));
  };

  const alternarVisibilidadEnemigo = (id) => {
    setEnemigosActivos((prev) =>
      prev.map((e) =>
        e.id === id
          ? { ...e, visibleParaJugadores: !e.visibleParaJugadores }
          : e
      )
    );
  };

  const quitarEnemigoDeTurnos = (id) => {
    setEstadoCombate((prev) => quitarTurno(prev, `enm-${id}`));
  };

  return {
    recursosJugadores,
    enemigosActivos,
    setEnemigosActivos,
    estadoCombate,
    setEstadoCombate,
    ajustarRecurso,
    restaurarObjetivo,
    restaurarTodos,
    alternarVisibilidadEnemigo,
    quitarEnemigoDeTurnos,
  };
}
