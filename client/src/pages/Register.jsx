import { EyeOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { demoRegister, isNetworkError } from '../demoAuth.js';
import { saveSession } from '../session.js';

/**
 * Registration page for new community users.
 * It validates the form, creates the user through the API or local fallback and opens the dashboard.
 * @returns {JSX.Element}
 */
export function Register() {
  const [status, setStatus] = useState({ text: '', tone: 'error' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const redirectTimer = useRef(null);

  useEffect(() => () => {
    window.clearTimeout(redirectTimer.current);
  }, []);

  /**
   * Validates the register form and creates a user session when the account is accepted.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   */
  async function submit(event) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    setStatus({ text: '', tone: 'error' });
    const requiredFields = ['name', 'email', 'businessName', 'phone', 'city', 'password', 'passwordConfirmation'];
    if (requiredFields.some((field) => !String(payload[field] || '').trim())) {
      setStatus({ text: 'Completa los datos para crear la cuenta.', tone: 'error' });
      return;
    }
    if (payload.password !== payload.passwordConfirmation) {
      setStatus({ text: 'Las contrasenas no coinciden.', tone: 'error' });
      return;
    }
    if (String(payload.password || '').length < 6) {
      setStatus({ text: 'La contrasena debe tener minimo 6 caracteres.', tone: 'error' });
      return;
    }
    setIsSubmitting(true);
    const user = await api.register(payload)
      .catch((error) => {
        if (isNetworkError(error)) {
          return demoRegister(payload);
        }
        throw error;
      })
      .catch((error) => {
        setStatus({ text: error.message || 'No se pudo crear la cuenta.', tone: 'error' });
        return null;
      })
      .finally(() => setIsSubmitting(false));
    if (!user) return;
    setIsCreated(true);
    setStatus({ text: 'Cuenta creada. Entrando a tu panel...', tone: 'success' });
    saveSession({ token: `demo-token-${user.id}`, user });
    redirectTimer.current = window.setTimeout(() => {
      window.location.href = '/dashboard/publicaciones';
    }, 900);
  }

  return (
    <main className="auth-page auth-page--register">
      <section className="auth-image">
        <img src="/assets/generated/service-support.jpg" alt="Aprendizaje comunitario" />
        <div>
          <h1>Conecta con tu aprendizaje</h1>
          <p>Un paso mas hacia tu objetivo</p>
        </div>
      </section>
      <section className="auth-panel">
        <p>Bienvenido</p>
        <div className="auth-tabs">
          <b>Registrarse</b>
          <a href="/login">Iniciar sesion</a>
        </div>
        <form className="register-form" onSubmit={submit} noValidate>
          <label>Nombre completo<input name="name" placeholder="Ej. Laura Bernal" required minLength={2} /></label>
          <label>Correo electronico<input name="email" type="email" placeholder="correo@ejemplo.com" required /></label>
          <label>Tipo de cuenta<select name="accountType" defaultValue="Independiente" required><option>Independiente</option><option>Tienda</option><option>Emprendimiento</option><option>Institucion</option></select></label>
          <label>Nombre comercial<input name="businessName" placeholder="Ej. Papeleria Central" required minLength={2} /></label>
          <label>Telefono<input name="phone" type="tel" placeholder="3001234567" required minLength={7} /></label>
          <label>Ciudad<input name="city" placeholder="Ej. Bogota" defaultValue="Usme" required minLength={2} /></label>
          <label>Contraseña<span><input name="password" type="password" placeholder="Min. 6 caracteres" required minLength={6} /><EyeOff size={18} /></span></label>
          <label>Confirmar contraseña<span><input name="passwordConfirmation" type="password" placeholder="Repite contrasena" required minLength={6} /><EyeOff size={18} /></span></label>
          <button className={`green-button${isCreated ? ' is-created' : ''}`} disabled={isSubmitting || isCreated}>
            {isCreated ? 'Cuenta creada' : isSubmitting ? 'Creando cuenta...' : 'Registrar'}
          </button>
          {status.text && <p className={`form-status auth-status auth-status--${status.tone}`} aria-live="polite">{status.text}</p>}
        </form>
      </section>
    </main>
  );
}
