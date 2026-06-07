import { Inbox, MailOpen, MessageSquare, Save, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';
import { DashboardLayout } from '../components/DashboardLayout.jsx';

const statusLabels = {
  open: 'Abierta',
  in_review: 'En revision',
  closed: 'Cerrada'
};

const fallbackCases = [
  {
    id: 'local-demo-1',
    name: 'Laura',
    lastName: 'Bernal',
    email: 'laura@test.com',
    type: 'Peticion',
    subject: 'Ayuda para publicar un producto',
    message: 'Necesito orientacion para crear una publicacion de mi negocio local.',
    status: 'open',
    createdAt: '2026-06-01T14:30:00.000Z'
  }
];

/**
 * Reads contact cases stored locally by the public contact fallback.
 * @returns {object[]} Locally persisted PQRS cases.
 */
function localCases() {
  return JSON.parse(localStorage.getItem('comunidadLocal.pqrs') || '[]');
}

/**
 * Stores only local PQRS cases so API cases remain authoritative.
 * @param {object[]} items Local cases.
 */
function saveLocalCases(items) {
  localStorage.setItem('comunidadLocal.pqrs', JSON.stringify(items));
}

/**
 * Administrator page for PQRS intake, filtering, state changes and resolution notes.
 * @returns {JSX.Element}
 */
export function AdminPqrs() {
  const [cases, setCases] = useState(fallbackCases);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [selectedCase, setSelectedCase] = useState(null);
  const [resolution, setResolution] = useState({ solved: false, adminComment: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    api.contactMessages()
      .then((items) => {
        const stored = localCases();
        const ids = new Set(items.map((item) => item.id));
        setCases([...stored.filter((item) => !ids.has(item.id)), ...items]);
      })
      .catch(() => setCases(localCases().length ? localCases() : fallbackCases));
  }, []);

  const visibleCases = useMemo(() => cases.filter((item) => {
    const search = query.toLowerCase();
    const matchesText = [item.name, item.lastName, item.email, item.type, item.subject, item.message, item.status]
      .some((value) => String(value).toLowerCase().includes(search));
    const matchesType = typeFilter === 'Todos' || item.type === typeFilter;
    const matchesStatus = statusFilter === 'Todos' || item.status === statusFilter;
    return matchesText && matchesType && matchesStatus;
  }), [cases, query, typeFilter, statusFilter]);

  const summary = useMemo(() => ({
    total: cases.length,
    open: cases.filter((item) => item.status === 'open').length,
    review: cases.filter((item) => item.status === 'in_review').length,
    closed: cases.filter((item) => item.status === 'closed').length
  }), [cases]);

  /**
   * Updates the workflow state of a PQRS case.
   * @param {object} item Case being updated.
   * @param {'open'|'in_review'|'closed'} status Next state.
   */
  async function changeStatus(item, status) {
    const updated = await api.changeContactStatus(item.id, status).catch(() => ({ ...item, status }));
    setCases((current) => {
      const next = current.map((caseItem) => (caseItem.id === item.id ? updated : caseItem));
      saveLocalCases(next.filter((caseItem) => caseItem.id.startsWith('local-')));
      return next;
    });
  }

  /**
   * Opens the resolution modal with the selected case data.
   * @param {object} item Case selected from the list.
   */
  function openCase(item) {
    setSelectedCase(item);
    setResolution({
      solved: item.solved === true,
      adminComment: item.adminComment || ''
    });
    setFormStatus('');
  }

  /**
   * Saves the admin resolution comment and final/in-review state.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   */
  async function submitResolution(event) {
    event.preventDefault();
    if (!selectedCase) return;
    const payload = {
      solved: resolution.solved,
      adminComment: resolution.adminComment.trim()
    };
    const updated = await api.resolveContactCase(selectedCase.id, payload)
      .catch(() => ({
        ...selectedCase,
        ...payload,
        status: payload.solved ? 'closed' : 'in_review',
        resolvedAt: new Date().toISOString()
      }));
    setCases((current) => {
      const next = current.map((item) => (item.id === selectedCase.id ? updated : item));
      saveLocalCases(next.filter((item) => item.id.startsWith('local-')));
      return next;
    });
    setSelectedCase(updated);
    setFormStatus(payload.solved ? 'Caso marcado como solucionado.' : 'Comentario guardado. El caso continua en revision.');
  }

  return (
    <DashboardLayout active="PQRS" role="admin">
      <div className="dash-heading">
        <div>
          <h1>PQRS</h1>
          <p>Solicitudes recibidas desde el formulario de contacto publico.</p>
        </div>
      </div>

      <div className="dashboard-stats">
        <article><strong>{summary.total}</strong><span>Total</span></article>
        <article><strong>{summary.open}</strong><span>Abiertas</span></article>
        <article><strong>{summary.review}</strong><span>En revision</span></article>
        <article><strong>{summary.closed}</strong><span>Cerradas</span></article>
      </div>

      <div className="dash-filter-bar admin-toolbar">
        <label className="dash-search">
          <Search size={18} aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar PQRS" placeholder="Buscar por asunto, correo o mensaje" />
        </label>
        <label>Tipo<select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}><option>Todos</option><option>Peticion</option><option>Queja</option><option>Reclamo</option><option>Sugerencia</option><option>Solicitud</option></select></label>
        <label>Estado<select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>Todos</option><option value="open">Abiertas</option><option value="in_review">En revision</option><option value="closed">Cerradas</option></select></label>
      </div>

      <div className="pqrs-list">
        {visibleCases.map((item) => (
          <article key={item.id}>
            <span className={`pqrs-icon ${item.status === 'closed' ? 'is-closed' : ''}`}>
              {item.status === 'closed' ? <MailOpen size={22} /> : <Inbox size={22} />}
            </span>
            <div>
              <small>{item.type} - {new Date(item.createdAt).toLocaleDateString()}</small>
              <h2>{item.subject}</h2>
              <p>{item.message}</p>
              <strong>{item.name} {item.lastName}</strong>
              <a href={`mailto:${item.email}`}>{item.email}</a>
            </div>
            <div className="pqrs-actions">
              <span className={`visibility-badge ${item.status === 'closed' ? 'hidden' : 'visible'}`}>{statusLabels[item.status]}</span>
              <select value={item.status} onChange={(event) => changeStatus(item, event.target.value)} aria-label={`Cambiar estado de ${item.subject}`}>
                <option value="open">Abierta</option>
                <option value="in_review">En revision</option>
                <option value="closed">Cerrada</option>
              </select>
              <button className="outline-pill pqrs-open" type="button" onClick={() => openCase(item)}>
                <MessageSquare size={16} /> Abrir
              </button>
            </div>
          </article>
        ))}
      </div>
      {!visibleCases.length && <p className="empty-state">No hay casos PQRS que coincidan con los filtros.</p>}
      {selectedCase && (
        <div className="modal-backdrop" role="presentation">
          <section className="dash-detail modal-window pqrs-modal" role="dialog" aria-modal="true" aria-labelledby="pqrs-title">
            <button type="button" onClick={() => setSelectedCase(null)} aria-label="Cerrar detalle">x</button>
            <small>{selectedCase.type} - {new Date(selectedCase.createdAt).toLocaleDateString()}</small>
            <h2 id="pqrs-title">{selectedCase.subject}</h2>
            <p>{selectedCase.message}</p>
            <div className="pqrs-detail-grid">
              <p><strong>Solicitante</strong>{selectedCase.name} {selectedCase.lastName}</p>
              <p><strong>Correo</strong>{selectedCase.email}</p>
              <p><strong>Estado</strong>{statusLabels[selectedCase.status]}</p>
            </div>
            {selectedCase.adminComment && (
              <article className="case-resolution">
                <strong>{selectedCase.solved ? 'Solucionado' : 'No solucionado aun'}</strong>
                <p>{selectedCase.adminComment}</p>
                {selectedCase.resolvedAt && <small>Actualizado: {new Date(selectedCase.resolvedAt).toLocaleString()}</small>}
              </article>
            )}
            <form className="pqrs-resolution-form" onSubmit={submitResolution}>
              <fieldset>
                <legend>Resultado del caso</legend>
                <label><input type="radio" name="solved" checked={resolution.solved} onChange={() => setResolution((current) => ({ ...current, solved: true }))} /> Solucionado</label>
                <label><input type="radio" name="solved" checked={!resolution.solved} onChange={() => setResolution((current) => ({ ...current, solved: false }))} /> No solucionado</label>
              </fieldset>
              <label>Comentario de seguimiento
                <textarea
                  value={resolution.adminComment}
                  onChange={(event) => setResolution((current) => ({ ...current, adminComment: event.target.value }))}
                  placeholder="Describe que se hizo o que queda pendiente"
                  required
                />
              </label>
              <button className="green-pill" type="submit"><Save size={18} /> Guardar seguimiento</button>
              {formStatus && <p className="form-status">{formStatus}</p>}
            </form>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}
