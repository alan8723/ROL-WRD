import { Link } from 'react-router-dom';
import './AuthFormulario.css';

export function AuthFormulario({
  modo = 'login',
  email,
  password,
  confirmarPassword = '',
  enviando,
  onCambiarEmail,
  onCambiarPassword,
  onCambiarConfirmarPassword,
  onSubmit,
}) {
  const esRegistro = modo === 'register';

  return (
    <section className="auth-contenedor">
      <form className="panel-ix auth-card" onSubmit={onSubmit}>
        <span className="auth-tag">SISTEMA IX</span>
        <h1>{esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}</h1>
        <p className="auth-subtitulo">
          {esRegistro
            ? 'Forja tu cuenta para guardar personajes y salas'
            : 'Accede a tus aventureros y mesas activas'}
        </p>

        <label className="auth-campo">
          <span>Email</span>
          <input
            type="email"
            className="input-ix"
            value={email}
            onChange={(e) => onCambiarEmail(e.target.value)}
            placeholder="tu@correo.com"
            autoComplete="email"
            required
          />
        </label>

        <label className="auth-campo">
          <span>Contraseña</span>
          <input
            type="password"
            className="input-ix"
            value={password}
            onChange={(e) => onCambiarPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            autoComplete={esRegistro ? 'new-password' : 'current-password'}
            required
          />
        </label>

        {esRegistro && (
          <label className="auth-campo">
            <span>Repetir contraseña</span>
            <input
              type="password"
              className="input-ix"
              value={confirmarPassword}
              onChange={(e) => onCambiarConfirmarPassword(e.target.value)}
              placeholder="Repite tu contraseña"
              autoComplete="new-password"
              required
            />
          </label>
        )}

        <button
          type="submit"
          className="btn-ix btn-ix-primario auth-btn-submit"
          disabled={enviando}
        >
          {enviando ? 'Cargando...' : esRegistro ? 'Registrarse' : 'Entrar'}
        </button>

        <p className="auth-pie">
          {esRegistro ? (
            <>
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
            </>
          ) : (
            <>
              ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
            </>
          )}
        </p>
      </form>
    </section>
  );
}