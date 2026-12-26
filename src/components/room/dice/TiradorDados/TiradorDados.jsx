import { useState, useRef, useEffect } from 'react';
import { lanzarDados, formatearFormula } from '../../../../utils/dados';
import { ControlesDados } from '../ControlesDados';
import { HistorialDados } from '../HistorialDados/HistorialDados';
import './TiradorDados.css';

const MAX_HISTORIAL = 25;
const DURACION_ANIMACION_MS = 500;

export function TiradorDados({
  mostrarSelectorAutor = false,
  autorFijo = 'Aventurero',
  personajes = [],
}) {
  const [caras, setCaras] = useState(20);
  const [cantidad, setCantidad] = useState(1);
  const [modificador, setModificador] = useState(0);
  const [lanzador, setLanzador] = useState('DM');
  const [tirando, setTirando] = useState(false);
  const [historial, setHistorial] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const ejecutarTirada = () => {
    if (tirando) return;
    setTirando(true);

    timerRef.current = setTimeout(() => {
      const autor = mostrarSelectorAutor ? lanzador : autorFijo;
      const resultado = lanzarDados({ cantidad, caras, modificador, lanzador: autor });
      setHistorial((prev) => [resultado, ...prev].slice(0, MAX_HISTORIAL));
      setTirando(false);
      setCantidad(1);
      setModificador(0);
    }, DURACION_ANIMACION_MS);
  };

  const ultima = historial[0] || null;
  const claseEspecial = !tirando && ultima
    ? ultima.esCritico
      ? 'tirada-critica'
      : ultima.esPifia
        ? 'tirada-pifia'
        : ''
    : '';

  return (
    <section className="tarjeta-ix tirador-dados">
      <h2 className="tirador-titulo">Tirador de Dados</h2>

      <ControlesDados
        caras={caras}
        onCambiarCaras={setCaras}
        cantidad={cantidad}
        onCambiarCantidad={setCantidad}
        modificador={modificador}
        onCambiarModificador={setModificador}
        lanzador={lanzador}
        onCambiarLanzador={setLanzador}
        mostrarSelectorAutor={mostrarSelectorAutor}
        personajes={personajes}
        tirando={tirando}
        onLanzar={ejecutarTirada}
      />

      <div className={`tirador-ultimo ${claseEspecial}`}>
        {tirando ? (
          <div className="dados-animando" aria-live="polite">
            <span className="dado-icono-giro">d{caras}</span>
            <span>Lanzando {cantidad}d{caras}...</span>
          </div>
        ) : ultima ? (
          <>
            <span className="ultimo-total">{ultima.total}</span>
            <span className="ultimo-detalle">
              {ultima.lanzador} · {formatearFormula(ultima)}
            </span>
            <span className="ultimo-valores">
              [{ultima.valores.join(', ')}]
              {ultima.modificador !== 0 &&
                ` ${ultima.modificador > 0 ? '+' : '-'} ${Math.abs(ultima.modificador)}`}
            </span>
            {ultima.esCritico && <span className="etiqueta-especial">¡Crítico!</span>}
            {ultima.esPifia && <span className="etiqueta-especial">¡Pifia!</span>}
          </>
        ) : (
          <span className="ultimo-vacio">Configura tu tirada y presiona Lanzar</span>
        )}
      </div>

      <HistorialDados historial={historial} onLimpiar={() => setHistorial([])} />
    </section>
  );
}
