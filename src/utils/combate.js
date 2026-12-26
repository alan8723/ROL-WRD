export const ESTADO_COMBATE_INICIAL = {
  ronda: 1,
  indice_activo: 0,
  orden: [],
};

export function normalizarEstadoCombate(raw) {
  if (!raw || typeof raw !== 'object') {
    return { ...ESTADO_COMBATE_INICIAL, orden: [] };
  }
  const orden = Array.isArray(raw.orden)
    ? raw.orden.filter((item) => item && typeof item.id === 'string')
    : [];
  const ronda = Math.max(1, parseInt(raw.ronda, 10) || 1);
  const maxIndice = Math.max(0, orden.length - 1);
  const indiceCrudo = parseInt(raw.indice_activo, 10) || 0;
  const indice_activo = Math.max(0, Math.min(maxIndice, indiceCrudo));

  return { ronda, indice_activo, orden };
}

export function cargarParticipantesEnTurnos(estado, personajes = [], enemigos = []) {
  const actual = normalizarEstadoCombate(estado);
  const existentes = new Set(actual.orden.map((item) => item.id));
  const nuevos = [];

  personajes.forEach((p) => {
    const id = `pj-${p.id}`;
    if (existentes.has(id)) return;
    nuevos.push({
      id,
      entidadId: p.id,
      tipo: 'jugador',
      nombre: p.nombre || 'Aventurero',
      imagen: p.imagen || null,
      iniciativa: 0,
    });
  });

  enemigos.forEach((e) => {
    const id = `enm-${e.id}`;
    if (existentes.has(id)) return;
    nuevos.push({
      id,
      entidadId: e.id,
      tipo: 'enemigo',
      nombre: e.nombre || 'Enemigo',
      imagen: null,
      iniciativa: 0,
    });
  });

  if (nuevos.length === 0) return actual;
  return {
    ...actual,
    orden: [...actual.orden, ...nuevos],
  };
}

export function ordenarTurnosPorIniciativa(estado) {
  const actual = normalizarEstadoCombate(estado);
  if (actual.orden.length <= 1) return actual;

  const idActivo = actual.orden[actual.indice_activo]?.id;
  const ordenada = actual.orden
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const diff = (Number(b.item.iniciativa) || 0) - (Number(a.item.iniciativa) || 0);
      return diff !== 0 ? diff : a.idx - b.idx;
    })
    .map(({ item }) => item);

  const nuevoIndice = idActivo
    ? Math.max(0, ordenada.findIndex((item) => item.id === idActivo))
    : 0;

  return { ...actual, orden: ordenada, indice_activo: nuevoIndice };
}

export function moverTurno(estado, origen, destino) {
  const actual = normalizarEstadoCombate(estado);
  if (
    origen === destino ||
    origen < 0 ||
    destino < 0 ||
    origen >= actual.orden.length ||
    destino >= actual.orden.length
  ) {
    return actual;
  }

  const idActivo = actual.orden[actual.indice_activo]?.id;
  const copia = [...actual.orden];
  const [movido] = copia.splice(origen, 1);
  copia.splice(destino, 0, movido);

  const nuevoIndice = idActivo
    ? Math.max(0, copia.findIndex((item) => item.id === idActivo))
    : 0;

  return { ...actual, orden: copia, indice_activo: nuevoIndice };
}

export function avanzarTurno(estado) {
  const actual = normalizarEstadoCombate(estado);
  if (actual.orden.length === 0) return actual;

  const siguiente = actual.indice_activo + 1;
  if (siguiente >= actual.orden.length) {
    return { ...actual, indice_activo: 0, ronda: actual.ronda + 1 };
  }
  return { ...actual, indice_activo: siguiente };
}

export function quitarTurno(estado, id) {
  const actual = normalizarEstadoCombate(estado);
  const idx = actual.orden.findIndex((item) => item.id === id);
  if (idx === -1) return actual;

  const nuevaOrden = actual.orden.filter((item) => item.id !== id);
  if (nuevaOrden.length === 0) {
    return { ...ESTADO_COMBATE_INICIAL, orden: [] };
  }

  let nuevoIndice = actual.indice_activo;
  if (idx < actual.indice_activo) {
    nuevoIndice -= 1;
  } else if (nuevoIndice >= nuevaOrden.length) {
    nuevoIndice = 0;
  }

  return { ...actual, orden: nuevaOrden, indice_activo: nuevoIndice };
}

export function actualizarIniciativa(estado, id, valor) {
  const actual = normalizarEstadoCombate(estado);
  const num = Number(valor);
  const iniciativa = Number.isFinite(num) ? num : 0;
  return {
    ...actual,
    orden: actual.orden.map((item) =>
      item.id === id ? { ...item, iniciativa } : item
    ),
  };
}

export function limpiarCombate() {
  return { ...ESTADO_COMBATE_INICIAL, orden: [] };
}

export function filtrarCombateVisible(estado, enemigos = []) {
  const actual = normalizarEstadoCombate(estado);
  const visibles = new Set(
    enemigos.filter((e) => e.visibleParaJugadores).map((e) => e.id)
  );
  const idActivo = actual.orden[actual.indice_activo]?.id || null;
  const ordenVisible = actual.orden.filter(
    (item) => item.tipo === 'jugador' || visibles.has(item.entidadId)
  );
  const indiceVisible = idActivo
    ? ordenVisible.findIndex((item) => item.id === idActivo)
    : -1;

  return {
    ronda: actual.ronda,
    indice_activo: indiceVisible,
    orden: ordenVisible,
    turnoActivoId: idActivo,
  };
}
