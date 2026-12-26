const BESTIARIO_KEY = 'sistema_ix_bestiario';

export function obtenerPlantillasBestiario() {
  try {
    const raw = localStorage.getItem(BESTIARIO_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Error al leer bestiario:', error);
    return [];
  }
}

export function guardarPlantillaBestiario({ nombre, vidaMax, manaMax, ca, movimiento }) {
  const lista = obtenerPlantillasBestiario();
  const plantilla = {
    id: crypto.randomUUID(),
    nombre: nombre.trim(),
    vidaMax: Math.max(1, Number(vidaMax) || 1),
    manaMax: Math.max(0, Number(manaMax) || 0),
    ca: Math.max(0, Number(ca) || 0),
    movimiento: (movimiento || '30m').trim(),
    fechaCreacion: new Date().toISOString(),
  };
  lista.push(plantilla);
  localStorage.setItem(BESTIARIO_KEY, JSON.stringify(lista));
  return { plantilla, lista };
}

export function eliminarPlantillaBestiario(id) {
  const lista = obtenerPlantillasBestiario().filter((p) => p.id !== id);
  localStorage.setItem(BESTIARIO_KEY, JSON.stringify(lista));
  return lista;
}

export function crearInstanciaEnemigo(plantilla, enemigosActuales = []) {
  const nombreBase = plantilla.nombre.trim();
  const existentes = enemigosActuales.filter(
    (e) => e.nombreBase?.toLowerCase() === nombreBase.toLowerCase()
  );
  const numero = existentes.reduce((max, e) => Math.max(max, e.numero || 1), 0) + 1;
  const vidaMax = Math.max(1, Number(plantilla.vidaMax) || 1);
  const manaMax = Math.max(0, Number(plantilla.manaMax) || 0);

  return {
    id: crypto.randomUUID(),
    plantillaId: plantilla.id || null,
    nombreBase,
    numero,
    nombre: `${nombreBase} ${numero}`,
    vidaMax,
    vidaActual: vidaMax,
    manaMax,
    manaActual: manaMax,
    ca: Math.max(0, Number(plantilla.ca) || 0),
    movimiento: (plantilla.movimiento || '30m').trim(),
    visibleParaJugadores: Boolean(plantilla.visibleParaJugadores),
  };
}
