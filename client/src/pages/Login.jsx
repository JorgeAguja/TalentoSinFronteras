import { EyeOff } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api.js';
import { demoLogin, isNetworkError } from '../demoAuth.js';
import { saveSession } from '../session.js';

/**
 * Login page for both user and administrator roles.
 * The role is inferred from the route and falls back to local demo auth on network errors.
 * @param {object} props Component props.
 * @param {'user'|'admin'} props.role Explicit role override used by the route map.
 * @returns {JSX.Element}
 */
export function Login({ role = 'user' }) {
  const isAdmin = window.location.pathname.includes('/admin') || role === 'admin';
  const [status, setStatus] = useState(new URLSearchParams(window.location.search).get('blocked') ? 'Tu usuario esta inactivo. Contacta al administrador.' : '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Authenticates the current form as user or admin and redirects to the proper dashboard.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   */
  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const credentials = { ...data, role: isAdmin ? 'admin' : 'user' };
    setStatus('');
    setIsSubmitting(true);
    const session = await api.login(credentials)
      .catch((error) => {
        if (isNetworkError(error)) {
          return demoLogin(credentials);
        }
        throw error;
      })
      .catch((error) => {
        setStatus(error.message || 'Credenciales invalidas o usuario inactivo.');
        return null;
      })
      .finally(() => setIsSubmitting(false));
    if (!session) return;
    saveSession(session);
    window.location.href = isAdmin ? '/admin/publicaciones' : '/dashboard/publicaciones';
  }

  return (
    <main className="auth-page">
      <section className="auth-image">
        <img src={isAdmin ? '/assets/generated/community-hero.jpg' : '/assets/generated/community-learning.jpg'} alt="Espacio comunitario" />
        <div>
          <h1>Tu espacio academico en un solo lugar</h1>
          <p>Tu portal, tu progreso</p>
        </div>
      </section>
      <section className="auth-panel">
        {isAdmin ? (
          <>
            <p>Panel exclusivo para administradores.<br />Usuarios estandar deben iniciar sesion en su portal.</p>
            <a className="back-link" href="/login">↩ Regresar</a>
          </>
        ) : (
          <>
            <a className="admin-link" href="/admin/login">Admin</a>
            <p>Bienvenido</p>
            <div className="auth-tabs">
              <b>Iniciar sesion</b>
              <a href="/registro">Registrarse</a>
            </div>
          </>
        )}
        <form onSubmit={submit}>
          <label>Correo<input name="email" type="email" placeholder="Enter your User name" defaultValue={isAdmin ? 'admin@comunidad.test' : 'olga@comunidad.test'} /></label>
          <label>Contraseña<span><input name="password" type="password" placeholder="Enter your Password" defaultValue={isAdmin ? 'admin123' : '123456'} /><EyeOff size={18} /></span></label>
          {!isAdmin && <a className="forgot" href="/registro">Olvidaste tu contrasena?</a>}
          <button className="green-button" disabled={isSubmitting}>{isSubmitting ? 'Ingresando...' : 'Iniciar sesion'}</button>
          {status && <p className="form-status auth-status">{status}</p>}
        </form>
      </section>
    </main>
  );
}
