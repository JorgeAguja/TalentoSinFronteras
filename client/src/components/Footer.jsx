import { api } from '../api.js';

/**
 * Public site footer with newsletter subscription.
 * The subscription is persisted by the API in the prototype repository layer.
 */
export function Footer() {
  /**
   * Sends the newsletter form to the backend and resets the input.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   */
  async function subscribe(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email');
    await api.newsletter(email).catch(() => null);
    event.currentTarget.reset();
  }

  return (
    <footer className="site-footer">
      <div className="footer-links">
        <div>
          <h4>Navegacion</h4>
          <a href="/publicaciones">Nosotros</a>
          <a href="/contacto">Contacto</a>
        </div>
        <div>
          <h4>Cuenta</h4>
          <a href="/login">Iniciar sesion</a>
          <a href="/registro">Registrarse</a>
          <a href="/publicar">Publicar</a>
        </div>
        <div>
          <h4>Connect</h4>
          <a href="/contacto">Soporte</a>
          <a href="/contacto">Terminos</a>
          <a href="/contacto">Condiciones</a>
        </div>
      </div>
      <form className="newsletter" onSubmit={subscribe}>
        <h3>Recibe novedades de productos y servicios locales</h3>
        <div>
          <input name="email" type="email" placeholder="Ingresa tu correo" aria-label="Correo para novedades" required />
          <button>Subscribete</button>
        </div>
      </form>
    </footer>
  );
}
