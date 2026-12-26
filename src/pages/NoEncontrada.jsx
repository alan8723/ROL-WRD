import { Link } from 'react-router-dom';
import './Inicio/Inicio.css';

export function NoEncontrada() {
  return (
    <div className="contenedor-inicio">
      <header>
        <h1>404</h1>
        <p className="subtitulo-inicio">Esta senda no figura en el mapa de IX</p>
      </header>
      <main>
        <section className="descripcion-inicio">
          <p>La página que buscas no existe o fue movida.</p>
        </section>
        <div className="botones-accion">
          <Link to="/" className="btn-inicio btn-primario-ix">
            Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  );
}
