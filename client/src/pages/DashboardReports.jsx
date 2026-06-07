import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { DashboardLayout } from '../components/DashboardLayout.jsx';
import { currentUserId } from '../session.js';

/**
 * User dashboard page listing available monthly reports.
 * @returns {JSX.Element}
 */
export function DashboardReports() {
  const [summary, setSummary] = useState({ total: 0, active: 0, blocked: 0, views: 0 });
  const [reports, setReports] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const ownerId = currentUserId();
    api.publicationSummary(`?ownerId=${ownerId}`).then(setSummary).catch(() => null);
    api.availableReports(ownerId).then(setReports).catch(() => setReports([]));
  }, []);

  const visibleReports = reports.filter((report) => {
    const search = query.toLowerCase();
    return [report.month, report.year, report.totalPublications, report.views].some((value) => String(value).toLowerCase().includes(search));
  });

  return (
    <DashboardLayout active="Reportes">
      <div className="dash-heading">
        <h1>Generacion de reportes</h1>
      </div>
      <div className="dashboard-stats compact">
        <article><strong>{summary.total}</strong><span>Publicaciones</span></article>
        <article><strong>{summary.active}</strong><span>Activas</span></article>
        <article><strong>{summary.views}</strong><span>Vistas</span></article>
      </div>
      <label className="dash-search"><Search size={18} aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar reportes" placeholder="Filtrar por mes o vistas" /></label>
      <h3 className="green-title">Todos</h3>
      <div className="report-list">
        {visibleReports.map((report) => (
          <article key={report.month}>
            <span>LB</span>
            <div>
              <h4>{report.month} {report.year}</h4>
              <small>{report.totalPublications} publicaciones - {report.views} vistas</small>
            </div>
            <a className="green-pill small" href={`/dashboard/reportes/descargar?month=${report.month}`}>Generar</a>
          </article>
        ))}
        {!visibleReports.length && <p className="empty-state">No hay reportes que coincidan con la busqueda.</p>}
      </div>
    </DashboardLayout>
  );
}
