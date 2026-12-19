export function EstadisticasCombate({ vida, mana, claseArmadura = 8, movimiento = '30m' }) {
  return (
    <div className="grid-cuartos">
      <div className="campo">
        <label>VIDA</label>
        <input type="text" value={vida} readOnly className="auto-fill" />
      </div>
      <div className="campo">
        <label>MANÁ</label>
        <input type="text" value={mana} readOnly className="auto-fill" />
      </div>
      <div className="campo">
        <label>CLASE DE ARMADURA</label>
        <input type="number" value={claseArmadura} readOnly className="auto-fill" />
      </div>
      <div className="campo">
        <label>MOVIMIENTO</label>
        <input type="text" value={movimiento} readOnly className="auto-fill" />
      </div>
    </div>
  );
}
