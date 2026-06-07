import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { DashboardLayout } from '../components/DashboardLayout.jsx';

const fallbackUsers = [
  { id: 'u-1', name: 'Olga Mercedes', email: 'olga@comunidad.test', accountType: 'Tienda', city: 'Usme', status: 'active', publications: 2, createdAt: '2026-05-03T10:14:00.000Z' },
  { id: 'u-2', name: 'John Miles', email: 'john@comunidad.test', accountType: 'Independiente', city: 'Usme', status: 'active', publications: 3, createdAt: '2026-04-23T21:14:00.000Z' },
  { id: 'u-3', name: 'Mariana Gomez', email: 'mariana@comunidad.test', accountType: 'Tienda', city: 'Usme', status: 'active', publications: 2, createdAt: '2026-05-12T08:20:00.000Z' },
  { id: 'u-4', name: 'Sofia Diaz', email: 'sofia@comunidad.test', accountType: 'Independiente', city: 'Usme', status: 'active', publications: 2, createdAt: '2026-06-01T16:45:00.000Z' },
  { id: 'u-5', name: 'Carlos Rojas', email: 'carlos@comunidad.test', accountType: 'Emprendimiento', city: 'Usme', status: 'active', publications: 1, createdAt: '2026-03-15T11:00:00.000Z' },
  { id: 'u-6', name: 'Diego Pardo', email: 'diego@comunidad.test', accountType: 'Tienda', city: 'Usme', status: 'inactive', publications: 0, createdAt: '2026-04-02T10:10:00.000Z' }
];

/**
 * Administrator page for reviewing and activating/deactivating user accounts.
 * @returns {JSX.Element}
 */
export function AdminUsers() {
  const [users, setUsers] = useState(fallbackUsers);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.users().then(setUsers).catch(() => setUsers(fallbackUsers));
  }, []);

  const visibleUsers = users
    .filter((user) => user.role !== 'admin')
    .filter((user) => {
      const search = query.toLowerCase();
      return [user.name, user.email, user.accountType, user.city, user.status].some((value) => String(value).toLowerCase().includes(search));
    });

  /**
   * Switches a user between active and inactive states.
   * @param {object} user User selected by the administrator.
   */
  async function toggleUser(user) {
    const nextStatus = user.status === 'active' ? 'inactive' : 'active';
    const updated = await api.changeUserStatus(user.id, nextStatus).catch(() => ({ ...user, status: nextStatus }));
    setUsers((current) => current.map((item) => (item.id === user.id ? { ...item, ...updated } : item)));
  }

  return (
    <DashboardLayout active="Usuarios" role="admin">
      <div className="dash-heading">
        <h1>Usuarios</h1>
      </div>
      <div className="dashboard-stats compact">
        <article><strong>{users.filter((user) => user.role !== 'admin').length}</strong><span>Usuarios</span></article>
        <article><strong>{users.filter((user) => user.status === 'active' && user.role !== 'admin').length}</strong><span>Activos</span></article>
        <article><strong>{users.reduce((sum, user) => sum + (user.publications || 0), 0)}</strong><span>Publicaciones</span></article>
      </div>
      <label className="dash-search"><Search size={18} aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar usuarios" placeholder="Filtrar usuarios" /></label>
      <table className="dash-table admin-table">
        <thead>
          <tr><th>NAME</th><th>Nombre</th><th>Correo</th><th>Creacion</th><th /></tr>
        </thead>
        <tbody>
          {visibleUsers.map((user) => (
            <tr key={user.id}>
              <td><span className="avatar" />{user.name}</td>
              <td>{user.name.split(' ')[0]}</td>
              <td>{user.email}</td>
              <td>{user.accountType}<br /><small>{new Date(user.createdAt).toLocaleDateString()}</small></td>
              <td><button className="outline-pill" onClick={() => toggleUser(user)}>{user.status === 'active' ? 'Desactivar' : 'Activar'}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </DashboardLayout>
  );
}
