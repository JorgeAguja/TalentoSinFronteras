import { Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { Footer } from '../components/Footer.jsx';
import { PublicNav } from '../components/PublicNav.jsx';
import { SectionLabel } from '../components/SectionLabel.jsx';

const fallbackNews = [
  {
    id: 'news-static-1',
    title: 'Nueva feria de emprendimientos locales',
    category: 'Comunidad',
    description: 'Pequenos negocios podran mostrar y vender sus productos, fomentando el comercio dentro de la comunidad.'
  },
  {
    id: 'news-static-2',
    title: 'Emprendedores aumentan sus ventas gracias a la plataforma',
    category: 'Crecimiento',
    description: 'Usuarios han mejorado la visibilidad de sus productos y conectado con nuevos clientes.'
  },
  {
    id: 'news-static-3',
    title: 'Nueva ruta de apoyo academico',
    category: 'Educacion',
    description: 'Usuarios independientes ofreceran acompanamiento academico y recursos de estudio a estudiantes nuevos.'
  }
];

/**
 * Public news page.
 * It derives news from publications of type "Noticia" and uses static news when the API is offline.
 * @returns {JSX.Element}
 */
export function News() {
  const [news, setNews] = useState(fallbackNews);

  useEffect(() => {
    api.publications()
      .then((items) => {
        const publishedNews = items.filter((item) => item.type === 'Noticia');
        setNews(publishedNews.length > 0 ? publishedNews : fallbackNews);
      })
      .catch(() => setNews(fallbackNews));
  }, []);

  return (
    <>
      <PublicNav />
      <main className="page">
        <section className="page-heading two-columns">
          <div>
            <SectionLabel>NOTICIAS DE LA COMUNIDAD</SectionLabel>
            <h1>Lo que esta pasando en tu comunidad</h1>
          </div>
          <p>
            Descubre historias de exito, nuevos negocios y actualizaciones relevantes que conectan a los usuarios y
            fortalecen la comunidad.
          </p>
        </section>
        <figure className="wide-video">
          <img src="/assets/generated/community-hero.jpg" alt="Vista de la comunidad" />
          <button aria-label="Reproducir noticia">
            <Play fill="currentColor" />
          </button>
        </figure>
        <section className="news-grid" id="noticias">
          {news.map((item, index) => (
            <article key={item.id}>
              <small>{item.category || `NOTICIA ${index + 1}`}</small>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </section>
        <section className="activity">
          <h2>Actividad de la comunidad</h2>
          <div className="activity-stats">
            {['2026 publicaciones activas', '+200 usuarios registrados', '+150 resenas realizadas', '+80 servicios disponibles'].map((item) => (
              <strong key={item}>{item}</strong>
            ))}
          </div>
        </section>
        <section className="growth-card">
          <div>
            <small>NUESTRO CRECIMIENTO</small>
            <h2>Como estamos impulsando el comercio local</h2>
            <p>Gracias a la conexion entre usuarios, la plataforma fortalece la economia local y abre nuevas oportunidades.</p>
          </div>
          <img src="/assets/generated/community-learning.jpg" alt="Reunion comunitaria" />
        </section>
      </main>
      <Footer />
    </>
  );
}
