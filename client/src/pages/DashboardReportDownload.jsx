import { Download, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { DashboardLayout } from '../components/DashboardLayout.jsx';
import { currentUserId } from '../session.js';

/**
 * User dashboard page that renders one monthly report and links to its CSV download.
 * @returns {JSX.Element}
 */
export function DashboardReportDownload() {
  const month = new URLSearchParams(window.location.search).get('month') || 'Mes';
  const [report, setReport] = useState(null);

  useEffect(() => {
    api.report(month, currentUserId()).then(setReport).catch(() => setReport({ month, year: 2026, details: [] }));
  }, [month]);

  return (
    <DashboardLayout active="Reportes">
      <section className="download-report">
        <div className="report-card">
          <span className="report-icon">
            <FileText size={34} />
          </span>

          <div>
            <small>Reporte generado</small>
            <h1>{report?.month || month} {report?.year || 2026}</h1>
            <p>Resumen mensual de publicaciones, estado y actividad acumulada del usuario.</p>
          </div>

          <div className="report-metrics">
            <article>
              <strong>{report?.totalPublications || 0}</strong>
              <span>Publicaciones</span>
            </article>
            <article>
              <strong>{report?.activePublications || 0}</strong>
              <span>Activas</span>
            </article>
            <article>
              <strong>{report?.blockedPublications || 0}</strong>
              <span>Bloqueadas</span>
            </article>
          </div>

          <div className="report-detail-list">
            <h2>Detalle del mes</h2>
            {(report?.details || []).map((item) => (
              <article key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.type} - {item.status}</span>
                </div>
                <b>{item.views} vistas</b>
              </article>
            ))}
          </div>

          <a className="download-action" href={`/api/reports/${encodeURIComponent(month)}/download?ownerId=${encodeURIComponent(currentUserId())}`} aria-label="Descargar reporte">
            <Download size={22} />
            Descargar CSV
          </a>
          <a className="outline-action" href="/dashboard/reportes">Volver a reportes</a>
        </div>
      </section>
    </DashboardLayout>
  );
}
