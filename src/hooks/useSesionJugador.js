import { useState, useEffect } from 'react';
import {
  cargarSesionSala,
  guardarRecursosJugadorSala,
} from '../utils/salaStorage';
import { filtrarCombateVisible } from '../utils/combate';
import {
  obtenerMaximosPersonaje,
  inicializarRecursosJugadores,
} from '../utils/salaRecursos';

export function useSesionJugador({ codigo, personaje }) {
  const [sesionInicial] = useState(() => cargarSesionSala(codigo));
  const [recursosJugadores, setRecursosJugadores] = useState(() =>
    personaje
      ? inicializarRecursosJugadores([personaje], sesionInicial.recursosJugadores)
      : {}
  );

  const personajeId = personaje?.id || null;
  const recursoActual = personajeId ? recursosJugadores[personajeId] : null;

  useEffect(() => {
    if (!personajeId || !recursoActual) return;
    guardarRecursosJugadorSala(codigo, personajeId, recursoActual);
  }, [codigo, personajeId, recursoActual]);

  const enemigosVisibles = sesionInicial.enemigosActivos.filter(
    (e) => e.visibleParaJugadores
  );
  const combateVisible = filtrarCombateVisible(
    sesionInicial.estadoCombate,
    sesionInicial.enemigosActivos
  );

  const ajustarRecursoPropio = (_tipo, id, recurso, nuevoValor) => {
    if (!personajeId || id !== personajeId) return;
    setRecursosJugadores((prev) => ({
      ...prev,
      [personajeId]: { ...prev[personajeId], [recurso]: nuevoValor },
    }));
  };

  const restaurarPropio = (_tipo, id) => {
    if (!personaje || id !== personaje.id) return;
    const max = obtenerMaximosPersonaje(personaje);
    setRecursosJugadores((prev) => ({
      ...prev,
      [personaje.id]: { vida: max.vida, mana: max.mana },
    }));
  };

  return {
    recursosJugadores,
    enemigosVisibles,
    combateVisible,
    ajustarRecursoPropio,
    restaurarPropio,
  };
}
