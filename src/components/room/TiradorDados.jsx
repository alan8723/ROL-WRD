import { useState } from 'react';
import './TiradorDados.css';

const DADOS = [4, 6, 8, 10, 12, 20];
const MAX_HISTORIAL = 10;

function crearTirada(caras, modificador) {
  const resultadoBase = Math.floor(Math.random() * caras) + 1;
  const mod = Number(modificador) || 0;
  return {
    id: crypto.randomUUID(),
    caras,
    resultadoBase,
    modificador: mod,
    total: resultadoBase + mod,
    hora: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  };
}

export function TiradorDados() {
  const [modificador, setModificador] = useState(0);
  const [historial, setHistorial] = useState([]);

  const lanzarDado = (caras) => {
    const nuevaTirada = crearTirada(caras, modificador);
    setHistorial((prev) => [nuevaTirada, ...prev].slice(0, MAX_HISTORIAL));
  };

  const ultima = historial[0] || null;
  const claseEspecialUltima =
    ultima?.caras === 20
      ? ultima.resultadoBase === 20
        ? 'tirada-critica'
        : ultima.resultadoBase === 1
          ? 'tirada-pifia'
          : ''
      : '';

  const formatearMod = (mod) => (mod > 0 ? `+${mod}` : `${mod}`);

  return (
    <section className="tirador-dados">
      <div className="tirador-cabecera">
        <h2>Tirador de Dados</h2>
        <label className="tirador-modificador">
          <span>Mod:</span>
          <input
            type="number"
            value={modificador}
            onChange={(e) => {
              const valor = parseInt(e.target.value, 10);
              setModificador(Number.isNaN(valor) ? 0 : valor);
            }}
            aria-label="Modificador de tirada"
          />
        </label>
      </div>

      <div className="tirador-botones">
        {DADOS.map((caras) => (
          <button
            key={caras}
            type="button"
            className="btn-dado"
            onClick={() => lanzarDado(caras)}
          >
            d{caras}
          </button>
        ))}
      </div>

      <div className={`tirador-ultimo ${claseEspecialUltima}`}>
        {ultima ? (
          <>
            <span className="ultimo-total">{ultima.total}</span>
            <span className="ultimo-detalle">
              d{ultima.caras}: {ultima.resultadoBase}
              {ultima.modificador !== 0 && ` ${formatearMod(ultima.modificador)}`}
            </span>
            {ultima.caras === 20 && ultima.resultadoBase === 20 && (
              <span className="etiqueta-especial">¡Crítico!</span>
            )}
            {ultima.caras === 20 && ultima.resultadoBase === 1 && (
              <span className="etiqueta-especial">¡Pifia!</span>
            )}
          </>
        ) : (
          <span className="ultimo-vacio">Elige un dado para tirar</span>
        )}
      </div>

      <div className="tirador-historial">
        <div className="historial-cabecera">
          <h3>Últimas tiradas</h3>
          {historial.length > 0 && (
            <button
              type="button"
              className="btn-limpiar-historial"
              onClick={() => setHistorial([])}
            >
              Limpiar
            </button>
          )}
        </div>

        {historial.length === 0 ? (
          <p className="historial-vacio">Sin tiradas en esta sesión.</p>
        ) : (
          <ul className="historial-lista">
            {historial.map((t) => (
              <li key={t.id} className="historial-item">
                <span className="historial-dado">
                  d{t.caras}
                  {t.modificador !== 0 && formatearMod(t.modificador)}
                </span>
                <span className="historial-resultado">
                  <strong>{t.total}</strong>
                  {t.modificador !== 0 && (
                    <small> (base {t.resultadoBase})</small>
                  )}
                </span>
                <span className="historial-hora">{t.hora}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
