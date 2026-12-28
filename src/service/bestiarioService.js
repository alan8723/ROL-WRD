import { supabase } from '../utils/supabaseClient';

function desdeFilaBestiario(fila) {
  return {
    id: fila.id,
    ownerId: fila.owner_id,
    nombre: fila.nombre ?? '',
    vidaMax: Number(fila.vida_max) || 1,
    manaMax: Number(fila.mana_max) || 0,
    ca: Number(fila.ca) || 0,
    movimiento: fila.movimiento ?? '30m',
    notas: fila.notas ?? '',
    createdAt: fila.created_at,
  };
}

export async function obtenerBestiarioUsuario(userId) {
  if (!userId) return [];

  const { data, error } = await supabase
    .from('bestiario')
    .select('*')
    .eq('owner_id', userId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data || []).map(desdeFilaBestiario);
}

export async function crearPlantillaBestiario(plantilla, userId) {
  if (!userId) throw new Error('Sesión no iniciada para guardar en el bestiario.');

  const payload = {
    owner_id: userId,
    nombre: plantilla.nombre.trim(),
    vida_max: Math.max(1, Number(plantilla.vidaMax) || 1),
    mana_max: Math.max(0, Number(plantilla.manaMax) || 0),
    ca: Math.max(0, Number(plantilla.ca) || 0),
    movimiento: (plantilla.movimiento || '30m').trim(),
    notas: (plantilla.notas || '').trim(),
  };

  const { data, error } = await supabase
    .from('bestiario')
    .insert(payload)
    .select('*')
    .single();

  if (error) throw error;
  return desdeFilaBestiario(data);
}

export async function eliminarPlantillaBestiarioDB(id) {
  if (!id) throw new Error('Falta el ID de la plantilla a eliminar.');

  const { error } = await supabase.from('bestiario').delete().eq('id', id);
  if (error) throw error;
}
