import { ESTADO_COMBATE_INICIAL, normalizarEstadoCombate } from './combate';

const SALAS_KEY = 'sistema_ix_salas';
const SALA_SESION_KEY = 'sistema_ix_sala_sesion';

function generarCodigoSala() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let sufijo = '';
  for (let i = 0; i < 4; i += 1) {
    sufijo += chars[Math.floor(Math.random() * chars.length)];
  }
  return `IX-${sufijo}`;
}

export function obtenerSalas() {
  try {
    const raw = localStorage.getItem(SALAS_KEY);
    const lista = raw ? JSON.parse(raw) : [];
    return Array.isArray(lista) ? lista : [];
  } catch (error) {
    console.error('Error al leer salas:', error);
    return [];
  }
}

export function obtenerSalaPorCodigo(codigo) {
  if (!codigo) return null;
  const normalizado = codigo.trim().toUpperCase();
  return obtenerSalas().find((s) => s.codigo === normalizado) || null;
}

export function crearSala({ nombre, dmId = 'local-dm' }) {
  const salas = obtenerSalas();
  let codigo = generarCodigoSala();
  while (salas.some((s) => s.codigo === codigo)) {
    codigo = generarCodigoSala();
  }

  const nuevaSala = {
    id: crypto.randomUUID(),
    codigo,
    nombre: (nombre || 'Mesa sin nombre').trim(),
    dmId, // Mañana: auth.uid() en Supabase
    estado: 'activa',
    createdAt: new Date().toISOString(),
    participantes: [],
    enemigosActivos: [],
    tiradas: [],
    estadoCombate: { ...ESTADO_COMBATE_INICIAL, orden: [] },
  };

  const actualizadas = [nuevaSala, ...salas];
  localStorage.setItem(SALAS_KEY, JSON.stringify(actualizadas));
  return nuevaSala;
}

export function unirseASala({ codigo, personajeId, userId = 'local-player' }) {
  const salas = obtenerSalas();
  const normalizado = (codigo || '').trim().toUpperCase();
  const indice = salas.findIndex((s) => s.codigo === normalizado);
  if (indice === -1) {
    return { error: 'No existe una sala con ese código.' };
  }

  const sala = salas[indice];
  const yaEsta = sala.participantes.some((p) => p.personajeId === personajeId);
  const participantes = yaEsta
    ? sala.participantes
    : [
        ...sala.participantes,
        {
          id: crypto.randomUUID(),
          userId,
          personajeId,
          rol: 'jugador',
        },
      ];

  const salaActualizada = { ...sala, participantes };
  salas[indice] = salaActualizada;
  localStorage.setItem(SALAS_KEY, JSON.stringify(salas));
  return { sala: salaActualizada };
}

export function eliminarSala(id) {
  const actualizadas = obtenerSalas().filter((s) => s.id !== id);
  localStorage.setItem(SALAS_KEY, JSON.stringify(actualizadas));
  return actualizadas;
}

export function cargarSesionSala(codigo = 'default') {
  try {
    const raw = localStorage.getItem(`${SALA_SESION_KEY}_${codigo}`);
    if (!raw) {
      return {
        recursosJugadores: {},
        enemigosActivos: [],
        estadoCombate: { ...ESTADO_COMBATE_INICIAL, orden: [] },
      };
    }
    const parsed = JSON.parse(raw);
    return {
      recursosJugadores: parsed.recursosJugadores || {},
      enemigosActivos: Array.isArray(parsed.enemigosActivos)
        ? parsed.enemigosActivos.map((e) => ({
            ...e,
            visibleParaJugadores: Boolean(e.visibleParaJugadores),
          }))
        : [],
      estadoCombate: normalizarEstadoCombate(parsed.estadoCombate),
    };
  } catch (error) {
    console.error('Error al cargar sesión de la sala:', error);
    return {
      recursosJugadores: {},
      enemigosActivos: [],
      estadoCombate: { ...ESTADO_COMBATE_INICIAL, orden: [] },
    };
  }
}

export function guardarSesionSala(
  codigo,
  { recursosJugadores, enemigosActivos, estadoCombate }
) {
  try {
    localStorage.setItem(
      `${SALA_SESION_KEY}_${codigo}`,
      JSON.stringify({
        recursosJugadores,
        enemigosActivos,
        estadoCombate: normalizarEstadoCombate(estadoCombate),
      })
    );
  } catch (error) {
    console.error('Error al guardar sesión de la sala:', error);
  }
}

export function guardarRecursosJugadorSala(codigo, personajeId, recursos) {
  if (!personajeId) return;
  const sesion = cargarSesionSala(codigo);
  guardarSesionSala(codigo, {
    ...sesion,
    recursosJugadores: {
      ...sesion.recursosJugadores,
      [personajeId]: recursos,
    },
  });
}
