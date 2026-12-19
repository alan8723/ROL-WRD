export const DADOS_DISPONIBLES = [3, 4, 6, 8, 10, 12, 20];
export const MIN_CANTIDAD_DADOS = 1;
export const MAX_CANTIDAD_DADOS = 10;

export function lanzarDados({ cantidad = 1, caras = 20, modificador = 0, lanzador = 'DM' }) {
  const cantSegura = Math.max(
    MIN_CANTIDAD_DADOS,
    Math.min(MAX_CANTIDAD_DADOS, parseInt(cantidad, 10) || 1)
  );
  const carasSeguras = DADOS_DISPONIBLES.includes(Number(caras)) ? Number(caras) : 20;
  const modSeguro = parseInt(modificador, 10) || 0;

  const valores = Array.from(
    { length: cantSegura },
    () => Math.floor(Math.random() * carasSeguras) + 1
  );
  const sumaBase = valores.reduce((acc, v) => acc + v, 0);
  const total = sumaBase + modSeguro;

  const hayCriticoD20 = carasSeguras === 20 && valores.includes(20);
  const hayPifiaD20 = carasSeguras === 20 && valores.includes(1);

  return {
    id: crypto.randomUUID(),
    cantidad: cantSegura,
    caras: carasSeguras,
    modificador: modSeguro,
    valores,
    sumaBase,
    total,
    lanzador: lanzador || 'DM',
    esCritico: hayCriticoD20 && !hayPifiaD20,
    esPifia: hayPifiaD20 && !hayCriticoD20,
    esMixto: hayCriticoD20 && hayPifiaD20,
    hora: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  };
}

export function formatearModificador(mod) {
  if (!mod) return '';
  return mod > 0 ? `+${mod}` : `${mod}`;
}

export function formatearFormula({ cantidad, caras, modificador }) {
  const base = `${cantidad}d${caras}`;
  if (!modificador) return base;
  return modificador > 0 ? `${base} + ${modificador}` : `${base} - ${Math.abs(modificador)}`;
}
