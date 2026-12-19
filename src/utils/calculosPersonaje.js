import { datosRazas, datosClases, datosDotes, datosRasgos } from '../data';

export function calcularPuntosAtrDisponibles(nivel, atributos) {
  const totalGastados =
    (atributos.fisico - 1) +
    (atributos.capacidad - 1) +
    (atributos.constitucion - 1);
  return nivel - totalGastados;
}

export function calcularBonosRasgos(rasgosActivos) {
  const acumulados = {
    fuerza: 0,
    destreza: 0,
    carisma: 0,
    sabiduria: 0,
    resistencia: 0,
    canalizacion: 0,
    vida: 0,
    mana: 0,
  };

  rasgosActivos.forEach((idRasgo) => {
    const bonos = datosRasgos[idRasgo]?.bonos;
    if (bonos) {
      Object.entries(bonos).forEach(([clave, valor]) => {
        acumulados[clave] = (acumulados[clave] || 0) + valor;
      });
    }
  });

  return acumulados;
}

export function calcularSubatributoTotal(sub, personaje, bonosRasgos) {
  const bonosRaza = datosRazas[personaje.raza]?.bonos || {};
  const bonosClase = datosClases[personaje.clase]?.bonos || {};
  const suma =
    (personaje.subatributos[sub] || 0) +
    (bonosRaza[sub] || 0) +
    (bonosClase[sub] || 0) +
    (bonosRasgos[sub] || 0);
  return Math.min(suma, 10);
}

export function calcularVidaTotal(personaje, resistenciaTotal, bonosRasgos) {
  const bonosClase = datosClases[personaje.clase]?.bonos || {};
  const suma =
    personaje.nivel +
    personaje.atributos.constitucion +
    resistenciaTotal * 2 +
    (bonosClase.vida || 0) +
    (bonosRasgos.vida || 0);
  return Math.max(1, suma);
}

export function calcularManaTotal(personaje, bonosRasgos) {
  const manaBase = datosRazas[personaje.raza]?.detalles?.manaBase || 0;
  const bonosClase = datosClases[personaje.clase]?.bonos || {};
  const suma = manaBase + (bonosClase.mana || 0) + (bonosRasgos.mana || 0);
  return Math.max(0, suma);
}

export function generarTextoPasivas(personaje) {
  let texto = '';

  if (personaje.raza && datosRazas[personaje.raza]) {
    const infoRaza = datosRazas[personaje.raza];
    texto += `--- RAZA (${infoRaza.nombre}) ---\n`;
    texto += `Tamaño: ${infoRaza.detalles.tamano}\n`;
    texto += `Habilidad: ${infoRaza.habilidad}\n`;
    texto += `Idiomas: ${infoRaza.idiomas}\n\n`;
  }

  if (personaje.dotesActivos.length > 0) {
    texto += `--- DOTE DE RAZA ---\n`;
    personaje.dotesActivos.forEach((idDote) => {
      if (datosDotes[idDote]) {
        texto += `• ${datosDotes[idDote].nombre}: ${datosDotes[idDote].efecto}\n`;
      }
    });
    texto += `\n`;
  }

  if (personaje.rasgosActivos.length > 0) {
    texto += `--- RASGOS ---\n`;
    personaje.rasgosActivos.forEach((idRasgo) => {
      const rasgo = datosRasgos[idRasgo];
      if (rasgo && rasgo.efecto) {
        texto += `• ${rasgo.nombre}: ${rasgo.efecto}\n`;
      }
    });
  }

  return texto.trim();
}
