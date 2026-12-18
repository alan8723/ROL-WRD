import { useState, useEffect, useMemo } from 'react';
import { datosTrasfondos, hijosDe } from '../../data';
import {
  calcularPuntosAtrDisponibles,
  calcularBonosRasgos,
  calcularSubatributoTotal,
  calcularVidaTotal,
  calcularManaTotal,
  generarTextoPasivas,
} from '../../utils/calculosPersonaje';
import { InfoBasica } from './InfoBasica';
import { TrasfondoYDotes } from './TrasfondoYDotes';
import { SelectorRasgos } from './SelectorRasgos';
import { EstadisticasCombate } from './EstadisticasCombate';
import { GridAtributos } from './GridAtributos';
import { EquipoEInventario } from './EquipoEInventario';
import './HojaPersonaje.css';

const ESTADO_INICIAL_PERSONAJE = {
  nombre: '',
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

export function HojaPersonaje({
  hayCambiosSinGuardar,
  setHayCambiosSinGuardar,
  onNotificar,
}) {
  const [personaje, setPersonaje] = useState(ESTADO_INICIAL_PERSONAJE);

  // Advertencia nativa del navegador al cerrar pestaña o recargar si hay cambios sin guardar
  useEffect(() => {
    const manejarAntesDeSalir = (evento) => {
      if (!hayCambiosSinGuardar) return;
      evento.preventDefault();
      evento.returnValue = '';
    };

    window.addEventListener('beforeunload', manejarAntesDeSalir);
    return () => window.removeEventListener('beforeunload', manejarAntesDeSalir);
  }, [hayCambiosSinGuardar]);

  const actualizarPersonaje = (updater) => {
    setPersonaje((prev) =>
      typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }
    );
    setHayCambiosSinGuardar(true);
  };

  // --- CÁLCULOS DERIVADOS ---
  const puntosAtrDisponibles = useMemo(
    () => calcularPuntosAtrDisponibles(personaje.nivel, personaje.atributos),
    [personaje.nivel, personaje.atributos]
  );

  const bonosRasgos = useMemo(
    () => calcularBonosRasgos(personaje.rasgosActivos),
    [personaje.rasgosActivos]
  );

  const obtenerSubatributoTotal = (sub) =>
    calcularSubatributoTotal(sub, personaje, bonosRasgos);

  const resistenciaTotal = obtenerSubatributoTotal('resistencia');

  const vidaTotal = useMemo(
    () => calcularVidaTotal(personaje, resistenciaTotal, bonosRasgos),
    [personaje, resistenciaTotal, bonosRasgos]
  );

  const manaTotal = useMemo(
    () => calcularManaTotal(personaje, bonosRasgos),
    [personaje, bonosRasgos]
  );

  const textoPasivasAutomatico = useMemo(
    () => generarTextoPasivas(personaje),
    [personaje]
  );

  // --- MANEJADORES DE EVENTOS ---
  const cambiarNivel = (delta) => {
    if (delta > 0 && personaje.nivel < 20) {
      actualizarPersonaje((prev) => ({ ...prev, nivel: prev.nivel + 1 }));
    } else if (delta < 0 && personaje.nivel > 1) {
      actualizarPersonaje((prev) => ({
        ...prev,
        nivel: prev.nivel - 1,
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
      }));
      onNotificar?.('Puntos de atributos reiniciados al bajar de nivel.', 'info');
    }
  };

  const sumarAtributo = (atr) => {
    if (puntosAtrDisponibles > 0 && personaje.atributos[atr] < 10) {
      const nuevoValor = personaje.atributos[atr] + 1;
      const gananciaHija = nuevoValor === 10 ? 2 : 1;
      actualizarPersonaje((prev) => ({
        ...prev,
        atributos: { ...prev.atributos, [atr]: nuevoValor },
        reservas: { ...prev.reservas, [atr]: prev.reservas[atr] + gananciaHija },
      }));
    }
  };

  const restarAtributo = (atr) => {
    if (personaje.atributos[atr] > 1) {
      const nuevoValor = personaje.atributos[atr] - 1;
      const nuevosSub = { ...personaje.subatributos };
      hijosDe[atr].forEach((hijo) => {
        nuevosSub[hijo] = 0;
      });
      actualizarPersonaje((prev) => ({
        ...prev,
        atributos: { ...prev.atributos, [atr]: nuevoValor },
        reservas: { ...prev.reservas, [atr]: nuevoValor },
        subatributos: nuevosSub,
      }));
    }
  };

  const sumarSubatributo = (sub, padre) => {
    if (personaje.reservas[padre] > 0 && obtenerSubatributoTotal(sub) < 10) {
      actualizarPersonaje((prev) => ({
        ...prev,
        subatributos: { ...prev.subatributos, [sub]: prev.subatributos[sub] + 1 },
        reservas: { ...prev.reservas, [padre]: prev.reservas[padre] - 1 },
      }));
    }
  };

  const restarSubatributo = (sub, padre) => {
    if (personaje.subatributos[sub] > 0) {
      actualizarPersonaje((prev) => ({
        ...prev,
        subatributos: { ...prev.subatributos, [sub]: prev.subatributos[sub] - 1 },
        reservas: { ...prev.reservas, [padre]: prev.reservas[padre] + 1 },
      }));
    }
  };

  const manejarCambioRaza = (nuevaRaza) => {
    actualizarPersonaje((prev) => ({
      ...prev,
      raza: nuevaRaza,
      dotesActivos: [],
    }));
  };

  const manejarCambioTrasfondo = (nuevoTrasfondo) => {
    actualizarPersonaje((prev) => {
      let nuevoInventario = prev.inventario;
      if (nuevoTrasfondo && datosTrasfondos[nuevoTrasfondo]) {
        const info = datosTrasfondos[nuevoTrasfondo];
        nuevoInventario = `--- EQUIPO DE TRASFONDO (${info.nombre}) ---\n${info.equipoInicial}\n\n`;
      }
      return {
        ...prev,
        trasfondo: nuevoTrasfondo,
        inventario: nuevoInventario,
      };
    });
  };

  const toggleDote = (idDote) => {
    const yaSeleccionado = personaje.dotesActivos.includes(idDote);
    if (yaSeleccionado) {
      actualizarPersonaje((prev) => ({
        ...prev,
        dotesActivos: prev.dotesActivos.filter((d) => d !== idDote),
      }));
    } else {
      if (personaje.dotesActivos.length >= 1) {
        onNotificar?.('Solo puedes elegir 1 Dote de raza.', 'error');
        return;
      }
      actualizarPersonaje((prev) => ({
        ...prev,
        dotesActivos: [...prev.dotesActivos, idDote],
      }));
    }
  };

  const toggleRasgo = (idRasgo) => {
    const yaSeleccionado = personaje.rasgosActivos.includes(idRasgo);
    if (yaSeleccionado) {
      actualizarPersonaje((prev) => ({
        ...prev,
        rasgosActivos: prev.rasgosActivos.filter((r) => r !== idRasgo),
      }));
    } else {
      if (personaje.rasgosActivos.length >= 5) {
        onNotificar?.('Has alcanzado el límite máximo de 5 rasgos.', 'error');
        return;
      }
      actualizarPersonaje((prev) => ({
        ...prev,
        rasgosActivos: [...prev.rasgosActivos, idRasgo],
      }));
    }
  };

  const guardarPersonajeLocal = () => {
    const paquetePersonaje = {
      ...personaje,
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
      fechaGuardado: new Date().toISOString(),
    };

    localStorage.setItem('sistema_ix_personaje_borrador', JSON.stringify(paquetePersonaje));
    setHayCambiosSinGuardar(false);
    onNotificar?.(
      `¡Personaje "${personaje.nombre || 'Sin nombre'}" guardado localmente!`,
      'exito'
    );
  };

  const reiniciarHoja = () => {
    if (
      hayCambiosSinGuardar &&
      !window.confirm('¿Seguro que deseas limpiar toda la hoja? Se perderán los datos actuales.')
    ) {
      return;
    }
    setPersonaje(ESTADO_INICIAL_PERSONAJE);
    setHayCambiosSinGuardar(false);
    onNotificar?.('Hoja reiniciada.', 'info');
  };

  return (
    <div className="hoja-personaje">
      <header className="header-hoja">
        <h1>HOJA DE PERSONAJE — SISTEMA IX</h1>
        <div className="acciones-header-hoja">
          <button
            type="button"
            className="btn-hoja btn-guardar-hoja"
            onClick={guardarPersonajeLocal}
          >
            Guardar Personaje
          </button>
          <button type="button" className="btn-hoja btn-limpiar-hoja" onClick={reiniciarHoja}>
            Limpiar Hoja
          </button>
          <span className="estado-guardado">
            {hayCambiosSinGuardar ? '• Cambios sin guardar' : '✓ Todo guardado'}
          </span>
        </div>
      </header>

      <InfoBasica
        nombre={personaje.nombre}
        raza={personaje.raza}
        clase={personaje.clase}
        nivel={personaje.nivel}
        onActualizar={actualizarPersonaje}
        onCambiarRaza={manejarCambioRaza}
        onCambiarNivel={cambiarNivel}
      />

      <TrasfondoYDotes
        raza={personaje.raza}
        trasfondo={personaje.trasfondo}
        dotesActivos={personaje.dotesActivos}
        onCambiarTrasfondo={manejarCambioTrasfondo}
        onToggleDote={toggleDote}
      />

      <div className="seccion-rasgos">
        <SelectorRasgos
          rasgosActivos={personaje.rasgosActivos}
          textoPasivas={textoPasivasAutomatico}
          onToggleRasgo={toggleRasgo}
        />

        <EstadisticasCombate vida={vidaTotal} mana={manaTotal} />

        <GridAtributos
          atributos={personaje.atributos}
          subatributos={personaje.subatributos}
          reservas={personaje.reservas}
          puntosAtrDisponibles={puntosAtrDisponibles}
          obtenerSubatributoTotal={obtenerSubatributoTotal}
          onSumarAtributo={sumarAtributo}
          onRestarAtributo={restarAtributo}
          onSumarSubatributo={sumarSubatributo}
          onRestarSubatributo={restarSubatributo}
        />

        <EquipoEInventario
          personaje={personaje}
          onActualizar={actualizarPersonaje}
        />
      </div>
    </div>
  );
}
