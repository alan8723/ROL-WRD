export function EquipoEInventario({ personaje, onActualizar }) {
  return (
    <>
      {/* Técnicas y Hechizos */}
      <div className="grid-mitades bloque-inferiores">
        <div className="campo area">
          <label>TÉCNICAS EQUIPADAS</label>
          <textarea
            placeholder="Escribe tus técnicas aquí..."
            value={personaje.tecnicas}
            onChange={(e) => onActualizar({ tecnicas: e.target.value })}
          />
        </div>
        <div className="campo area">
          <label>HECHIZOS EQUIPADOS</label>
          <textarea
            placeholder="Escribe tus hechizos aquí..."
            value={personaje.hechizos}
            onChange={(e) => onActualizar({ hechizos: e.target.value })}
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
              onChange={(e) => onActualizar({ armaPrincipal: e.target.value })}
            />
          </div>
          <div className="campo">
            <label>ARMA SECUNDARIA:</label>
            <input
              type="text"
              placeholder="..."
              value={personaje.armaSecundaria}
              onChange={(e) => onActualizar({ armaSecundaria: e.target.value })}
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
              onChange={(e) => onActualizar({ armadura: e.target.value })}
            />
          </div>
          <div className="campo">
            <label>ACCESORIOS:</label>
            <input
              type="text"
              placeholder="..."
              value={personaje.accesorios}
              onChange={(e) => onActualizar({ accesorios: e.target.value })}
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
            onChange={(e) => onActualizar({ inventario: e.target.value })}
          />
        </div>
        <div className="campo area">
          <label>NOTAS</label>
          <textarea
            placeholder="Apuntes de la campaña..."
            value={personaje.notas}
            onChange={(e) => onActualizar({ notas: e.target.value })}
          />
        </div>
      </div>
    </>
  );
}
