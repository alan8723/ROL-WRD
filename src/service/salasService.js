import { supabase } from '../utils/supabaseClient';
import { obtenerParticipantesSala } from './participantesSalaService';
import { obtenerEnemigosSala } from './enemigosSalaService';
import { obtenerTiradasSala } from './tiradasSalaService';
import { normalizarEstadoCombate } from '../utils/combate';

export {
  unirseASala,
  obtenerParticipantePorId,
  actualizarRecursosParticipante,
} from './participantesSalaService';

export function desdeFilaSala(fila) {
  return {
    id: fila.id,
    codigo: fila.codigo,
    nombre: fila.nombre ?? 'Sala sin nombre',
    dmId: fila.dm_id,
    estado: fila.estado ?? 'activa',
    ronda: Number(fila.ronda) || 1,
    turnoActivoId: fila.turno_activo_id ?? null,
    ordenTurnos: Array.isArray(fila.orden_turnos) ? fila.orden_turnos : [],
    createdAt: fila.created_at,
    updatedAt: fila.updated_at,
  };
}

export function salaAEstadoCombate(sala) {
  const orden = Array.isArray(sala?.ordenTurnos) ? sala.ordenTurnos : [];
  const indice = sala?.turnoActivoId
    ? Math.max(0, orden.findIndex((item) => item.id === sala.turnoActivoId))
    : 0;
  return normalizarEstadoCombate({
    ronda: sala?.ronda || 1,
    indice_activo: indice,
    orden,
  });
}

export function estadoCombateASala(estadoCombate) {
  const normalizado = normalizarEstadoCombate(estadoCombate);
  return {
    ronda: normalizado.ronda,
    turnoActivoId: normalizado.orden[normalizado.indice_activo]?.id || null,
    ordenTurnos: normalizado.orden,
  };
}

export function generarCodigoSala() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let sufijo = '';
  for (let i = 0; i < 4; i += 1) {
    sufijo += chars[Math.floor(Math.random() * chars.length)];
  }
  return `IX-${sufijo}`;
}

export async function obtenerSalasUsuario(userId) {
  if (!userId) return { comoDM: [], comoJugador: [] };

  const [resDM, resPart] = await Promise.all([
    supabase
      .from('salas')
      .select('*, sala_participantes(count)')
      .eq('dm_id', userId)
      .order('created_at', { ascending: false }),
    supabase
      .from('sala_participantes')
      .select('id, personaje_id, sala:salas(*, sala_participantes(count))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),
  ]);

  if (resDM.error) throw resDM.error;
  if (resPart.error) throw resPart.error;

  const comoDM = (resDM.data || []).map((fila) => ({
    ...desdeFilaSala(fila),
    cantidadJugadores: fila.sala_participantes?.[0]?.count ?? 0,
  }));

  const comoJugador = (resPart.data || [])
    .filter((row) => row.sala)
    .map((row) => ({
      ...desdeFilaSala(row.sala),
      participanteId: row.id,
      personajeId: row.personaje_id,
      cantidadJugadores: row.sala.sala_participantes?.[0]?.count ?? 0,
    }));

  return { comoDM, comoJugador };
}

export async function crearSala({ nombre, codigo, dmId }) {
  if (!dmId) throw new Error('Sesión no iniciada para crear sala.');
  const codigoFinal = (codigo || generarCodigoSala()).trim().toUpperCase();

  const { data, error } = await supabase
    .from('salas')
    .insert({
      nombre: nombre.trim(),
      codigo: codigoFinal,
      dm_id: dmId,
      estado: 'activa',
      ronda: 1,
      turno_activo_id: null,
      orden_turnos: [],
    })
    .select('*')
    .single();

  if (error) throw error;
  return { ...desdeFilaSala(data), cantidadJugadores: 0 };
}

export async function buscarSalaPorCodigo(codigo) {
  const limpio = (codigo || '').trim().toUpperCase();
  if (!limpio) return null;

  const { data, error } = await supabase
    .from('salas')
    .select('*')
    .eq('codigo', limpio)
    .maybeSingle();

  if (error) throw error;
  return data ? desdeFilaSala(data) : null;
}

export async function eliminarSala(id) {
  if (!id) throw new Error('Falta el ID de la sala.');
  const { error } = await supabase.from('salas').delete().eq('id', id);
  if (error) throw error;
}

export async function obtenerEstadoSala(codigo) {
  const sala = await buscarSalaPorCodigo(codigo);
  if (!sala) return null;

  const [participantes, enemigos, tiradas] = await Promise.all([
    obtenerParticipantesSala(sala.id),
    obtenerEnemigosSala(sala.id),
    obtenerTiradasSala(sala.id, 25),
  ]);

  return { sala, participantes, enemigos, tiradas };
}

export async function actualizarTurnoSala(salaId, { ronda, turnoActivoId, ordenTurnos }) {
  if (!salaId) throw new Error('Falta el ID de la sala.');

  const payload = {};
  if (typeof ronda === 'number') payload.ronda = Math.max(1, ronda);
  if (turnoActivoId !== undefined) payload.turno_activo_id = turnoActivoId;
  if (Array.isArray(ordenTurnos)) payload.orden_turnos = ordenTurnos;

  const { data, error } = await supabase
    .from('salas')
    .update(payload)
    .eq('id', salaId)
    .select('*')
    .single();

  if (error) throw error;
  return desdeFilaSala(data);
}
