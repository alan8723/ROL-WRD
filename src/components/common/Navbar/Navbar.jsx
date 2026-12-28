import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {useAuth} from'../../../context/AuthContext'
import './Navbar.css';


export function Navbar({ hayCambiosSinGuardar, onConfirmarSalida }) {

  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const manejarLogout = async () => {
  const confirmar = window.confirm('¿Seguro que deseas cerrar sesión?');
  if (!confirmar) return;

  await cerrarSesion();
  navigate('/login');
};

  const location = useLocation();

  const verificarSalida = (evento, destino) => {
    if (location.pathname === destino || !hayCambiosSinGuardar) return;
    const confirmar = window.confirm(
      'Tienes cambios sin guardar en tu Hoja de Personaje. Si sales ahora podrías perderlos. ¿Deseas continuar?'
    );
    if (!confirmar) {
      evento.preventDefault();
      return;
    }
    onConfirmarSalida?.();
  };

  const claseLink = ({ isActive }) => `nav-btn ${isActive ? 'activo' : ''}`;

  return (
    <nav className="navbar-ix">
      <Link
        to="/"
        className="navbar-marca"
        onClick={(e) => verificarSalida(e, '/')}
      >
        <span>SISTEMA IX</span>
      </Link>

      <ul className="navbar-links">
        <li>
          <NavLink
            to="/"
            end
            className={claseLink}
            onClick={(e) => verificarSalida(e, '/')}
          >
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/personajes"
            className={claseLink}
            onClick={(e) => verificarSalida(e, '/personajes')}
          >
            Mis Personajes
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/salas"
            className={claseLink}
            onClick={(e) => verificarSalida(e, '/sala')}
          >
            Salas
          </NavLink>
        </li>
        {hayCambiosSinGuardar && (
          <li
            className="nav-estado-guardado"
            title="Tienes cambios sin guardar en tu personaje"
          >
            <span className="badge-sin-guardar" />
            <span>Sin guardar</span>
          </li>
        )}
        {usuario ? (
  <li>
    <button type="button" className="nav-btn" onClick={manejarLogout}>
      Salir
    </button>
  </li>
) : (
  <li>
    <NavLink to="/login" className={claseLink}>
      Iniciar Sesión
    </NavLink>
  </li>
)}

      </ul>
    </nav>
  );
}
