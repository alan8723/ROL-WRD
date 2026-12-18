// DICCIONARIOS DE REGLAS Y DATOS — SISTEMA IX

export const hijosDe = {
  fisico: ['fuerza', 'destreza'],
  capacidad: ['sabiduria', 'carisma'],
  constitucion: ['resistencia', 'canalizacion'],
};

export const datosRazas = {
  angel: {
    nombre: 'Ángel',
    bonos: { canalizacion: 1 },
    detalles: { tamano: 'Mediano-Alto', manaBase: 14 },
    dotesPermitidos: ['alas', 'resolucion'],
    habilidad: 'Imbuir',
    idiomas: 'Ixiano, Divino',
  },
  demonio: {
    nombre: 'Demonio',
    bonos: { fuerza: 1 },
    detalles: { tamano: 'Alto', manaBase: 18 },
    dotesPermitidos: ['sangre_ardiente', 'piel_demoniaca', 'sed_de_batalla', 'resolucion'],
    habilidad: 'Frenesí',
    idiomas: 'Ixiano, Secrario',
  },
  elfo: {
    nombre: 'Elfo',
    bonos: { sabiduria: 1 },
    detalles: { tamano: 'Mediano', manaBase: 12 },
    dotesPermitidos: ['afinidad_natural', 'resolucion'],
    habilidad: 'Sentidos Agudos (Ventaja en Percepción y rastreo).',
    idiomas: 'Ixiano, Élfico',
  },
  kenko: {
    nombre: 'Kenko',
    bonos: { destreza: 1 },
    detalles: { tamano: 'Mediano', manaBase: 10 },
    dotesPermitidos: ['alas_planeadoras', 'resolucion'],
    habilidad: 'Imitación (Reproduce con precisión voces o sonidos).',
    idiomas: 'Ixiano, Aviar',
  },
  enano: {
    nombre: 'Enano',
    bonos: { resistencia: 1 },
    detalles: { tamano: 'Pequeño', manaBase: 8 },
    dotesPermitidos: ['resolucion'],
    habilidad: 'Visión en la oscuridad.',
    idiomas: 'Ixiano',
  },
};

export const datosClases = {
  guerrero: {
    nombre: 'Guerrero',
    bonos: { fuerza: 2, resistencia: 1, vida: 2, mana: 1 },
  },
  mago: {
    nombre: 'Mago',
    bonos: { sabiduria: 2, canalizacion: 1, vida: 0, mana: 3 },
  },
  cazador: {
    nombre: 'Cazador',
    bonos: { destreza: 2, sabiduria: 1, vida: 2, mana: 2 },
  },
};

export const datosDotes = {
  alas: {
    nombre: 'Alas',
    efecto: 'Tienes la capacidad de volar a mediana altura.',
  },
  sangre_ardiente: {
    nombre: 'Sangre Ardiente',
    efecto: 'Pagas 1 PV para ignorar Debilitamiento, Aturdimiento o Empujones este turno.',
  },
  piel_demoniaca: {
    nombre: 'Piel Demoníaca',
    efecto: 'Reduce en 1 el primer daño recibido cada combate.',
  },
  sed_de_batalla: {
    nombre: 'Sed de Batalla',
    efecto: 'Cada enemigo derrotado recupera 1 punto de Maná.',
  },
  resolucion: {
    nombre: 'Resolución',
    efecto: 'La primera vez que quedes por debajo del 50% de Vida, recuperas 1 Maná.',
  },
  ingenio: {
    nombre: 'Ingenio',
    efecto: 'Una vez por combate puedes repetir una tirada de una Técnica o Hechizo.',
  },
  adaptabilidad: {
    nombre: 'Adaptabilidad',
    efecto: 'En un descanso corto puedes cambiar una Técnica/Hechizo preparada.',
  },
  afinidad_natural: {
    nombre: 'Afinidad Natural',
    efecto: 'El primer hechizo en cada combate cuesta 1 Maná menos (mínimo 1).',
  },
  alas_planeadoras: {
    nombre: 'Alas Planeadoras',
    efecto: 'Puedes planear.',
  },
};

export const datosTrasfondos = {
  acolito: {
    nombre: 'Acólito',
    descripcion:
      'Pasaste tu vida sirviendo en un templo o santuario, realizando rituales, ofrendas y asistiendo a los fieles. Conoces la vida devota y las costumbres religiosas desde adentro, ya sea por fe verdadera o por tradición familiar.',
    equipoInicial: '• Kit de sacerdote',
  },
  animador: {
    nombre: 'Animador',
    descripcion:
      'El público y los escenarios son tu verdadero hogar. Has viajado de plaza en plaza ganándote el pan con música, acrobacias, teatro o relatos, sabiendo siempre cómo captar la atención de una multitud.',
    equipoInicial: '• Kit de animador\n• 1 Instrumento musical a elección\n• 1 Muda de ropa vistosa',
  },
  charlatan: {
    nombre: 'Charlatán',
    descripcion:
      'Sobrevives gracias a tu labia y a tu capacidad para leer lo que los demás desean escuchar. Has vivido de estafas menores, identidades falsas y trucos de confianza, sabiendo cuándo desaparecer antes de que descubran el engaño.',
    equipoInicial: '• Kit de charlatán\n• 1 Muda de ropa común de repuesto',
  },
  criminal: {
    nombre: 'Criminal',
    descripcion:
      'Te has criado al margen de la ley, moviéndote en callejones, tabernas clandestinas o bandas organizadas. Conoces los códigos del bajo mundo, el contrabando y cómo entrar en lugares donde no deberías estar.',
    equipoInicial: '• Kit de ladrón\n• 1 Palanca de hierro pequeña\n• 1 Capa oscura con capucha',
  },
  ermitano: {
    nombre: 'Ermitaño',
    descripcion:
      'Viviste durante años apartado de la sociedad, ya sea en retiros espirituales, cuevas remotas o cabañas aisladas. La soledad te enseñó a bastarte por ti mismo y a observar el mundo con calma y detenimiento.',
    equipoInicial: '• Kit de herboristería\n• 1 Pergamino con notas personales\n• 1 Manta gruesa',
  },
  erudito: {
    nombre: 'Erudito',
    descripcion:
      'Dedicaste tu vida al estudio entre bibliotecas, archivos o academias. Ya sea investigando historia antigua, ciencias naturales o teoría arcana, tu mayor herramienta siempre ha sido el conocimiento escrito.',
    equipoInicial: '• Kit de escribiente\n• 1 Libro de apuntes o investigación\n• 1 Lupa de lectura',
  },
  heroe_del_pueblo: {
    nombre: 'Héroe del Pueblo',
    descripcion:
      'Proveniente de una comunidad humilde de trabajadores, campesinos o artesanos, un suceso decisivo te obligó a dar un paso al frente para defender a los tuyos. La gente común te ve como uno de ellos.',
    equipoInicial: '• Kit de artesano (a elección)\n• 1 Pala o pico de trabajo\n• 1 Muda de ropa de viaje resistente',
  },
  huerfano: {
    nombre: 'Huérfano',
    descripcion:
      'Creciste en las calles de una ciudad sin nadie que velara por ti. Aprendiste desde muy joven a buscar comida, esconderte del peligro y aprovechar cualquier descuido ajeno para sobrevivir un día más.',
    equipoInicial: '• Kit de ladronzuelo\n• 1 Recuerdo personal de tu infancia\n• 1 Muda de ropa desgastada',
  },
  marinero: {
    nombre: 'Marinero',
    descripcion:
      'Pasaste años surcando mares o grandes ríos a bordo de embarcaciones mercantes, pesqueras o de exploración. Conoces el lenguaje de las mareas, el clima y el trabajo duro en cubierta.',
    equipoInicial: '• Kit de navegante\n• 1 Cuerda de cáñamo de 15 metros\n• 1 Catalejo sencillo',
  },
  noble: {
    nombre: 'Noble',
    descripcion:
      'Naciste en el seno de una familia con título, tierras o influencia política. Estás acostumbrado a los protocolos de la alta sociedad, los lujos y el peso que conlleva representar un apellido importante.',
    equipoInicial: '• Kit de etiqueta y correspondencia\n• 1 Muda de ropa fina\n• 1 Anillo o broche con el sello de tu casa',
  },
  salvaje: {
    nombre: 'Salvaje',
    descripcion:
      'Te criaste lejos de las murallas de la civilización, en bosques profundos, estepas o montañas. Conoces los rastros de las bestias, los refugios naturales y cómo sobrevivir a la intemperie.',
    equipoInicial: '• Kit de caza y supervivencia\n• 1 Trampa para animales pequeños\n• 1 Cantimplora reforzada',
  },
  soldado: {
    nombre: 'Soldado',
    descripcion:
      'Formaste parte de un ejército regular, una guardia urbana o una compañía mercenaria. Conoces la disciplina de los campamentos, las marchas forzadas y el mantenimiento básico del equipo de campaña.',
    equipoInicial: '• Kit de campaña militar\n• 1 Insignia de tu antiguo rango o escuadrón\n• 1 Piedra de afilar',
  },
};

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
