import { ArrowRight, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CtaBanner } from '../components/CtaBanner.jsx';
import { Footer } from '../components/Footer.jsx';
import { PublicNav } from '../components/PublicNav.jsx';
import { SectionLabel } from '../components/SectionLabel.jsx';
import { api } from '../api.js';
import { samplePublications } from '../data.js';

const fallbackServices = [
  { id: 'service-static-1', title: 'Apoyo emocional guiado', description: 'Brindamos acompanamiento inicial a estudiantes.', image: '/assets/generated/service-support.jpg' },
  { id: 'service-static-2', title: 'Publicacion de experiencias', description: 'Permite compartir vivencias de forma segura.', image: '/assets/generated/service-support.jpg' },
  { id: 'service-static-3', title: 'Recursos educativos', description: 'Contenido informativo y estrategias de apoyo.', image: '/assets/generated/service-support.jpg' },
  { id: 'service-static-4', title: 'Comunidad de apoyo', description: 'Conexion entre estudiantes y vecinos.', image: '/assets/generated/service-support.jpg' }
];

/**
 * Public catalog page for active products and services.
 * It fetches live publications, falls back to demo data and increments views when a visitor opens details.
 * @returns {JSX.Element}
 */
export function Publications() {
  const [publications, setPublications] = useState(samplePublications);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.publications().then(setPublications).catch(() => setPublications(samplePublications));
  }, []);

  const filteredPublications = publications.filter((item) => {
    const search = query.toLowerCase();
    return [item.title, item.category, item.type, item.ownerName].some((value) => String(value).toLowerCase().includes(search));
  });
  const productPublications = filteredPublications.filter((item) => item.type === 'Producto');
  const servicePublications = filteredPublications.filter((item) => item.type === 'Servicio');

  /**
   * Opens the publication detail and updates the view counter locally/API-side.
   * @param {object} item Publication selected by the visitor.
   */
  async function viewPublication(item) {
    const updated = await api.addView(item.id).catch(() => ({ ...item, views: item.views + 1 }));
    setPublications((current) => current.map((publication) => (publication.id === item.id ? updated : publication)));
    setSelected(updated);
  }

  return (
    <>
      <PublicNav />
      <main className="page">
        <section className="page-heading two-columns">
          <div>
            <SectionLabel>PUBLICACIONES</SectionLabel>
            <h1>Descubre lo que la comunidad esta publicando</h1>
            <p>Explora publicaciones de diferentes locales y usuarios en un solo lugar.</p>
          </div>
          <img src="/assets/generated/community-learning.jpg" alt="Grupo comunitario" />
        </section>

        <section className="catalog public-section">
          <div className="section-intro">
            <h2>Visita nuestros locales</h2>
            <p>Encuentra puntos locales cercanos y descubre productos o servicios utiles para la comunidad.</p>
          </div>
          <div className="local-grid">
            {['Papeleria El Estudiante', 'Tienda Don Jose', 'Tecnologia Movil', 'Variedades La Esquina'].map((local, index) => (
              <article key={local}>
                <img src={index % 2 === 0 ? '/assets/generated/product-school.jpg' : '/assets/generated/product-snacks.jpg'} alt={local} />
                <h3>{local}</h3>
                <p>Oferta de productos y servicios utiles para estudiantes y vecinos.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="products-section public-section" id="productos">
          <div className="section-intro">
            <h2>Productos de nuestros comerciantes</h2>
            <p className="section-helper">Solo aparecen publicaciones activas. Si el usuario las desactiva desde su dashboard, se ocultan automaticamente.</p>
            <label className="catalog-search">
              <span>Buscar publicacion</span>
              <div>
                <Search size={20} aria-hidden="true" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Producto, categoria o comerciante"
                />
              </div>
            </label>
          </div>
          <div className="product-grid">
            {productPublications.slice(0, 6).map((item) => (
              <article className="photo-card" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <small>{item.views} vistas - {item.type}</small>
                  <button onClick={() => viewPublication(item)}>Ver</button>
                </div>
              </article>
            ))}
          </div>
          {productPublications.length === 0 && <p className="empty-state">No hay productos activos con ese filtro.</p>}
          {selected && (
            <aside className="publication-detail" aria-live="polite">
              <button onClick={() => setSelected(null)} aria-label="Cerrar detalle">x</button>
              <img src={selected.image} alt={selected.title} />
              <div>
                <small>{selected.type} - {selected.category}</small>
                <h3>{selected.title}</h3>
                <p>{selected.description}</p>
                <dl>
                  <dt>Creador</dt>
                  <dd>{selected.ownerName}</dd>
                  <dt>Vistas</dt>
                  <dd>{selected.views}</dd>
                </dl>
              </div>
            </aside>
          )}
        </section>

        <CtaBanner />

        <section className="service-list public-section" id="servicios">
          <div className="section-intro">
            <h2>Servicios</h2>
            <p>Encuentra apoyo, acompanamiento y recursos ofrecidos por usuarios activos de la comunidad.</p>
          </div>
          <div className="service-grid">
            {(servicePublications.length > 0 ? servicePublications : fallbackServices).map((service) => (
              <article key={service.id}>
                <img src={service.image} alt={service.title} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="events public-section">
          <div className="section-intro">
            <h2>Eventos</h2>
            <p>Actividades de apoyo y encuentro para fortalecer la participacion local.</p>
          </div>
          <div className="event-grid">
            {['Taller: Como afrontar la ansiedad social en clase', 'Sesion grupal de apoyo entre estudiantes'].map((event, index) => (
              <article key={event}>
                <strong>{index === 0 ? '23' : '25'}<span>SEP</span></strong>
                <h3>{event}</h3>
                <a href="/contacto" aria-label={`Solicitar informacion sobre ${event}`}><ArrowRight size={28} /></a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
