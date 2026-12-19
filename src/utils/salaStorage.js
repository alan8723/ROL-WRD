const SALA_SESION_KEY = 'sistema_ix_sala_sesion';

export function cargarSesionSala() {
  try {
    const raw = localStorage.getItem(SALA_SESION_KEY);
    if (!raw) return { recursosJugadores: {}, enemigosActivos: [] };
    const parsed = JSON.parse(raw);
    return {
      recursosJugadores: parsed.recursosJugadores || {},
      enemigosActivos: Array.isArray(parsed.enemigosActivos)
        ? parsed.enemigosActivos
        : [],
    };
  } catch (error) {
    console.error('Error al cargar sesión de la sala:', error);
    return { recursosJugadores: {}, enemigosActivos: [] };
  }
}

export function guardarSesionSala({ recursosJugadores, enemigosActivos }) {
  try {
    localStorage.setItem(
      SALA_SESION_KEY,
      JSON.stringify({ recursosJugadores, enemigosActivos })
    );
  } catch (error) {
    console.error('Error al guardar sesión de la sala:', error);
  }
}
