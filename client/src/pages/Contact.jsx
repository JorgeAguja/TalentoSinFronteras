import { useState } from 'react';
import { Send } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner.jsx';
import { Footer } from '../components/Footer.jsx';
import { PublicNav } from '../components/PublicNav.jsx';
import { SectionLabel } from '../components/SectionLabel.jsx';
import { api } from '../api.js';

/**
 * Persists a PQRS request locally when the API is not available during a demo.
 * @param {object} payload Contact form payload.
 */
function saveLocalPqrs(payload) {
  const current = JSON.parse(localStorage.getItem('comunidadLocal.pqrs') || '[]');
  current.unshift({
    id: `local-${Date.now()}`,
    ...payload,
    status: 'open',
    createdAt: new Date().toISOString()
  });
  localStorage.setItem('comunidadLocal.pqrs', JSON.stringify(current));
}

/**
 * Public contact/PQRS page.
 * Requests are sent to the backend or stored locally so admin PQRS can still demonstrate the workflow.
 * @returns {JSX.Element}
 */
export function Contact() {
  const [status, setStatus] = useState('');

  /**
   * Sends the contact form and shows a confirmation message.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   */
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    const saved = await api.contact(payload).catch(() => null);
    if (!saved?.status || !saved?.subject) {
      saveLocalPqrs(payload);
    }
    setStatus('Solicitud enviada correctamente. Te responderemos lo antes posible.');
    form.reset();
  }

  return (
    <>
      <PublicNav />
      <main className="page">
        <section className="page-heading two-columns pale">
          <div>
            <SectionLabel>CONTACTO</SectionLabel>
            <h1>Ponte en contacto con nosotros</h1>
            <p>Tienes dudas, quejas o solicitudes? Escribenos y el equipo administrativo revisara tu caso.</p>
          </div>
          <img src="/assets/generated/contact-support.jpg" alt="Equipo de soporte" />
        </section>
        <section className="contact-form" aria-labelledby="contact-form-title">
          <div className="contact-form__intro">
            <div>
              <h2 id="contact-form-title">Envianos un mensaje</h2>
              <p>Completa el formulario con tus datos para recibir soporte.</p>
            </div>
          </div>
          <form onSubmit={submit}>
            <label>Nombre<input name="name" required /></label>
            <label>Apellido<input name="lastName" required /></label>
            <label className="wide">Correo<input name="email" type="email" required /></label>
            <label>Tipo de solicitud<select name="type" defaultValue="Peticion"><option>Peticion</option><option>Queja</option><option>Reclamo</option><option>Sugerencia</option><option>Solicitud</option></select></label>
            <label>Asunto<input name="subject" placeholder="Ej. Ayuda con una publicacion" required /></label>
            <label className="wide">Mensaje<textarea name="message" placeholder="Describe tu solicitud" required /></label>
            <div className="contact-form__actions">
              {status && <p className="form-status" aria-live="polite">{status}</p>}
              <button className="green-button" type="submit"><Send size={18} /> Enviar solicitud</button>
            </div>
          </form>
        </section>
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
