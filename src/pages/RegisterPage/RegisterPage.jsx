import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AuthFormulario } from '../../components/auth/AuthFormulario/AuthFormulario';

export function RegisterPage({ onNotificar }) {
  const { usuario, registrarse } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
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

    if (password !== confirmarPassword) {
      onNotificar?.('Las contraseñas no coinciden.', 'error');
      return;
    }

    setEnviando(true);
    try {
      const { error } = await registrarse(email.trim(), password);
      if (error) throw error;

      onNotificar?.(
        '¡Cuenta creada! Revisa tu correo si se solicita confirmación.',
        'exito'
      );
      navigate('/personajes');
    } catch (err) {
      onNotificar?.(err.message || 'No se pudo crear la cuenta.', 'error');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <AuthFormulario
      modo="register"
      email={email}
      password={password}
      confirmarPassword={confirmarPassword}
      enviando={enviando}
      onCambiarEmail={setEmail}
      onCambiarPassword={setPassword}
      onCambiarConfirmarPassword={setConfirmarPassword}
      onSubmit={manejarSubmit}
    />
  );
}
