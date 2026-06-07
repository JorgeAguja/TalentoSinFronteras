import { Bookmark, Eye, Search, Share2, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { DashboardLayout } from '../components/DashboardLayout.jsx';

const fallback = [
  { id: 'b-1', title: 'Publicacion bloqueada por incumplir normas', type: 'Producto', createdAt: '2026-05-01T09:00:00.000Z' },
  { id: 'b-2', title: 'Contenido restringido por la plataforma', type: 'Servicio', createdAt: '2026-05-01T09:00:00.000Z' },
  { id: 'b-3', title: 'Este contenido no esta disponible', type: 'Noticia', createdAt: '2026-05-01T09:00:00.000Z' }
];

/**
 * Administrator page for content already blocked by moderation.
 * @returns {JSX.Element}
 */
export function AdminBlocked() {
  const [items, setItems] = useState(fallback);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.blocked().then(setItems).catch(() => setItems(fallback));
  }, []);

  const visibleItems = items.filter((item) => {
    const search = query.toLowerCase();
    return [item.title, item.type, item.status].some((value) => String(value).toLowerCase().includes(search));
  });

  return (
    <DashboardLayout active="Bloqueados" role="admin">
      <div className="dash-heading">
        <h1>Bloqueados</h1>
      </div>
      <div className="dashboard-stats compact">
        <article><strong>{items.length}</strong><span>Bloqueados</span></article>
        <article><strong>{items.filter((item) => item.type === 'Producto').length}</strong><span>Productos</span></article>
        <article><strong>{items.filter((item) => item.type === 'Servicio').length}</strong><span>Servicios</span></article>
      </div>
      <label className="dash-search"><Search size={18} aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar bloqueados" placeholder="Filtrar contenido bloqueado" /></label>
      <h3 className="green-title">Todos</h3>
      <div className="blocked-toolbar">
        <span>change view</span><Bookmark size={18} /> <span>Read Later</span><Eye size={18} /> <span>Hide</span>
      </div>
      <div className="blocked-list">
        {visibleItems.map((item, index) => (
          <article className={index === 0 ? 'highlight' : ''} key={item.id}>
            <span>{item.title}</span>
            <time>{new Date(item.createdAt).toLocaleDateString()}</time>
            <small>{item.type} - 4 min read</small>
            <Star size={18} />
            <Share2 size={18} />
          </article>
        ))}
      </div>
    </DashboardLayout>
  );
}
