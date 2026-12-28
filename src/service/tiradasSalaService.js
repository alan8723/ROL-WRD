import { supabase } from '../utils/supabaseClient';

export function desdeFilaTirada(fila) {
  const valores = Array.isArray(fila.valores) ? fila.valores : [];
  const esCritico = Boolean(fila.es_critico);
  const esPifia = Boolean(fila.es_pifia);
  const hora = fila.created_at
    ? new Date(fila.created_at).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : '';

  return {
    id: fila.id,
    salaId: fila.sala_id,
    userId: fila.user_id,
    lanzador: fila.lanzador ?? 'DM',
    cantidad: Number(fila.cantidad) || 1,
    caras: Number(fila.caras) || 20,
    modificador: Number(fila.modificador) || 0,
    valores,
    total: Number(fila.total) || 0,
    esCritico: esCritico && !esPifia,
    esPifia: esPifia && !esCritico,
    esMixto: esCritico && esPifia,
    hora,
    createdAt: fila.created_at,
  };
}

export async function obtenerTiradasSala(salaId, limite = 25) {
  if (!salaId) return [];

  const { data, error } = await supabase
    .from('tiradas_sala')
    .select('*')
    .eq('sala_id', salaId)
    .order('created_at', { ascending: false })
    .limit(limite);

  if (error) throw error;
  return (data || []).map(desdeFilaTirada);
}

export async function registrarTiradaSala({ salaId, userId, tirada }) {
  if (!salaId) throw new Error('Falta el ID de la sala.');
  if (!userId) throw new Error('Sesión no iniciada para registrar tiradas.');

  const payload = {
    sala_id: salaId,
    user_id: userId,
    lanzador: tirada.lanzador || 'DM',
    cantidad: Number(tirada.cantidad) || 1,
    caras: Number(tirada.caras) || 20,
    modificador: Number(tirada.modificador) || 0,
    valores: Array.isArray(tirada.valores) ? tirada.valores : [],
    total: Number(tirada.total) || 0,
    es_critico: Boolean(tirada.esCritico || tirada.esMixto),
    es_pifia: Boolean(tirada.esPifia || tirada.esMixto),
  };

  const { data, error } = await supabase
    .from('tiradas_sala')
    .insert(payload)
    .select('*')
    .single();

  if (error) throw error;
  return desdeFilaTirada(data);
}

export async function limpiarTiradasSala(salaId) {
  if (!salaId) throw new Error('Falta el ID de la sala.');

  const { error } = await supabase
    .from('tiradas_sala')
    .delete()
    .eq('sala_id', salaId);

  if (error) throw error;
}
