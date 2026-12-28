import { supabase } from '../utils/supabaseClient';

export function desdeFilaDB(fila) {
    return {
        id: fila.id,
        ownerId: fila.owner_id,
        nombre: fila.nombre ?? '',
        imagen: fila.imagen ?? '',
        raza: fila.raza ?? '',
        clase: fila.clase ?? '',
        trasfondo: fila.trasfondo ?? '',
        nivel: fila.nivel ?? 1,
        nivelMinimo: fila.nivel_minimo ?? 1,
        atributos: fila.atributos ?? {},
        atributosBase: fila.atributos_base ?? {},
        subatributos: fila.subatributos ?? {},
        subatributosBase: fila.subatributos_base ?? {},
        reservas: fila.reservas ?? {},
        dotesActivos: fila.dotes_activos ?? [],
        rasgosActivos: fila.rasgos_activos ?? [],
        tecnicas: fila.tecnicas ?? '',
        hechizos: fila.hechizos ?? '',
        pasivasGeneradas: fila.pasivas_generadas ?? '',
        armaPrincipal: fila.arma_principal ?? '',
        armaSecundaria: fila.arma_secundaria ?? '',
        armadura: fila.armadura ?? '',
        accesorios: fila.accesorios ?? '',
        inventario: fila.inventario ?? '',
        notas: fila.notas ?? '',
        estadisticasCalculadas: fila.estadisticas_calculadas ?? {},
        createdAt: fila.created_at,
    };
}

function aFilaDB(personaje, ownerId) {
    const payload = {
        nombre: personaje.nombre ?? 'Sin nombre',
        imagen: personaje.imagen ?? '',
        raza: personaje.raza ?? '',
        clase: personaje.clase ?? '',
        trasfondo: personaje.trasfondo ?? '',
        nivel: Number(personaje.nivel) || 1,
        nivel_minimo: Number(personaje.nivelMinimo) || 1,
        atributos: personaje.atributos ?? {},
        atributos_base: personaje.atributosBase ?? {},
        subatributos: personaje.subatributos ?? {},
        subatributos_base: personaje.subatributosBase ?? {},
        reservas: personaje.reservas ?? {},
        dotes_activos: personaje.dotesActivos ?? [],
        rasgos_activos: personaje.rasgosActivos ?? [],
        tecnicas: personaje.tecnicas ?? '',
        hechizos: personaje.hechizos ?? '',
        pasivas_generadas: personaje.pasivasGeneradas ?? '',
        arma_principal: personaje.armaPrincipal ?? '',
        arma_secundaria: personaje.armaSecundaria ?? '',
        armadura: personaje.armadura ?? '',
        accesorios: personaje.accesorios ?? '',
        inventario: personaje.inventario ?? '',
        notas: personaje.notas ?? '',
        estadisticas_calculadas: personaje.estadisticasCalculadas ?? {},
    };

    if (ownerId) {
        payload.owner_id = ownerId;
    }

    return payload;
}

export async function obtenerPersonajesUsuario(userId) {
    if (!userId) return [];

    const { data, error } = await supabase
        .from('personajes')
        .select('*')
        .eq('owner_id', userId)
        .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []).map(desdeFilaDB);
}

export async function obtenerPersonajePorId(id) {
    if (!id) return null;

    const { data, error } = await supabase
        .from('personajes')
        .select('*')
        .eq('id', id)
        .single();

    if (error) throw error;
    return data ? desdeFilaDB(data) : null;
}

export async function crearPersonaje(personaje, userId) {
    if (!userId) throw new Error('Sesión no iniciada para crear personaje.');

    const { data, error } = await supabase
        .from('personajes')
        .insert(aFilaDB(personaje, userId))
        .select('*')
        .single();

    if (error) throw error;
    return desdeFilaDB(data);
}

export async function actualizarPersonaje(id, personaje) {
    if (!id) throw new Error('Falta el ID del personaje a actualizar.');

    const { data, error } = await supabase
        .from('personajes')
        .update(aFilaDB(personaje))
        .eq('id', id)
        .select('*')
        .single();

    if (error) throw error;
    return desdeFilaDB(data);
}

export async function eliminarPersonaje(id) {
    if (!id) throw new Error('Falta el ID del personaje a eliminar.');

    const { error } = await supabase
        .from('personajes')
        .delete()
        .eq('id', id);

    if (error) throw error;
}
