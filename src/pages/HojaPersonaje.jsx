import { useState, useEffect, useMemo } from 'react';
import {
  datosRazas,
  datosClases,
  datosDotes,
  datosRasgos,
  datosTrasfondos,
  hijosDe,
} from '../data/juegoData';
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

const NOMBRES_ATRIBUTOS = {
  fisico: 'FÍSICO',
  capacidad: 'CAPACIDAD',
  constitucion: 'CONSTITUCIÓN',
};

const NOMBRES_SUBATRIBUTOS = {
  fuerza: 'Fuerza',
  destreza: 'Destreza',
  sabiduria: 'Sabiduría',
  carisma: 'Carisma',
  resistencia: 'Resistencia',
  canalizacion: 'Canalización',
};

export function HojaPersonaje({ hayCambiosSinGuardar, setHayCambiosSinGuardar }) {
  const [personaje, setPersonaje] = useState(ESTADO_INICIAL_PERSONAJE);
  const [aviso, setAviso] = useState('');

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

  const mostrarAviso = (mensaje) => {
    setAviso(mensaje);
    setTimeout(() => {
      setAviso('');
    }, 3500);
  };

  const actualizarPersonaje = (updater) => {
    setPersonaje((prev) => {
      const siguiente = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      return siguiente;
    });
    setHayCambiosSinGuardar(true);
  };

  // --- CÁLCULOS DERIVADOS (React los recalcula automáticamente en cada render) ---
  const puntosAtrDisponibles = useMemo(() => {
    const totalGanados = personaje.nivel;
    const totalGastados =
      personaje.atributos.fisico -
      1 +
      (personaje.atributos.capacidad - 1) +
      (personaje.atributos.constitucion - 1);
    return totalGanados - totalGastados;
  }, [personaje.nivel, personaje.atributos]);

  const bonosRasgos = useMemo(() => {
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

    personaje.rasgosActivos.forEach((idRasgo) => {
      const bonos = datosRasgos[idRasgo]?.bonos;
      if (bonos) {
        Object.entries(bonos).forEach(([clave, valor]) => {
          acumulados[clave] = (acumulados[clave] || 0) + valor;
        });
      }
    });

    return acumulados;
  }, [personaje.rasgosActivos]);

  const bonosRaza = datosRazas[personaje.raza]?.bonos || {};
  const bonosClase = datosClases[personaje.clase]?.bonos || {};

  const obtenerSubatributoTotal = (sub) => {
    const suma =
      (personaje.subatributos[sub] || 0) +
      (bonosRaza[sub] || 0) +
      (bonosClase[sub] || 0) +
      (bonosRasgos[sub] || 0);
    return Math.min(suma, 10);
  };

  const resistenciaTotal = obtenerSubatributoTotal('resistencia');

  const vidaTotal = useMemo(() => {
    const suma =
      personaje.nivel +
      personaje.atributos.constitucion +
      resistenciaTotal * 2 +
      (bonosClase.vida || 0) +
      (bonosRasgos.vida || 0);
    return Math.max(1, suma);
  }, [personaje.nivel, personaje.atributos.constitucion, resistenciaTotal, bonosClase, bonosRasgos]);

  const manaTotal = useMemo(() => {
    const manaBase = datosRazas[personaje.raza]?.detalles?.manaBase || 0;
    const suma = manaBase + (bonosClase.mana || 0) + (bonosRasgos.mana || 0);
    return Math.max(0, suma);
  }, [personaje.raza, bonosClase, bonosRasgos]);

  const textoPasivasAutomatico = useMemo(() => {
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
  }, [personaje.raza, personaje.dotesActivos, personaje.rasgosActivos]);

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
      mostrarAviso('Puntos de atributos reiniciados al bajar de nivel.');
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
      dotesActivos: [], // Reiniciamos dote al cambiar de raza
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
        mostrarAviso('Solo puedes elegir 1 Dote de raza.');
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
        mostrarAviso('Has alcanzado el límite máximo de 5 rasgos.');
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
    mostrarAviso(
      `¡Personaje "${personaje.nombre || 'Sin nombre'}" guardado localmente! (Listo para conectar a Backend).`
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
    mostrarAviso('Hoja reiniciada.');
  };

  const dotesDisponibles = personaje.raza ? datosRazas[personaje.raza]?.dotesPermitidos || [] : [];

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

      {aviso && <div className="toast-aviso">{aviso}</div>}

      {/* Info Básica */}
      <div className="grid-basico">
        <div className="campo">
          <label>NOMBRE</label>
          <input
            type="text"
            placeholder="Nombre del personaje"
            value={personaje.nombre}
            onChange={(e) => actualizarPersonaje({ nombre: e.target.value })}
          />
        </div>

        <div className="campo">
          <label>RAZA</label>
          <select value={personaje.raza} onChange={(e) => manejarCambioRaza(e.target.value)}>
            <option value="">Selecciona...</option>
            {Object.entries(datosRazas).map(([id, raza]) => (
              <option key={id} value={id}>
                {raza.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label>CLASE</label>
          <select
            value={personaje.clase}
            onChange={(e) => actualizarPersonaje({ clase: e.target.value })}
          >
            <option value="">Selecciona...</option>
            {Object.entries(datosClases).map(([id, clase]) => (
              <option key={id} value={id}>
                {clase.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label>NIVEL</label>
          <div className="controles-puntos">
            <button
              type="button"
              className="btn-punto"
              onClick={() => cambiarNivel(-1)}
              disabled={personaje.nivel <= 1}
            >
              -
            </button>
            <span className="valor-atributo">{personaje.nivel}</span>
            <button
              type="button"
              className="btn-punto"
              onClick={() => cambiarNivel(1)}
              disabled={personaje.nivel >= 20}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Trasfondo y Dotes */}
      <div className="grid-trasfondo">
        <div className="campo">
          <label>TRASFONDO</label>
          <select
            value={personaje.trasfondo}
            onChange={(e) => manejarCambioTrasfondo(e.target.value)}
          >
            <option value="">Selecciona...</option>
            {Object.entries(datosTrasfondos).map(([id, trasfondo]) => (
              <option key={id} value={id}>
                {trasfondo.nombre}
              </option>
            ))}
          </select>
          {personaje.trasfondo && datosTrasfondos[personaje.trasfondo] && (
            <p className="descripcion-trasfondo-box">
              {datosTrasfondos[personaje.trasfondo].descripcion}
            </p>
          )}
        </div>

        <div className="campo">
          <label>DOTE DE RAZA (Máx. 1)</label>
          <div className="lista-checkboxes">
            {dotesDisponibles.length === 0 ? (
              <span style={{ color: '#8c5a35', fontSize: '0.9rem' }}>
                Selecciona una raza primero...
              </span>
            ) : (
              dotesDisponibles.map((idDote) => {
                const infoDote = datosDotes[idDote];
                if (!infoDote) return null;
                return (
                  <label key={idDote} className="rasgo-label">
                    <input
                      type="checkbox"
                      checked={personaje.dotesActivos.includes(idDote)}
                      onChange={() => toggleDote(idDote)}
                    />
                    <span className="rasgo-texto">{infoDote.nombre}</span>
                  </label>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Rasgos */}
      <div className="seccion-rasgos">
        <h3>Rasgos Seleccionados ({personaje.rasgosActivos.length}/5)</h3>
        <div className="lista-checkboxes">
          {Object.entries(datosRasgos).map(([idRasgo, datos]) => (
            <label key={idRasgo} className="rasgo-label" title={datos.efecto}>
              <input
                type="checkbox"
                checked={personaje.rasgosActivos.includes(idRasgo)}
                onChange={() => toggleRasgo(idRasgo)}
              />
              <span className="rasgo-texto">{datos.nombre}</span>
            </label>
          ))}
        </div>

        {/* Pasivas automáticas */}
        <div className="seccion-pasivas">
          <label>Efectos Pasivos, Dotes y Habilidades:</label>
          <textarea
            rows={5}
            readOnly
            value={textoPasivasAutomatico}
            placeholder="Aquí aparecerán automáticamente las habilidades de tu raza, dote y rasgos..."
          />
        </div>

        {/* Estadísticas de Combate */}
        <div className="grid-cuartos">
          <div className="campo">
            <label>VIDA</label>
            <input type="text" value={vidaTotal} readOnly className="auto-fill" />
          </div>
          <div className="campo">
            <label>MANÁ</label>
            <input type="text" value={manaTotal} readOnly className="auto-fill" />
          </div>
          <div className="campo">
            <label>CLASE DE ARMADURA</label>
            <input type="number" value={8} readOnly className="auto-fill" />
          </div>
          <div className="campo">
            <label>MOVIMIENTO</label>
            <input type="text" value="30m" readOnly className="auto-fill" />
          </div>
        </div>

        {/* Atributos y Subatributos */}
        <div className="grid-atributos">
          <div className="header-atributos">
            <label>ATRIBUTOS PRINCIPALES</label>
            <div style={{ fontSize: '0.85rem', color: '#5a3a22' }}>
              Puntos disponibles: <strong>{puntosAtrDisponibles}</strong>
            </div>
          </div>
          <div className="header-atributos">
            <label>SUBATRIBUTOS VINCULADOS (Máx. 10)</label>
          </div>

          {Object.entries(hijosDe).map(([padre, hijos]) => (
            <div key={padre} style={{ display: 'contents' }}>
              <div className="campo-atributo">
                <div>
                  <label>{NOMBRES_ATRIBUTOS[padre]}</label>
                  <div style={{ fontSize: '0.8rem', color: '#664d3c' }}>
                    Reserva subatributos: <strong>{personaje.reservas[padre]}</strong>
                  </div>
                </div>
                <div className="controles-puntos">
                  <button
                    type="button"
                    className="btn-punto"
                    onClick={() => restarAtributo(padre)}
                    disabled={personaje.atributos[padre] <= 1}
                  >
                    -
                  </button>
                  <span className="valor-atributo">{personaje.atributos[padre]}</span>
                  <button
                    type="button"
                    className="btn-punto"
                    onClick={() => sumarAtributo(padre)}
                    disabled={puntosAtrDisponibles <= 0 || personaje.atributos[padre] >= 10}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="campo-subatributo">
                {hijos.map((hijo) => {
                  const totalHijo = obtenerSubatributoTotal(hijo);
                  return (
                    <div key={hijo} className="sub-item">
                      <label>{NOMBRES_SUBATRIBUTOS[hijo]}:</label>
                      <div className="controles-puntos">
                        <button
                          type="button"
                          className="btn-punto"
                          onClick={() => restarSubatributo(hijo, padre)}
                          disabled={personaje.subatributos[hijo] <= 0}
                        >
                          -
                        </button>
                        <span className="valor-atributo">{totalHijo}</span>
                        <button
                          type="button"
                          className="btn-punto"
                          onClick={() => sumarSubatributo(hijo, padre)}
                          disabled={personaje.reservas[padre] <= 0 || totalHijo >= 10}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Técnicas y Hechizos */}
        <div className="grid-mitades bloque-inferiores">
          <div className="campo area">
            <label>TÉCNICAS EQUIPADAS</label>
            <textarea
              placeholder="Escribe tus técnicas aquí..."
              value={personaje.tecnicas}
              onChange={(e) => actualizarPersonaje({ tecnicas: e.target.value })}
            />
          </div>
          <div className="campo area">
            <label>HECHIZOS EQUIPADOS</label>
            <textarea
              placeholder="Escribe tus hechizos aquí..."
              value={personaje.hechizos}
              onChange={(e) => actualizarPersonaje({ hechizos: e.target.value })}
            />
          </div>
        </div>

        {/* Equipo */}
        <div className="bloque-equipo">
          <div className="header-equipo">
            <label>EQUIPO EQUIPADO</label>
          </div>
          <div className="grid-mitades sin-borde-top">
            <div className="campo">
              <label>ARMA PRINCIPAL:</label>
              <input
                type="text"
                placeholder="..."
                value={personaje.armaPrincipal}
                onChange={(e) => actualizarPersonaje({ armaPrincipal: e.target.value })}
              />
            </div>
            <div className="campo">
              <label>ARMA SECUNDARIA:</label>
              <input
                type="text"
                placeholder="..."
                value={personaje.armaSecundaria}
                onChange={(e) => actualizarPersonaje({ armaSecundaria: e.target.value })}
              />
            </div>
          </div>
          <div className="grid-mitades sin-borde-top">
            <div className="campo">
              <label>ARMADURA:</label>
              <input
                type="text"
                placeholder="..."
                value={personaje.armadura}
                onChange={(e) => actualizarPersonaje({ armadura: e.target.value })}
              />
            </div>
            <div className="campo">
              <label>ACCESORIOS:</label>
              <input
                type="text"
                placeholder="..."
                value={personaje.accesorios}
                onChange={(e) => actualizarPersonaje({ accesorios: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Inventario y Notas */}
        <div className="grid-mitades bloque-inferiores">
          <div className="campo area">
            <label>INVENTARIO / CONSUMIBLES</label>
            <textarea
              placeholder="Lista de objetos..."
              value={personaje.inventario}
              onChange={(e) => actualizarPersonaje({ inventario: e.target.value })}
            />
          </div>
          <div className="campo area">
            <label>NOTAS</label>
            <textarea
              placeholder="Apuntes de la campaña..."
              value={personaje.notas}
              onChange={(e) => actualizarPersonaje({ notas: e.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
