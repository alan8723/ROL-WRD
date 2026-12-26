import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerPersonajes } from '../../utils/storage';
import {
  obtenerSalas,
  crearSala,
  unirseASala,
  eliminarSala,
} from '../../utils/salaStorage';
import { FormCrearSala } from '../../components/lobby/FormCrearSala';
import { FormUnirseSala } from '../../components/lobby/FormUnirseSala';
import { TarjetaSala } from '../../components/lobby/TarjetaSala';
import './Salas.css';

export function Salas({ onNotificar }) {
  const navigate = useNavigate();
  const [personajes] = useState(() => obtenerPersonajes());
  const [salas, setSalas] = useState(() => obtenerSalas());

  const manejarCrearSala = (nombre) => {
    const nueva = crearSala({ nombre });
    setSalas(obtenerSalas());
    onNotificar?.(`Sala "${nueva.nombre}" creada (${nueva.codigo}).`, 'exito');
    navigate(`/sala/${nueva.codigo}`, {
      state: { rol: 'dm', salaNombre: nueva.nombre },
    });
  };

  const manejarUnirse = ({ codigo, personajeId }) => {
    const resultado = unirseASala({ codigo, personajeId });
    if (resultado.error) {
      onNotificar?.(resultado.error, 'error');
      return;
    }
    navigate(`/sala/${resultado.sala.codigo}`, {
      state: { rol: 'jugador', personajeId, salaNombre: resultado.sala.nombre },
    });
  };

  const manejarEliminar = (sala) => {
    if (!window.confirm(`¿Eliminar la sala "${sala.nombre}" (${sala.codigo})?`)) {
      return;
    }
    setSalas(eliminarSala(sala.id));
    onNotificar?.('Sala eliminada.', 'info');
  };

  return (
    <section className="panel-ix antesala-page">
      <header className="cabecera-ix">
        <div>
          <span className="antesala-tag">ANTESALA DE CAMPAÑA</span>
          <h1>SALAS DE JUEGO</h1>
          <p className="antesala-subtitulo">
            Crea una mesa como Director de Juego o únete con código como Aventurero
          </p>
        </div>
      </header>

      <div className="lobby-formularios">
        <FormCrearSala onCrear={manejarCrearSala} />
        <FormUnirseSala personajes={personajes} onUnirse={manejarUnirse} />
      </div>

      <section className="lobby-lista-seccion">
        <h2>Salas creadas ({salas.length})</h2>
        {salas.length === 0 ? (
          <p className="lobby-vacio">
            Aún no creaste ninguna sala en este navegador.
          </p>
        ) : (
          <div className="lobby-grid">
            {salas.map((sala) => (
              <TarjetaSala
                key={sala.id}
                sala={sala}
                onEntrarDM={(s) =>
                  navigate(`/sala/${s.codigo}`, {
                    state: { rol: 'dm', salaNombre: s.nombre },
                  })
                }
                onEliminar={manejarEliminar}
              />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
