import { ChevronDown, LayoutDashboard, LogIn, LogOut, UserRound } from 'lucide-react';
import { useState } from 'react';
import { clearSession, getSession } from '../session.js';

const links = [
  ['/', 'Inicio'],
  ['/noticias', 'Noticias'],
  ['/publicaciones', 'Publicaciones'],
  ['/contacto', 'Contacto']
];

/**
 * Public navigation bar shared by landing, catalog, news, contact and publishing pages.
 * It reads the current session to show either login access or the user dashboard menu.
 * @returns {JSX.Element}
 */
export function PublicNav() {
  const path = window.location.pathname;
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const session = getSession();
  const sessionName = session?.user?.displayName || session?.user?.businessName || session?.user?.name || '';
  return (
    <header className="public-nav">
      <a className="brand" href="/" aria-label="Comunidad Local">
        Comunidad Local
      </a>
      <nav aria-label="Principal">
        {links.map(([href, label]) => (
          <a key={href} className={path === href ? 'active' : ''} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <a className="dark-button" href="/publicar">
          Publicar
        </a>
        {session ? (
          <div className="session-nav" aria-label="Sesion activa">
            <button
              className="session-user"
              type="button"
              aria-expanded={isPanelOpen}
              aria-haspopup="menu"
              onClick={() => setIsPanelOpen((current) => !current)}
            >
              <UserRound size={20} />
              <span>
                <small>Conectado</small>
                <strong>{sessionName.split(' ')[0]}</strong>
              </span>
              <ChevronDown size={15} />
            </button>
            {isPanelOpen && (
              <div className="session-menu" role="menu">
                <a href="/dashboard/publicaciones" role="menuitem">
                  <LayoutDashboard size={17} />
                  Ir al panel
                </a>
                <a href="/" role="menuitem" onClick={() => clearSession()}>
                  <LogOut size={17} />
                  Cerrar sesion
                </a>
              </div>
            )}
          </div>
        ) : (
          <a className="login-link" href="/login">
            <UserRound size={24} />
            <span>Ingresar</span>
            <LogIn className="sr-only" size={1} />
          </a>
        )}
      </div>
    </header>
  );
}
