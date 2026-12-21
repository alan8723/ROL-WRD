import './Navbar.css';

export function Navbar({ vistaActual, onNavegar }) {
  return (
    <nav className="navbar-ix">
      <div className="navbar-marca" onClick={() => onNavegar('inicio')}>
        <span>SISTEMA IX</span>
      </div>

      <ul className="navbar-links">
        <li>
          <button
            type="button"
            className={`nav-btn ${vistaActual === 'inicio' ? 'activo' : ''}`}
            onClick={() => onNavegar('inicio')}
          >
            Inicio
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`nav-btn ${vistaActual === 'mis-personajes' ? 'activo' : ''}`}
            onClick={() => onNavegar('mis-personajes')}
          >
            Mis Personajes
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`nav-btn ${vistaActual === 'sala' ? 'activo' : ''}`}
            onClick={() => onNavegar('sala')}
          >
            Sala de Juego
          </button>
        </li>
      </ul>
    </nav>
  );
}
