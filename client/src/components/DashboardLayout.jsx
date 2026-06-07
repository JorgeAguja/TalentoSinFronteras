import { ArrowLeft, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { clearSession, getSession } from '../session.js';

/**
 * Shared dashboard shell for user and admin pages.
 * @param {object} props Component props.
 * @param {string} props.active Current sidebar item.
 * @param {'user'|'admin'} props.role Dashboard role.
 * @param {React.ReactNode} props.children Page content.
 * @returns {JSX.Element}
 */
export function DashboardLayout({ active, role = 'user', children }) {
  const isAdmin = role === 'admin';
  const session = getSession();
  const [isAllowed, setIsAllowed] = useState(false);
  const userName = isAdmin ? 'Admin' : session?.user?.displayName || session?.user?.businessName || session?.user?.name || 'User';
  const initials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  const items = isAdmin
    ? [
        ['Publicaciones', '/admin/publicaciones'],
        ['PQRS', '/admin/pqrs'],
        ['Usuarios', '/admin/usuarios'],
        ['Bloqueados', '/admin/bloqueados'],
        ['Configuracion', '/admin/configuracion']
      ]
    : [
        ['Publicaciones', '/dashboard/publicaciones'],
        ['Reportes', '/dashboard/reportes'],
        ['Configuracion', '/dashboard/configuracion']
      ];

  useEffect(() => {
    if (!session) {
      window.location.href = isAdmin ? '/admin/login' : '/login';
      return;
    }
    if (session.user?.role && session.user.role !== role) {
      clearSession();
      window.location.href = isAdmin ? '/admin/login' : '/login';
      return;
    }
    if (session.user?.status && session.user.status !== 'active') {
      clearSession();
      window.location.href = '/login?blocked=1';
      return;
    }
    api.userProfile(session.user.id)
      .then((user) => {
        if (user.status !== 'active') {
          clearSession();
          window.location.href = '/login?blocked=1';
          return;
        }
        setIsAllowed(true);
      })
      .catch(() => setIsAllowed(true));
  }, []);

  if (!isAllowed) {
    return null;
  }

  return (
    <main className="dashboard-shell">
      <aside>
        <a className="site-link" href="/">
          <ArrowLeft size={18} /> Volver al sitio
        </a>
        <p>Panel</p>
        {items.map(([label, href]) => (
          <a key={label} className={active === label ? 'selected' : ''} href={href}>
            {label}
          </a>
        ))}
      </aside>
      <section className="dashboard-content">
        <div className="dash-top">
          <div className="dash-user">
            <span>{userName}</span>
            <b>{initials}</b>
          </div>
          <a className="logout-icon" href="/" onClick={() => clearSession()} aria-label="Cerrar sesion" title="Cerrar sesion">
            <LogOut size={18} />
          </a>
        </div>
        {children}
      </section>
    </main>
  );
}
