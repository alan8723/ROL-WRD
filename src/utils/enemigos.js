export function calcularNombreInstancia(nombreBase, enemigosActuales = []) {
  const baseLimpia = (nombreBase || 'Enemigo').trim();
  const baseLower = baseLimpia.toLowerCase();

  let maxNumero = 0;
  enemigosActuales.forEach((enemigo) => {
    const nombre = (enemigo.nombre || '').trim();
    const match = nombre.match(/^(.*?)\s+(\d+)$/);
    if (match && match[1].trim().toLowerCase() === baseLower) {
      maxNumero = Math.max(maxNumero, parseInt(match[2], 10) || 0);
    } else if (nombre.toLowerCase() === baseLower) {
      maxNumero = Math.max(maxNumero, 1);
    }
  });

  return `${baseLimpia} ${maxNumero + 1}`;
}

export function construirDatosEnemigoSala(plantilla, enemigosActuales = []) {
  const vidaMax = Math.max(1, Number(plantilla.vidaMax) || 1);
  const manaMax = Math.max(0, Number(plantilla.manaMax) || 0);
  const maxOrden = enemigosActuales.reduce(
    (max, e) => Math.max(max, Number(e.orden) || 0),
    0
  );

  return {
    nombre: calcularNombreInstancia(plantilla.nombre, enemigosActuales),
    vidaMax,
    vidaActual: vidaMax,
    manaMax,
    manaActual: manaMax,
    ca: Math.max(0, Number(plantilla.ca) || 0),
    movimiento: (plantilla.movimiento || '30m').trim(),
    visibleParaJugadores: Boolean(plantilla.visibleParaJugadores),
    orden: maxOrden + 1,
  };
}
