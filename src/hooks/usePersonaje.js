import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  crearPersonaje,
  actualizarPersonaje as actualizarPersonajeDB,
} from '../service/personajeService';
import {
  ESTADO_INICIAL_PERSONAJE,
  obtenerMinimosPersonaje,
  aplicarBajadaNivel,
  aplicarRestaAtributo,
  aplicarCambioTrasfondo,
  alternarEnLista,
  validarYConfirmarCreacion,
  construirPaquetePersonaje,
} from '../utils/estadoPersonaje';
import {
  calcularPuntosAtrDisponibles,
  calcularBonosRasgos,
  calcularSubatributoTotal,
  calcularVidaTotal,
  calcularManaTotal,
  generarTextoPasivas,
} from '../utils/calculosPersonaje';

export function usePersonaje({
  modo = 'crear',
  personajeInicial = null,
  hayCambiosSinGuardar,
  setHayCambiosSinGuardar,
  onNotificar,
  onGuardadoExitoso,
}) {
  const { usuario } = useAuth();
  const modoJugador = modo === 'editar' ? 'editar' : 'crear';
  const [personaje, setPersonaje] = useState(
    () => personajeInicial || ESTADO_INICIAL_PERSONAJE
  );
  const [guardando, setGuardando] = useState(false);

  const { nivelMinimo, atributosMinimos, subatributosMinimos } =
    obtenerMinimosPersonaje(personaje, personajeInicial, modoJugador);
  useEffect(() => () => setHayCambiosSinGuardar(false), [setHayCambiosSinGuardar]);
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

  const cambiarNivel = (delta) => {
    if (delta > 0 && personaje.nivel < 20) {
      actualizarPersonaje((prev) => ({ ...prev, nivel: prev.nivel + 1 }));
    } else if (delta < 0 && modoJugador === 'crear' && personaje.nivel > nivelMinimo) {
      actualizarPersonaje(aplicarBajadaNivel);
      onNotificar?.('Puntos de atributos reiniciados al bajar de nivel.', 'info');
    }
  };

  const sumarAtributo = (atr) => {
    if (puntosAtrDisponibles <= 0 || personaje.atributos[atr] >= 10) return;
    const nuevoValor = personaje.atributos[atr] + 1;
    const gananciaHija = nuevoValor === 10 ? 2 : 1;
    actualizarPersonaje((prev) => ({
      ...prev,
      atributos: { ...prev.atributos, [atr]: nuevoValor },
      reservas: { ...prev.reservas, [atr]: prev.reservas[atr] + gananciaHija },
    }));
  };

  const restarAtributo = (atr) => {
    if (personaje.atributos[atr] > (atributosMinimos[atr] ?? 1)) {
      actualizarPersonaje((prev) => aplicarRestaAtributo(prev, atr, subatributosMinimos));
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
    if (personaje.subatributos[sub] > (subatributosMinimos[sub] ?? 0)) {
      actualizarPersonaje((prev) => ({
        ...prev,
        subatributos: { ...prev.subatributos, [sub]: prev.subatributos[sub] - 1 },
        reservas: { ...prev.reservas, [padre]: prev.reservas[padre] + 1 },
      }));
    }
  };

  const manejarCambioRaza = (nuevaRaza) =>
    actualizarPersonaje((prev) => ({ ...prev, raza: nuevaRaza, dotesActivos: [] }));

  const manejarCambioTrasfondo = (nuevoTrasfondo) =>
    actualizarPersonaje((prev) => aplicarCambioTrasfondo(prev, nuevoTrasfondo));

  const toggleDote = (idDote) => {
    const res = alternarEnLista(personaje.dotesActivos, idDote, 1);
    if (res.excedido) return onNotificar?.('Solo puedes elegir 1 Dote de raza.', 'error');
    actualizarPersonaje((prev) => ({ ...prev, dotesActivos: res.lista }));
  };

  const toggleRasgo = (idRasgo) => {
    const res = alternarEnLista(personaje.rasgosActivos, idRasgo, 5);
    if (res.excedido) return onNotificar?.('Has alcanzado el límite máximo de 5 rasgos.', 'error');
    actualizarPersonaje((prev) => ({ ...prev, rasgosActivos: res.lista }));
  };

  const guardarPersonajeLocal = async () => {
    if (guardando) return null;
    if (!validarYConfirmarCreacion(personaje, modoJugador, onNotificar)) return null;

    if (modoJugador === 'crear' && !usuario?.id) {
      onNotificar?.('Debes iniciar sesión para crear un personaje.', 'error');
      return null;
    }

    setGuardando(true);
    try {
      const paquete = construirPaquetePersonaje({
        personaje, vidaTotal, manaTotal, resistenciaTotal,
        obtenerSubatributoTotal, textoPasivasAutomatico,
      });
      const guardado = modoJugador === 'crear'
        ? await crearPersonaje(paquete, usuario.id)
        : await actualizarPersonajeDB(personaje.id, paquete);
      setPersonaje(guardado);
      setHayCambiosSinGuardar(false);
      onNotificar?.(`¡Personaje "${guardado.nombre}" ${modoJugador === 'crear' ? 'creado' : 'actualizado'} correctamente!`, 'exito');
      if (modoJugador === 'crear') onGuardadoExitoso?.(guardado);
      return guardado;
    } catch (error) {
      console.error('Error al guardar personaje:', error);
      onNotificar?.(error.message || 'No se pudo guardar el personaje.', 'error');
      return null;
    } finally {
      setGuardando(false);
    }
  };

  const reiniciarHoja = () => {
    if (
      hayCambiosSinGuardar &&
      !window.confirm('¿Seguro que deseas limpiar toda la hoja? Se perderán los datos actuales.')
    ) return;
    setPersonaje(ESTADO_INICIAL_PERSONAJE);
    setHayCambiosSinGuardar(false);
    onNotificar?.('Hoja reiniciada.', 'info');
  };

  return {
    personaje, guardando, nivelMinimo, atributosMinimos, subatributosMinimos,
    puntosAtrDisponibles, obtenerSubatributoTotal, vidaTotal, manaTotal,
    textoPasivasAutomatico, actualizarPersonaje, cambiarNivel, sumarAtributo,
    restarAtributo, sumarSubatributo, restarSubatributo, manejarCambioRaza,
    manejarCambioTrasfondo, toggleDote, toggleRasgo, guardarPersonajeLocal, reiniciarHoja,
  };
}
