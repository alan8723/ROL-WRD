export const datosRasgos = {
  // SABIDURÍA
  conocimiento_divino: {
    nombre: 'Conocimiento Divino',
    bonos: { sabiduria: 1 },
    efecto: 'Ventaja en tiradas para identificar rituales o reliquias. Reconoces templos y costumbres.',
  },
  erudicion_historica: {
    nombre: 'Erudición Histórica',
    bonos: { sabiduria: 2, destreza: -1 },
    efecto: 'Ventaja en tiradas de información histórica. El DM puede darte pistas extra.',
  },
  disciplina: {
    nombre: 'Disciplina',
    bonos: { sabiduria: 1 },
    efecto: 'Ignoras la primera fuente de miedo, provocación o control mental que recibas en cada combate.',
  },
  perspicacia: {
    nombre: 'Perspicacia',
    bonos: { sabiduria: 1 },
    efecto: 'Obtienes ventaja al detectar mentiras, emociones ocultas o intenciones sospechosas.',
  },
  curioso: {
    nombre: 'Curioso',
    bonos: { sabiduria: 1 },
    efecto: 'Ventaja al investigar objetos desconocidos. El DM puede pedirte una tirada para resistir el impulso de explorar.',
  },
  investigador: {
    nombre: 'Investigador',
    bonos: { sabiduria: 1 },
    efecto: 'Ventaja para analizar objetos, pistas y mecanismos.',
  },
  estratega: {
    nombre: 'Estratega',
    bonos: { sabiduria: 1 },
    efecto: 'Una vez por combate puedes repetir una tirada de iniciativa.',
  },
  prudente: {
    nombre: 'Prudente',
    bonos: { sabiduria: 1 },
    efecto: 'Siempre actúas después del primer turno de combate.',
  },

  // CARISMA
  empatia_animal: {
    nombre: 'Empatía Animal',
    bonos: { carisma: 1 },
    efecto: 'Ventaja para calmar animales. Rara vez te consideran amenaza.',
  },
  fumador: {
    nombre: 'Fumador',
    bonos: { carisma: 1 },
    efecto: 'Si fumaste en los últimos 30 min: no puedes ser sorprendido y tu primera tirada tiene ventaja. Si no: desventaja en todas las tiradas.',
  },
  codicioso: {
    nombre: 'Codicioso',
    bonos: { carisma: 1 },
    efecto: 'Obtienes un 20% más de oro al vender objetos. Te cuesta rechazar tesoros o recompensas valiosas.',
  },
  buena_reputacion: {
    nombre: 'Buena Reputación',
    bonos: { carisma: 1 },
    efecto: 'Ventaja en primeras interacciones con personas humildes. Es más fácil conseguir alojamiento o comida básica.',
  },
  interpretacion: {
    nombre: 'Interpretación',
    bonos: { carisma: 1 },
    efecto: 'Las actuaciones artísticas tienen ventaja cuando intentan impresionar a un público.',
  },
  engano: {
    nombre: 'Engaño',
    bonos: { carisma: 2, sabiduria: -1 },
    efecto: 'Ventaja al intentar engañar.',
  },
  diplomatico: {
    nombre: 'Diplomático',
    bonos: { carisma: 1 },
    efecto: 'La primera negociación con un NPC comienza con actitud neutral, salvo que la historia indique lo contrario.',
  },

  // FUERZA
  atleta: {
    nombre: 'Atleta',
    bonos: { fuerza: 1, destreza: 1, sabiduria: -1 },
    efecto: 'La primera tirada física es con ventaja. Se reinicia tras un descanso.',
  },
  forzudo: {
    nombre: 'Forzudo',
    bonos: { fuerza: 2, destreza: -1 },
    efecto: 'Ventaja al empujar, levantar o romper objetos.',
  },
  intimidante: {
    nombre: 'Intimidante',
    bonos: { fuerza: 1 },
    efecto: 'Obtienes ventaja al intimidar mediante presencia física.',
  },
  temerario: {
    nombre: 'Temerario',
    bonos: { fuerza: 1 },
    efecto: 'No puedes retirarte voluntariamente del combate mientras un aliado siga luchando.',
  },
  rompehuesos: {
    nombre: 'Rompehuesos',
    bonos: { fuerza: 1 },
    efecto: 'Sabes aprovechar tu fuerza. Cuando impactas con un ataque contundente, el crítico aplica aturdido 1 turno.',
  },

  // DESTREZA
  juego_de_manos: {
    nombre: 'Juego de Manos',
    bonos: { destreza: 1, carisma: 1, fuerza: -1 },
    efecto: 'Tienes una acción secundaria adicional.',
  },
  escalador: {
    nombre: 'Escalador',
    bonos: { destreza: 1 },
    efecto: 'Ventaja para trepar, mantener el equilibrio y evitar caídas.',
  },
  reflejos: {
    nombre: 'Reflejos',
    bonos: { destreza: 1 },
    efecto: 'Reaccionas antes que los demás. Una vez por combate, si tu rival falla su ataque, contraatacas.',
  },
  duelista: {
    nombre: 'Duelista',
    bonos: { destreza: 1 },
    efecto: 'Si tienes un solo enemigo en 8 metros, obtienes +50% de daño en el primer ataque cuerpo a cuerpo de cada turno.',
  },
  acrobata: {
    nombre: 'Acróbata',
    bonos: { destreza: 1, fuerza: -1 },
    efecto: 'Las caídas de poca altura no provocan daño y 50% menos de alturas superiores.',
  },

  // RESISTENCIA
  resistente: {
    nombre: 'Resistente',
    bonos: { resistencia: 1 },
    efecto: 'Los daños causados por efectos se reducen al 50%.',
  },
  medicina: {
    nombre: 'Medicina',
    bonos: { resistencia: 1 },
    efecto: 'Las curaciones realizadas por ti recuperan un 50% adicional de vida.',
  },
  supervivencia: {
    nombre: 'Supervivencia',
    bonos: { resistencia: 1 },
    efecto: 'Una vez por combate ignoras un dado de salvación y vuelves a tirar.',
  },
  ultimo_aliento: {
    nombre: 'Último Aliento',
    bonos: { resistencia: 2, destreza: -1 },
    efecto: 'Una vez por descanso, cuando recibes daño que te dejaría con 0 Vida, quedas con 1 Vida.',
  },
  constitucion_de_hierro: {
    nombre: 'Constitución de Hierro',
    bonos: { resistencia: 1 },
    efecto: 'La primera vez que recibes daño durante un combate, reduces ese daño en 1.',
  },

  // CANALIZACIÓN
  paciente: {
    nombre: 'Paciente',
    bonos: { canalizacion: 1 },
    efecto: 'Cuando decides no moverte durante un turno obtienes ventaja en tu siguiente acción.',
  },
  conocimiento_arcano: {
    nombre: 'Conocimiento Arcano',
    bonos: { canalizacion: 1 },
    efecto: 'Ventaja en la primera tirada de sabiduría. Se reinicia luego de un descanso.',
  },
  sobrecarga: {
    nombre: 'Sobrecarga',
    bonos: { canalizacion: 1 },
    efecto: 'Una vez por combate, puedes aumentar en 1 el daño de un hechizo. Después de hacerlo, pierdes tu acción secundaria ese turno.',
  },
  concentracion: {
    nombre: 'Concentración',
    bonos: { canalizacion: 1 },
    efecto: 'Si recibes daño mientras mantienes un hechizo, puedes realizar una tirada de Canalización para evitar perderlo.',
  },

  // OTROS
  caminante: {
    nombre: 'Caminante',
    bonos: {},
    efecto: 'Nunca te pierdes en caminos conocidos. Encuentras alimento y agua suficiente en viajes.',
  },
  pacto_mana: {
    nombre: 'Pacto de Maná',
    bonos: { vida: -4, mana: 3 },
    efecto: 'El primer hechizo de nivel 1 es gratis.',
  },
};
