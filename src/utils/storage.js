// src/utils/storage.js
const STORAGE_KEY = 'sistema_ix_personajes';

/**
 * Devuelve la lista completa de personajes guardados.
 * Si no hay nada o el JSON se corrompió, devuelve un array vacío.
 */
export function obtenerPersonajes() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (error) {
        console.error('Error al leer personajes de localStorage:', error);
        return [];
    }
}

/**
 * Busca un personaje específico por su ID.
 */
export function obtenerPersonajePorId(id) {
    const lista = obtenerPersonajes();
    return lista.find((p) => p.id === id) || null;
}

/**
 * Crea un personaje nuevo (si no tiene id) o actualiza uno existente (si ya tiene id).
 * Devuelve el objeto guardado con su id y fecha actualizados.
 */
export function guardarPersonaje(personaje) {
    const lista = obtenerPersonajes();
    const ahora = new Date().toISOString();

    if (!personaje.id) {
        // --- CREACIÓN ---
        const nuevoPersonaje = {
            ...personaje,
            id: crypto.randomUUID(),
            // Congelamos estos valores como "base" para que luego no se puedan bajar
            nivelMinimo: personaje.nivel,
            atributosBase: { ...personaje.atributos },
            subatributosBase: { ...personaje.subatributos },
            fechaCreacion: ahora,
            fechaActualizacion: ahora,
        };

        lista.push(nuevoPersonaje);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
        return nuevoPersonaje;
    }

    // --- ACTUALIZACIÓN ---
    const indice = lista.findIndex((p) => p.id === personaje.id);
    const actualizado = {
        ...personaje,
        // Al confirmar un guardado, el nuevo nivel y los puntos repartidos pasan a ser el piso
        nivelMinimo: Math.max(personaje.nivelMinimo || 1, personaje.nivel),
        atributosBase: { ...personaje.atributos },
        subatributosBase: { ...personaje.subatributos },
        fechaActualizacion: ahora,
    };

    if (indice !== -1) {
        lista[indice] = actualizado;
    } else {
        lista.push(actualizado);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    return actualizado;
}

/**
 * Elimina un personaje por su ID y devuelve la lista actualizada.
 */
export function eliminarPersonaje(id) {
    const listaFiltrada = obtenerPersonajes().filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listaFiltrada));
    return listaFiltrada;
}
