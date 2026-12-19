// src/hooks/usePersonaje.js
import { useState, useEffect, useMemo } from 'react';
import { datosTrasfondos, hijosDe } from '../data';
import { guardarPersonaje } from '../utils/storage';
import {
    calcularPuntosAtrDisponibles,
    calcularBonosRasgos,
    calcularSubatributoTotal,
    calcularVidaTotal,
    calcularManaTotal,
    generarTextoPasivas,
} from '../utils/calculosPersonaje';

const ESTADO_INICIAL_PERSONAJE = {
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

export function usePersonaje({
    modo = 'crear',
    personajeInicial = null,
    hayCambiosSinGuardar,
    setHayCambiosSinGuardar,
    onNotificar,
    onGuardadoExitoso,
}) {
    const [personaje, setPersonaje] = useState(
        () => personajeInicial || ESTADO_INICIAL_PERSONAJE
    );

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

    // Aquí van tus useMemo (puntosAtrDisponibles, bonosRasgos, vidaTotal, manaTotal, textoPasivas)
    // y tus funciones (cambiarNivel, sumarAtributo, toggleRasgo, guardarPersonajeLocal, etc.)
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
        // Validación mínima antes de crear/guardar
        if (!personaje.nombre.trim() || !personaje.raza || !personaje.clase) {
            onNotificar?.(
                'Completa al menos Nombre, Raza y Clase antes de guardar.',
                'error'
            );
            return null;
        }

        // Confirmación con advertencia solo al crear un personaje nuevo
        if (modo === 'crear') {
            const confirmar = window.confirm(
                `¿Seguro que deseas crear a "${personaje.nombre.trim()}"?\n\n` +
                'Una vez guardado, no podrás modificar el nombre, retrato, raza, clase, trasfondo, dote, rasgos ni bajar el nivel o los puntos ya asignados.'
            );
            if (!confirmar) return null;
        }

        const paquete = {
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
        };

        const guardado = guardarPersonaje(paquete);
        setPersonaje(guardado);
        setHayCambiosSinGuardar(false);
        onNotificar?.(
            `¡Personaje "${guardado.nombre}" ${modo === 'crear' ? 'creado' : 'actualizado'} correctamente!`,
            'exito'
        );

        // Si estaba en modo 'crear', redirigimos a Mis Personajes
        if (modo === 'crear') {
            onGuardadoExitoso?.(guardado);
        }

        return guardado;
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
    // Al final, devolvés un objeto solo con lo que la interfaz necesita usar:
    return {
        personaje,
        puntosAtrDisponibles,
        obtenerSubatributoTotal,
        vidaTotal,
        manaTotal,
        textoPasivasAutomatico,
        actualizarPersonaje,
        cambiarNivel,
        sumarAtributo,
        restarAtributo,
        sumarSubatributo,
        restarSubatributo,
        manejarCambioRaza,
        manejarCambioTrasfondo,
        toggleDote,
        toggleRasgo,
        guardarPersonajeLocal,
        reiniciarHoja,
    };
}
