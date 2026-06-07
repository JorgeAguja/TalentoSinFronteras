import { Play } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';
import { Footer } from '../components/Footer.jsx';
import { PublicNav } from '../components/PublicNav.jsx';
import { SectionLabel } from '../components/SectionLabel.jsx';

const statColors = {
  publications: '#bff3c6',
  services: '#a891ea',
  users: '#fff1c7',
  feedback: '#ffd45f',
  registrations: '#e97db2'
};

const emptyChart = [
  { key: 'publications', label: 'publicaciones activas', value: 0, percent: 0 },
  { key: 'services', label: 'servicios ofrecidos', value: 0, percent: 0 },
  { key: 'users', label: 'usuarios activos', value: 0, percent: 0 },
  { key: 'feedback', label: 'sugerencias recibidas', value: 0, percent: 0 },
  { key: 'registrations', label: 'nuevos registros', value: 0, percent: 0 }
];

const emptyStats = {
  publications: 0,
  users: 0,
  services: 0,
  feedback: 0,
  registrations: 0,
  views: 0,
  chart: emptyChart
};

/**
 * Normalizes backend statistics so the landing chart can render even with partial data.
 * @param {object} data Raw API response.
 * @returns {object} Complete stats object with numeric chart values.
 */
function normalizeStats(data = {}) {
  const chart = Array.isArray(data.chart) && data.chart.length ? data.chart : emptyChart;
  return {
    ...emptyStats,
    ...data,
    chart: chart.map((segment) => ({
      key: segment.key,
      label: segment.label,
      value: Number(segment.value) || 0,
      percent: Number(segment.percent) || 0
    }))
  };
}

/**
 * Resolves the color used by a statistic segment.
 * @param {string} key Statistic key.
 * @returns {string} CSS color.
 */
function statColor(key) {
  return statColors[key] || '#bff3c6';
}

/**
 * Builds the CSS conic-gradient consumed by the donut chart.
 * @param {Array<{ key: string, percent: number }>} chart Chart segments.
 * @returns {string} CSS gradient declaration.
 */
function chartGradient(chart) {
  const activeSegments = chart.filter((segment) => segment.percent > 0);
  if (!activeSegments.length) {
    return 'conic-gradient(#292423 0 100%)';
  }
  let start = 0;
  return `conic-gradient(${activeSegments.map((segment) => {
    const end = start + segment.percent;
    const stop = `${statColor(segment.key)} ${start}% ${end}%`;
    start = end;
    return stop;
  }).join(', ')})`;
}

/**
 * Landing page with public value proposition, live counters and community sections.
 * @returns {JSX.Element}
 */
export function Home() {
  const [stats, setStats] = useState(emptyStats);
  const [statsError, setStatsError] = useState('');
  const [isStatsLoading, setIsStatsLoading] = useState(true);

  const loadStats = useCallback(async () => {
    setIsStatsLoading(true);
    setStatsError('');
    try {
      setStats(normalizeStats(await api.stats()));
    } catch {
      setStatsError('No se pudieron cargar las estadisticas.');
    } finally {
      setIsStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const gradient = chartGradient(stats.chart);
  const chartLabel = stats.chart.map((segment) => `${segment.percent}% ${segment.label}`).join(', ');

  return (
    <>
      <PublicNav />
      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Contacta con tu comunidad y apoya el comercio local</h1>
            <a className="white-button" href="/publicaciones">
              Explorar productos
            </a>
          </div>
          <div className="hero-metrics">
            <strong>+{stats.publications} publicaciones activas</strong>
            <span />
            <strong>+{stats.users} usuarios activos</strong>
          </div>
        </section>

        <section className="split-section">
          <div>
            <SectionLabel>SOBRE LA PLATAFORMA</SectionLabel>
            <h2>Conectamos personas, productos y servicios en tu comunidad</h2>
            <p>
              Nuestra plataforma permite a productores, comerciantes y prestadores de servicios dar a conocer sus ofertas
              dentro de su comunidad. Facilitamos la conexion directa entre usuarios y mejoramos la visibilidad de los
              negocios locales.
            </p>
            <a className="green-button" href="/noticias">
              Explorar mas
            </a>
          </div>
          <figure className="video-card">
            <img src="/assets/generated/community-learning.jpg" alt="Personas colaborando en comunidad" />
            <button aria-label="Reproducir video">
              <Play fill="currentColor" />
            </button>
          </figure>
        </section>

        <section className="offer-section">
          <div>
            <SectionLabel>QUE OFRECEMOS</SectionLabel>
            <h2>Facilitamos la compra, venta y conexion dentro de tu comunidad</h2>
            <p>Encuentra productos y servicios cercanos, publica tus propias ofertas y conecta directamente con otros miembros.</p>
            {['Publicar productos o servicios', 'Busqueda y filtros', 'Sistema de resenas', 'Conexion entre usuarios'].map((item, index) => (
              <article className="offer-item" key={item}>
                <span>{index + 1}</span>
                <div>
                  <h3>{item}</h3>
                  <p>Funcionalidad disenada para que la comunidad encuentre informacion clara, confiable y rapida.</p>
                </div>
              </article>
            ))}
          </div>
          <img src="/assets/generated/product-school.jpg" alt="Productos de papeleria local" />
        </section>

        <section className="stats-band">
          <div>
            <h2>Estadisticas de la plataforma</h2>
            <p>Estos datos muestran como los usuarios interactuan dentro de la plataforma.</p>
            <ul className="stats-list">
              {stats.chart.map((segment) => (
                <li key={segment.key}>
                  <span className="stats-dot" style={{ background: statColor(segment.key) }} />
                  <strong>{segment.percent}%</strong>
                  <em>{segment.label}</em>
                  <small>{segment.value}</small>
                </li>
              ))}
            </ul>
            <div className="live-metrics">
              <div>
                <strong>{stats.views}</strong>
                <span>vistas acumuladas en publicaciones</span>
              </div>
              <button className="stats-refresh" type="button" onClick={loadStats} disabled={isStatsLoading}>
                {isStatsLoading ? 'Actualizando' : 'Actualizar'}
              </button>
              {statsError && <span className="stats-error">{statsError}</span>}
            </div>
          </div>
          <div className="donut" aria-label={`Grafica de estadisticas: ${chartLabel}`} style={{ '--stats-chart': gradient }}>
            <span>{stats.chart.reduce((sum, segment) => sum + segment.value, 0)}</span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
