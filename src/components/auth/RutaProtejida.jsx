import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function RutaProtegida({ children }) {
  const { usuario, cargando } = useAuth();

  if (cargando) {
    return (
      <div className="panel-ix" style={{ textAlign: 'center', marginTop: 40 }}>
        <p>Verificando sesión...</p>
      </div>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
