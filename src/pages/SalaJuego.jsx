import './Inicio.css';

export function SalaJuego({ onNavegar }) {
  return (
    <div className="contenedor-inicio">
      <header>
        <h1>SALA DE JUEGO</h1>
        <p className="subtitulo-inicio">Mesa Virtual — Próxima Fase de Desarrollo</p>
      </header>

      <main>
        <section className="descripcion-inicio">
          <p>
            Esta sección está lista para recibir la arquitectura multijugador y la vista del
            Director de Juego (DM).
          </p>
        </section>

        <section className="pilares-juego">
          <div className="pilar-card">
            <h3>Vista del Jugador</h3>
            <p>Tirador de dados integrado, estado de Vida/Maná en vivo y acceso rápido a técnicas.</p>
          </div>
          <div className="pilar-card">
            <h3>Pantalla del DM</h3>
            <p>Panel sincronizado para consultar las fichas de todos los aventureros en la partida.</p>
          </div>
          <div className="pilar-card">
            <h3>Bestiario y Campañas</h3>
            <p>Fichas de criaturas, encuentros preparados y módulos de aventura autogestionados.</p>
          </div>
        </section>

        <div className="botones-accion">
          <button
            type="button"
            className="btn-inicio btn-primario-ix"
            onClick={() => onNavegar('personaje')}
          >
            Volver a Hoja de Personaje
          </button>
        </div>
      </main>
    </div>
  );
}
