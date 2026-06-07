import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PublicNav } from '../components/PublicNav.jsx';
import { SectionLabel } from '../components/SectionLabel.jsx';
import { api } from '../api.js';
import { currentUserId, currentUserName, getSession } from '../session.js';

/**
 * Page that allows a community user to create a product, service or news publication.
 * The form demonstrates validation flow by sending data to the Express API.
 */
export function CreatePublication() {
  const [status, setStatus] = useState('');
  const [createdPublication, setCreatedPublication] = useState(null);
  const redirectTimer = useRef(null);
  const session = getSession();
  const publicName = session?.user?.displayName || session?.user?.businessName || session?.user?.name;

  useEffect(() => () => {
    window.clearTimeout(redirectTimer.current);
  }, []);

  /**
   * Builds the publication payload from the form and posts it to the backend.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   */
  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!session) {
      setStatus('Debes iniciar sesion para crear una publicacion.');
      return;
    }
    const created = await api.createPublication({ ...data, ownerId: currentUserId(), ownerName: currentUserName() }).catch(() => null);
    setCreatedPublication(created);
    setStatus(created ? '' : 'No se pudo crear la publicacion. Intenta nuevamente.');
    if (!created) return;
    event.currentTarget.reset();
    redirectTimer.current = window.setTimeout(() => {
      window.location.href = createdTarget(created);
    }, 900);
  }

  function createdLabel(publication) {
    const labels = {
      Noticia: 'Noticia creada',
      Producto: 'Producto creado',
      Servicio: 'Servicio creado'
    };
    return labels[publication?.type] || 'Producto creado';
  }

  function createdTarget(publication) {
    const targets = {
      Noticia: '/noticias#noticias',
      Producto: '/publicaciones#productos',
      Servicio: '/publicaciones#servicios'
    };
    return targets[publication?.type] || '/publicaciones#productos';
  }

  return (
    <>
      <PublicNav />
      <main className="create-page">
        <section className="page-heading two-columns pale">
          <div>
            <SectionLabel>CREAR PUBLICACION</SectionLabel>
            <h1>Publica tu producto o servicio</h1>
            <p>Comparte lo que ofreces con la comunidad. Completa el formulario y haz visible tu negocio o servicio.</p>
          </div>
          <aside>
            <h2>Informacion de publicacion</h2>
            <p>Tipo de publicacion: Producto / Servicio</p>
            <hr />
            <h3>Requisitos:</h3>
            <p>Informacion clara y veridica<br />Descripcion detallada<br />Datos de contacto validos</p>
          </aside>
        </section>
        {session ? (
          <section className="publication-form">
            <h2>Crea tu publicacion</h2>
            <p>Publicaras como <strong>{publicName}</strong>. Completa los datos para crear tu publicacion.</p>
            <form onSubmit={submit}>
              <label>Nombre<input name="title" required /></label>
              <label>Tipo<select name="type" defaultValue="Producto"><option>Producto</option><option>Servicio</option><option>Noticia</option></select></label>
              <label>Correo<input name="contactEmail" type="email" defaultValue={session.user.email} required /></label>
              <label>Telefono<input name="phone" placeholder="3001234567" required /></label>
              <label>Categoria<input name="category" placeholder="Papeleria, bienestar, alimentos..." required /></label>
              <label className="wide">Descripcion<textarea name="description" placeholder="Crea una breve descripcion" required /></label>
              <button className="green-button">Crear publicacion</button>
              <small>Nota: si tu publicacion infringe las normas de comunidad sera bajada.</small>
            </form>
            {status && <p className="form-status">{status}</p>}
            {createdPublication && (
              <aside className="created-publication-card" aria-live="polite">
                <CheckCircle2 size={28} aria-hidden="true" />
                <strong>{createdLabel(createdPublication)}</strong>
              </aside>
            )}
          </section>
        ) : (
          <section className="auth-required">
            <h2>Inicia sesion para publicar</h2>
            <p>Para mantener la seguridad de la comunidad, las publicaciones deben quedar asociadas a una cuenta.</p>
            <div>
              <a className="green-button" href="/login">Iniciar sesion</a>
              <a className="outline-action" href="/registro">Crear cuenta</a>
            </div>
            {status && <p className="form-status">{status}</p>}
          </section>
        )}
        <section className="map-section">
          <h2>Locales cercanos</h2>
          <div className="fake-map" aria-label="Mapa de locales cercanos">
            <span>OMNILIFE Y SEYTU COSMETICA</span>
            <strong>East 21st St</strong>
            <em>DMAC HUB</em>
          </div>
        </section>
      </main>
    </>
  );
}
