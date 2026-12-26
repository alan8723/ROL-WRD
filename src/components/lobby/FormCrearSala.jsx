import { useState } from 'react';

export function FormCrearSala({ onCrear }) {
  const [nombre, setNombre] = useState('');

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    onCrear(nombre.trim());
    setNombre('');
  };

  return (
    <form className="tarjeta-ix lobby-form-card" onSubmit={manejarSubmit}>
      <h2>Crear Sala (Director de Juego)</h2>
      <p className="lobby-ayuda">
        Genera un código de invitación, gestiona el bestiario y consulta la hoja resumida.
      </p>
      <div className="lobby-fila">
        <input
          type="text"
          className="input-ix"
          placeholder="Ej: Expedición a las Ruinas"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <button type="submit" className="btn-ix btn-ix-primario">
          Crear Sala
        </button>
      </div>
    </form>
  );
}
