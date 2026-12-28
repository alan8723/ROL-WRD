import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AuthFormulario } from '../../components/auth/AuthFormulario/AuthFormulario';

export function LoginPage({ onNotificar }) {
  const { usuario, iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (usuario) {
    return <Navigate to="/personajes" replace />;
  }

  const manejarSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      onNotificar?.(
        'Ingresa un email válido y una contraseña de al menos 6 caracteres.',
        'error'
      );
      return;
    }

    setEnviando(true);
    try {
      const { error } = await iniciarSesion(email.trim(), password);
      if (error) throw error;

      onNotificar?.('Sesión iniciada correctamente.', 'exito');
      navigate('/personajes');
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo iniciar sesión.', 'error');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <AuthFormulario
      modo="login"
      email={email}
      password={password}
      enviando={enviando}
      onCambiarEmail={setEmail}
      onCambiarPassword={setPassword}
      onSubmit={manejarSubmit}
    />
  );
}
