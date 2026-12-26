import { useState } from 'react';

export function FormUnirseSala({ personajes = [], onUnirse }) {
  const [codigo, setCodigo] = useState('');
  const [personajeId, setPersonajeId] = useState(personajes[0]?.id || '');

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (!codigo.trim() || !personajeId) return;
    onUnirse({ codigo: codigo.trim().toUpperCase(), personajeId });
  };

  return (
    <form className="tarjeta-ix lobby-form-card" onSubmit={manejarSubmit}>
      <h2>Unirse con Código (Jugador)</h2>
      <p className="lobby-ayuda">
        Ingresa el código de la mesa y elige uno de tus personajes guardados.
      </p>
      <div className="lobby-grid-unirse">
        <input
          type="text"
          className="input-ix"
          placeholder="Código (ej: IX-482K)"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value.toUpperCase())}
          maxLength={8}
          required
        />
        <select
          className="input-ix"
          value={personajeId}
          onChange={(e) => setPersonajeId(e.target.value)}
          disabled={personajes.length === 0}
          required
        >
          {personajes.length === 0 ? (
            <option value="">Sin personajes disponibles</option>
          ) : (
            personajes.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre || 'Sin nombre'} (Nv. {p.nivel || 1})
              </option>
            ))
          )}
        </select>
        <button
          type="submit"
          className="btn-ix btn-ix-secundario"
          disabled={personajes.length === 0}
        >
          Entrar como Jugador
        </button>
      </div>
    </form>
  );
}
