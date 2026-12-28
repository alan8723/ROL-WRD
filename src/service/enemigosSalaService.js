import { supabase } from '../utils/supabaseClient';

export function desdeFilaEnemigo(fila) {
  return {
    id: fila.id,
    salaId: fila.sala_id,
    nombre: fila.nombre ?? '',
    vidaActual: Number(fila.vida_actual) || 0,
    vidaMax: Number(fila.vida_max) || 1,
    manaActual: Number(fila.mana_actual) || 0,
    manaMax: Number(fila.mana_max) || 0,
    ca: Number(fila.ca) || 0,
    movimiento: fila.movimiento ?? '30m',
    visibleParaJugadores: Boolean(fila.visible_para_jugadores),
    orden: Number(fila.orden) || 0,
    createdAt: fila.created_at,
    updatedAt: fila.updated_at,
  };
}

export async function obtenerEnemigosSala(salaId) {
  if (!salaId) return [];

  const { data, error } = await supabase
    .from('enemigos_sala')
    .select('*')
    .eq('sala_id', salaId)
    .order('orden', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data || []).map(desdeFilaEnemigo);
}

export async function agregarEnemigoSala(salaId, enemigo) {
  if (!salaId) throw new Error('Falta el ID de la sala.');

  const vidaMax = Math.max(1, Number(enemigo.vidaMax) || 1);
  const manaMax = Math.max(0, Number(enemigo.manaMax) || 0);
  const payload = {
    sala_id: salaId,
    nombre: (enemigo.nombre || 'Enemigo').trim(),
    vida_max: vidaMax,
    vida_actual:
      typeof enemigo.vidaActual === 'number'
        ? Math.max(0, Math.min(vidaMax, enemigo.vidaActual))
        : vidaMax,
    mana_max: manaMax,
    mana_actual:
      typeof enemigo.manaActual === 'number'
        ? Math.max(0, Math.min(manaMax, enemigo.manaActual))
        : manaMax,
    ca: Math.max(0, Number(enemigo.ca) || 0),
    movimiento: (enemigo.movimiento || '30m').trim(),
    visible_para_jugadores: Boolean(enemigo.visibleParaJugadores),
    orden: Number(enemigo.orden) || 0,
  };

  const { data, error } = await supabase
    .from('enemigos_sala')
    .insert(payload)
    .select('*')
    .single();

  if (error) throw error;
  return desdeFilaEnemigo(data);
}

export async function actualizarEnemigoSala(id, cambios) {
  if (!id) throw new Error('Falta el ID del enemigo.');

  const payload = {};
  if (typeof cambios.vidaActual === 'number') payload.vida_actual = Math.max(0, cambios.vidaActual);
  if (typeof cambios.manaActual === 'number') payload.mana_actual = Math.max(0, cambios.manaActual);
  if (typeof cambios.visibleParaJugadores === 'boolean') {
    payload.visible_para_jugadores = cambios.visibleParaJugadores;
  }
  if (typeof cambios.orden === 'number') payload.orden = cambios.orden;
  if (typeof cambios.nombre === 'string') payload.nombre = cambios.nombre.trim();

  const { data, error } = await supabase
    .from('enemigos_sala')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw error;
  return desdeFilaEnemigo(data);
}

export async function eliminarEnemigoSala(id) {
  if (!id) throw new Error('Falta el ID del enemigo.');

  const { error } = await supabase.from('enemigos_sala').delete().eq('id', id);
  if (error) throw error;
}
