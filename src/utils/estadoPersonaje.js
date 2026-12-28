import { datosTrasfondos, hijosDe } from '../data';

export const ESTADO_INICIAL_PERSONAJE = {
  nombre: '',
  imagen: '',
  raza: '',
  clase: '',
  trasfondo: '',
  nivel: 1,
  atributos: { fisico: 1, capacidad: 1, constitucion: 1 },
  subatributos: {
    fuerza: 0,
    destreza: 0,
    carisma: 0,
    sabiduria: 0,
    resistencia: 0,
    canalizacion: 0,
  },
  reservas: { fisico: 1, capacidad: 1, constitucion: 1 },
  dotesActivos: [],
  rasgosActivos: [],
  tecnicas: '',
  hechizos: '',
  armaPrincipal: '',
  armaSecundaria: '',
  armadura: '',
  accesorios: '',
  inventario: '',
  notas: '',
};

export function obtenerMinimosPersonaje(personaje, personajeInicial, modoJugador) {
  if (modoJugador !== 'editar') {
    return {
      nivelMinimo: 1,
      atributosMinimos: ESTADO_INICIAL_PERSONAJE.atributos,
      subatributosMinimos: ESTADO_INICIAL_PERSONAJE.subatributos,
    };
  }
  return {
    nivelMinimo: personaje.nivelMinimo || personajeInicial?.nivel || 1,
    atributosMinimos:
      personaje.atributosBase ||
      personajeInicial?.atributos ||
      ESTADO_INICIAL_PERSONAJE.atributos,
    subatributosMinimos:
      personaje.subatributosBase ||
      personajeInicial?.subatributos ||
      ESTADO_INICIAL_PERSONAJE.subatributos,
  };
}

export function aplicarBajadaNivel(prev) {
  return {
    ...prev,
    nivel: prev.nivel - 1,
    atributos: { fisico: 1, capacidad: 1, constitucion: 1 },
    subatributos: { ...ESTADO_INICIAL_PERSONAJE.subatributos },
    reservas: { fisico: 1, capacidad: 1, constitucion: 1 },
  };
}

export function aplicarRestaAtributo(prev, atr, subatributosMinimos = {}) {
  const nuevoValor = prev.atributos[atr] - 1;
  const nuevosSub = { ...prev.subatributos };
  let gastadosEnHijos = 0;
  hijosDe[atr].forEach((hijo) => {
    const minimo = subatributosMinimos[hijo] || 0;
    nuevosSub[hijo] = minimo;
    gastadosEnHijos += minimo;
  });
  const totalReservaBase = nuevoValor >= 10 ? nuevoValor + 1 : nuevoValor;
  return {
    ...prev,
    atributos: { ...prev.atributos, [atr]: nuevoValor },
    reservas: { ...prev.reservas, [atr]: Math.max(0, totalReservaBase - gastadosEnHijos) },
    subatributos: nuevosSub,
  };
}

export function aplicarCambioTrasfondo(prev, nuevoTrasfondo) {
  const info = nuevoTrasfondo && datosTrasfondos[nuevoTrasfondo];
  const inventario = info
    ? `--- EQUIPO DE TRASFONDO (${info.nombre}) ---\n${info.equipoInicial}\n\n`
    : prev.inventario;
  return { ...prev, trasfondo: nuevoTrasfondo, inventario };
}

export function alternarEnLista(lista, id, limite) {
  const activo = lista.includes(id);
  if (!activo && lista.length >= limite) {
    return { excedido: true, lista };
  }
  return {
    excedido: false,
    lista: activo ? lista.filter((item) => item !== id) : [...lista, id],
  };
}

export function validarYConfirmarCreacion(personaje, modoJugador, onNotificar) {
  if (!personaje.nombre.trim() || !personaje.raza || !personaje.clase) {
    onNotificar?.('Completa al menos Nombre, Raza y Clase antes de guardar.', 'error');
    return false;
  }
  if (modoJugador === 'crear') {
    return window.confirm(
      `¿Seguro que deseas crear a "${personaje.nombre.trim()}"?\n\n` +
        'Una vez guardado, no podrás modificar el nombre, retrato, raza, clase, trasfondo, dote, rasgos ni bajar el nivel o los puntos ya asignados.'
    );
  }
  return true;
}

export function construirPaquetePersonaje({
  personaje,
  vidaTotal,
  manaTotal,
  resistenciaTotal,
  obtenerSubatributoTotal,
  textoPasivasAutomatico,
}) {
  return {
    ...personaje,
    nivelMinimo: Math.max(personaje.nivelMinimo || 1, personaje.nivel),
    atributosBase: { ...personaje.atributos },
    subatributosBase: { ...personaje.subatributos },
    estadisticasCalculadas: {
      vida: vidaTotal,
      mana: manaTotal,
      claseArmadura: 8,
      movimiento: '30m',
      subatributosFinales: {
        fuerza: obtenerSubatributoTotal('fuerza'),
        destreza: obtenerSubatributoTotal('destreza'),
        carisma: obtenerSubatributoTotal('carisma'),
        sabiduria: obtenerSubatributoTotal('sabiduria'),
        resistencia: resistenciaTotal,
        canalizacion: obtenerSubatributoTotal('canalizacion'),
      },
    },
    pasivasGeneradas: textoPasivasAutomatico,
  };
}
