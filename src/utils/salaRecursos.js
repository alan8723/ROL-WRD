import { datosRazas, datosClases } from '../data';

export function obtenerMaximosPersonaje(personaje) {
  return {
    vida: Math.max(0, Number(personaje.estadisticasCalculadas?.vida) || 0),
    mana: Math.max(0, Number(personaje.estadisticasCalculadas?.mana) || 0),
  };
}

export function inicializarRecursosJugadores(personajes, guardados = {}) {
  const resultado = {};
  personajes.forEach((p) => {
    const max = obtenerMaximosPersonaje(p);
    const previo = guardados[p.id];
    resultado[p.id] = {
      vida:
        previo && typeof previo.vida === 'number'
          ? Math.max(0, Math.min(max.vida, previo.vida))
          : max.vida,
      mana:
        previo && typeof previo.mana === 'number'
          ? Math.max(0, Math.min(max.mana, previo.mana))
          : max.mana,
    };
  });
  return resultado;
}

export function construirObjetivoEdicion({
  seleccion,
  personajesMesa,
  recursosJugadores,
  enemigosActivos,
}) {
  if (!seleccion) return null;

  if (seleccion.tipo === 'jugador') {
    const personaje = personajesMesa.find((p) => p.id === seleccion.id);
    if (!personaje) return null;
    const max = obtenerMaximosPersonaje(personaje);
    const actual = recursosJugadores[personaje.id] || max;
    const raza = datosRazas[personaje.raza]?.nombre || personaje.raza || 'Sin raza';
    const clase = datosClases[personaje.clase]?.nombre || personaje.clase || 'Sin clase';
    return {
      tipo: 'jugador',
      id: personaje.id,
      nombre: personaje.nombre || 'Sin nombre',
      subtitulo: `${raza} · ${clase} · Nv. ${personaje.nivel || 1}`,
      imagen: personaje.imagen || null,
      vida: actual.vida,
      vidaMax: max.vida,
      mana: actual.mana,
      manaMax: max.mana,
      personaje,
    };
  }

  const enemigo = enemigosActivos.find((e) => e.id === seleccion.id);
  if (!enemigo) return null;
  return {
    tipo: 'enemigo',
    id: enemigo.id,
    nombre: enemigo.nombre,
    subtitulo: `CA ${enemigo.ca} · Mov ${enemigo.movimiento}`,
    imagen: null,
    vida: enemigo.vidaActual,
    vidaMax: enemigo.vidaMax,
    mana: enemigo.manaActual,
    manaMax: enemigo.manaMax,
    personaje: null,
  };
}
