import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';
import { DashboardLayout } from '../components/DashboardLayout.jsx';
import { samplePublications } from '../data.js';

/**
 * Administrator page for global publication moderation.
 * It lists all publication states, filters by text/type/status and lets the admin change moderation status.
 * @returns {JSX.Element}
 */
export function AdminPublications() {
  const [items, setItems] = useState(samplePublications);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState('Todos');

  useEffect(() => {
    api.publications('?includeBlocked=true').then(setItems).catch(() => setItems(samplePublications));
  }, []);

  const summary = useMemo(() => ({
    total: items.length,
    active: items.filter((item) => item.status === 'active').length,
    inactive: items.filter((item) => item.status === 'inactive').length,
    blocked: items.filter((item) => item.status === 'blocked').length
  }), [items]);

  const visibleItems = items.filter((item) => {
    const search = query.toLowerCase();
    const matchesText = [item.title, item.ownerName, item.category, item.type, item.status].some((value) =>
      String(value).toLowerCase().includes(search)
    );
    const matchesType = typeFilter === 'Todos' || item.type === typeFilter;
    const matchesStatus = statusFilter === 'Todos' || item.status === statusFilter;
    return matchesText && matchesType && matchesStatus;
  });

  /**
   * Applies the selected moderation status to a publication.
   * @param {object} item Publication being moderated.
   * @param {'active'|'inactive'|'blocked'} status New moderation state.
   */
  async function changeStatus(item, status) {
    const updated = await api.changePublicationStatus(item.id, status).catch(() => ({ ...item, status }));
    setItems((current) => current.map((publication) => (publication.id === item.id ? updated : publication)));
  }

  return (
    <DashboardLayout active="Publicaciones" role="admin">
      <div className="dash-heading">
        <h1>Publicaciones</h1>
      </div>
      <div className="dashboard-stats">
        <article><strong>{summary.total}</strong><span>Total</span></article>
        <article><strong>{summary.active}</strong><span>Activas</span></article>
        <article><strong>{summary.inactive}</strong><span>Inactivas</span></article>
        <article><strong>{summary.blocked}</strong><span>Bloqueadas</span></article>
      </div>
      <div className="dash-filter-bar admin-toolbar">
        <label className="dash-search"><Search size={18} aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar publicaciones" placeholder="Buscar por titulo, creador o categoria" /></label>
        <label>Tipo<select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}><option>Todos</option><option>Producto</option><option>Servicio</option><option>Noticia</option></select></label>
        <label>Estado<select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>Todos</option><option value="active">Activas</option><option value="inactive">Inactivas</option><option value="blocked">Bloqueadas</option></select></label>
      </div>
      <table className="dash-table admin-publications-table">
        <thead>
          <tr>
            <th>Publicacion</th>
            <th>Tipo</th>
            <th>Creador</th>
            <th>Vistas</th>
            <th>Estado</th>
            <th>Moderacion</th>
          </tr>
        </thead>
        <tbody>
          {visibleItems.map((item) => (
            <tr key={item.id}>
              <td><strong>{item.title}</strong><small>{item.category}</small></td>
              <td>{item.type}</td>
              <td>{item.ownerName}</td>
              <td>{item.views}</td>
              <td>
                <span className={item.status === 'active' ? 'visibility-badge visible' : 'visibility-badge hidden'}>
                  {item.status === 'active' ? 'Activa' : item.status === 'blocked' ? 'Bloqueada' : 'Inactiva'}
                </span>
              </td>
              <td>
                <select value={item.status} onChange={(event) => changeStatus(item, event.target.value)} aria-label={`Cambiar estado de ${item.title}`}>
                  <option value="active">Activa</option>
                  <option value="inactive">Oculta</option>
                  <option value="blocked">Bloqueada</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!visibleItems.length && <p className="empty-state">No hay publicaciones que coincidan con los filtros.</p>}
    </DashboardLayout>
  );
}
