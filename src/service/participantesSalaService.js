import { supabase } from '../utils/supabaseClient';
import { desdeFilaDB as desdeFilaPersonaje } from './personajeService';
import { obtenerMaximosPersonaje } from '../utils/salaRecursos';

export function desdeFilaParticipante(fila) {
  return {
    id: fila.id,
    salaId: fila.sala_id,
    userId: fila.user_id,
    personajeId: fila.personaje_id,
    rol: fila.rol ?? 'jugador',
    vidaActual: Number(fila.vida_actual) || 0,
    manaActual: Number(fila.mana_actual) || 0,
    createdAt: fila.created_at,
    personaje: fila.personaje ? desdeFilaPersonaje(fila.personaje) : null,
  };
}

export async function obtenerParticipantesSala(salaId) {
  if (!salaId) return [];

  const { data, error } = await supabase
    .from('sala_participantes')
    .select('*, personaje:personajes(*)')
    .eq('sala_id', salaId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data || []).map(desdeFilaParticipante);
}

export async function obtenerParticipantePorId(participanteId) {
  if (!participanteId) return null;

  const { data, error } = await supabase
    .from('sala_participantes')
    .select('*, personaje:personajes(*)')
    .eq('id', participanteId)
    .maybeSingle();

  if (error) throw error;
  return data ? desdeFilaParticipante(data) : null;
}

export async function unirseASala({ salaId, userId, personaje }) {
  if (!salaId || !userId || !personaje?.id) {
    throw new Error('Datos incompletos para unirse a la sala.');
  }

  const { data: existente, error: errBusca } = await supabase
    .from('sala_participantes')
    .select('*, personaje:personajes(*)')
    .eq('sala_id', salaId)
    .eq('personaje_id', personaje.id)
    .maybeSingle();

  if (errBusca) throw errBusca;
  if (existente) return desdeFilaParticipante(existente);

  const max = obtenerMaximosPersonaje(personaje);
  const { data, error } = await supabase
    .from('sala_participantes')
    .insert({
      sala_id: salaId,
      user_id: userId,
      personaje_id: personaje.id,
      rol: 'jugador',
      vida_actual: max.vida,
      mana_actual: max.mana,
    })
    .select('*, personaje:personajes(*)')
    .single();

  if (error) throw error;
  return desdeFilaParticipante(data);
}

export async function actualizarRecursosParticipante(
  participanteId,
  { vidaActual, manaActual }
) {
  if (!participanteId) throw new Error('Falta el ID del participante.');

  const payload = {};
  if (typeof vidaActual === 'number') payload.vida_actual = Math.max(0, vidaActual);
  if (typeof manaActual === 'number') payload.mana_actual = Math.max(0, manaActual);

  const { data, error } = await supabase
    .from('sala_participantes')
    .update(payload)
    .eq('id', participanteId)
    .select('*')
    .single();

  if (error) throw error;
  return desdeFilaParticipante(data);
}
