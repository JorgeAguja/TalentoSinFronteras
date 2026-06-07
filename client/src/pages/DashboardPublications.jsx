import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { DashboardLayout } from '../components/DashboardLayout.jsx';
import { samplePublications } from '../data.js';
import { currentUserId } from '../session.js';

/**
 * User dashboard for managing the publications owned by the current session.
 * It supports search, visibility toggling and a detail modal with view counting.
 * @returns {JSX.Element}
 */
export function DashboardPublications() {
  const [items, setItems] = useState(samplePublications);
  const [summary, setSummary] = useState({ total: 0, active: 0, blocked: 0, views: 0 });
  const [query, setQuery] = useState('');
  const [detail, setDetail] = useState(null);

  /**
   * Loads the user's publications and summary counters from the API.
   * Falls back to local demo records when the backend is unavailable.
   */
  async function loadDashboard() {
    const ownerId = currentUserId();
    const loaded = await api.publications(`?includeBlocked=true&ownerId=${ownerId}`).catch(() => samplePublications);
    setItems(loaded);
    const loadedSummary = await api.publicationSummary(`?ownerId=${ownerId}`).catch(() => ({
      total: loaded.length,
      active: loaded.filter((item) => item.status === 'active').length,
      blocked: loaded.filter((item) => item.status === 'blocked').length,
      views: loaded.reduce((sum, item) => sum + item.views, 0)
    }));
    setSummary(loadedSummary);
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const filteredItems = items.filter((item) => {
    const search = query.toLowerCase();
    return [item.title, item.type, item.category, item.ownerName, item.status].some((value) => String(value).toLowerCase().includes(search));
  });

  /**
   * Toggles whether a publication is visible in the public catalog.
   * @param {object} item Publication selected in the dashboard table.
   */
  async function toggleStatus(item) {
    const nextStatus = item.status === 'active' ? 'inactive' : 'active';
    const updated = await api.changePublicationStatus(item.id, nextStatus).catch(() => ({ ...item, status: nextStatus }));
    setItems((current) => {
      const nextItems = current.map((publication) => (publication.id === item.id ? updated : publication));
      setSummary((currentSummary) => ({
        ...currentSummary,
        active: nextItems.filter((publication) => publication.status === 'active').length
      }));
      return nextItems;
    });
  }

  /**
   * Opens the active publication detail and increments its view counter.
   * @param {object} item Active publication.
   */
  async function showDetail(item) {
    if (item.status !== 'active') return;
    const updated = await api.addView(item.id).catch(() => ({ ...item, views: item.views + 1 }));
    setDetail(updated);
    setItems((current) => current.map((publication) => (publication.id === item.id ? updated : publication)));
    setSummary((current) => ({ ...current, views: current.views + 1 }));
  }

  return (
    <DashboardLayout active="Publicaciones">
      <div className="dash-heading">
        <h1>Mis Publicaciones</h1>
        <a className="green-pill" href="/publicar">Agregar Publicacion</a>
      </div>
      <div className="dashboard-stats">
        <article><strong>{summary.total}</strong><span>Total</span></article>
        <article><strong>{summary.active}</strong><span>Activas</span></article>
        <article><strong>{summary.blocked}</strong><span>Bloqueadas</span></article>
        <article><strong>{summary.views}</strong><span>Vistas</span></article>
      </div>
      <label className="dash-search">
        <Search size={18} aria-hidden="true" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar publicaciones" placeholder="Filtrar por nombre, categoria o estado" />
      </label>
      <table className="dash-table">
        <thead>
          <tr>
            <th>NAME</th>
            <th>Vistas</th>
            <th>Creador</th>
            <th>Estado</th>
            <th>Catalogo</th>
            <th>Ver detalles</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.views}</td>
              <td>{item.ownerName}</td>
              <td><button className={item.status === 'active' ? 'switch on' : 'switch'} onClick={() => toggleStatus(item)} aria-label={`Cambiar estado de ${item.title}`} /></td>
              <td>
                <span className={item.status === 'active' ? 'visibility-badge visible' : 'visibility-badge hidden'}>
                  {item.status === 'active' ? 'Visible' : 'Oculta'}
                </span>
              </td>
              <td>
                <button
                  className={item.status === 'active' ? 'mini-button' : 'mini-button outline is-disabled'}
                  disabled={item.status !== 'active'}
                  onClick={() => showDetail(item)}
                >
                  ver
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {detail && (
        <div className="modal-backdrop" role="presentation" onClick={() => setDetail(null)}>
          <section className="dash-detail modal-window" role="dialog" aria-modal="true" aria-labelledby="publicationDetailTitle" onClick={(event) => event.stopPropagation()}>
            <button onClick={() => setDetail(null)} aria-label="Cerrar detalle">×</button>
            <h2 id="publicationDetailTitle">{detail.title}</h2>
            <p>{detail.description}</p>
            <div>
              <span>Tipo: {detail.type}</span>
              <span>Categoria: {detail.category}</span>
              <span>Vistas: {detail.views}</span>
              <span>Estado: {detail.status}</span>
            </div>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}
