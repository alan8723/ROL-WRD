function BloqueTexto({ titulo, contenido }) {
  const texto = (contenido || '').trim();
  return (
    <div className="dm-equipo-item">
      <h4>{titulo}</h4>
      <p className={texto ? 'dm-texto-pre' : 'dm-texto-vacio'}>
        {texto || 'Sin registrar'}
      </p>
    </div>
  );
}

export function ResumenEquipoNotas({ personaje }) {
  return (
    <section className="dm-resumen-bloque">
      <h3>Equipo, Habilidades y Notas</h3>

      <div className="dm-equipo-grid">
        <BloqueTexto titulo="Arma Principal" contenido={personaje.armaPrincipal} />
        <BloqueTexto titulo="Arma Secundaria" contenido={personaje.armaSecundaria} />
        <BloqueTexto titulo="Armadura" contenido={personaje.armadura} />
        <BloqueTexto titulo="Accesorios" contenido={personaje.accesorios} />
      </div>

      <div className="dm-equipo-largos">
        <BloqueTexto titulo="Técnicas" contenido={personaje.tecnicas} />
        <BloqueTexto titulo="Hechizos" contenido={personaje.hechizos} />
        <BloqueTexto titulo="Inventario" contenido={personaje.inventario} />
        <BloqueTexto titulo="Notas" contenido={personaje.notas} />
      </div>
    </section>
  );
}
