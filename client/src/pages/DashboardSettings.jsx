import { Building2, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { DashboardLayout } from '../components/DashboardLayout.jsx';
import { currentUserId, getSession, saveSession } from '../session.js';

const emptyProfile = {
  name: '',
  responsibleName: '',
  businessName: '',
  nit: '',
  phone: '',
  address: '',
  city: '',
  accountType: ''
};

/**
 * Detects the Vite fallback HTML response or missing endpoint message.
 * This lets the profile form keep working locally when the API route is unavailable.
 * @param {string} message Error message returned by the API client.
 * @returns {boolean} True when local session fallback should be used.
 */
function isMissingProfileEndpoint(message) {
  return message.includes('Cannot PATCH') || message.includes('<!DOCTYPE') || message.includes('<html') || message.includes('/api/users/');
}

/**
 * Dashboard page for editing the commercial profile used by publications.
 * The saved business name becomes the public owner name in the catalog.
 */
export function DashboardSettings() {
  const [profile, setProfile] = useState(emptyProfile);
  const [status, setStatus] = useState('');
  const session = getSession();

  useEffect(() => {
    const sessionUser = session?.user || {};
    const fallback = {
      ...emptyProfile,
      ...sessionUser,
      responsibleName: sessionUser.responsibleName || sessionUser.name || '',
      businessName: sessionUser.businessName || sessionUser.displayName || sessionUser.name || ''
    };
    api.userProfile(currentUserId()).then((user) => setProfile({ ...emptyProfile, ...user })).catch(() => setProfile(fallback));
  }, []);

  function updateField(event) {
    setProfile((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  /**
   * Saves the commercial profile in the API or, as a fallback, in the current session.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   */
  async function submit(event) {
    event.preventDefault();
    setStatus('Guardando cambios...');
    try {
      const payload = {
        ...profile,
        responsibleName: profile.responsibleName || profile.name,
        businessName: profile.businessName || profile.name
      };
      const updated = await api.updateUserProfile(currentUserId(), payload);
      saveSession({ token: session?.token || `demo-token-${updated.id}`, user: updated });
      setProfile({ ...emptyProfile, ...updated });
      setStatus('Perfil actualizado. Tus publicaciones mostraran este nombre comercial.');
    } catch (error) {
      const payload = {
        ...profile,
        id: currentUserId(),
        responsibleName: profile.responsibleName || profile.name,
        businessName: profile.businessName || profile.name
      };
      if (isMissingProfileEndpoint(error.message)) {
        const localUser = { ...(session?.user || {}), ...payload, displayName: payload.businessName };
        saveSession({ token: session?.token || `demo-token-${localUser.id}`, user: localUser });
        setProfile({ ...emptyProfile, ...localUser });
        setStatus('Perfil guardado en esta sesion. Reinicia el API para sincronizarlo con el servidor.');
        return;
      }
      setStatus('No se pudo actualizar el perfil. Revisa que todos los campos esten completos.');
      return;
    }
  }

  return (
    <DashboardLayout active="Configuracion">
      <div className="dash-heading">
        <h1>Configuracion del perfil</h1>
      </div>
      <section className="settings-page">
        <aside className="profile-summary">
          <div className="profile-summary-header">
            <span className="profile-summary-icon"><Building2 size={28} /></span>
            <div>
              <small>Perfil visible</small>
              <strong>{profile.businessName || profile.name || 'Comercio local'}</strong>
            </div>
          </div>
          <p className="profile-summary-copy">Este sera el nombre que veran los usuarios en el catalogo y en tus publicaciones activas.</p>
          <dl className="profile-summary-meta">
            <div>
              <dt>Responsable</dt>
              <dd>{profile.responsibleName || profile.name || 'Sin asignar'}</dd>
            </div>
            <div>
              <dt>NIT</dt>
              <dd>{profile.nit || 'Pendiente'}</dd>
            </div>
          </dl>
        </aside>
        <form className="profile-form" onSubmit={submit}>
          <label>Nombre del responsable<input name="responsibleName" value={profile.responsibleName} onChange={updateField} required /></label>
          <label>Nombre del comercio<input name="businessName" value={profile.businessName} onChange={updateField} required /></label>
          <label>NIT<input name="nit" value={profile.nit} onChange={updateField} required /></label>
          <label>Tipo de cuenta<input name="accountType" value={profile.accountType} onChange={updateField} required /></label>
          <label>Telefono<input name="phone" value={profile.phone} onChange={updateField} required /></label>
          <label>Ciudad<input name="city" value={profile.city} onChange={updateField} required /></label>
          <label className="wide">Direccion<input name="address" value={profile.address} onChange={updateField} required /></label>
          <label className="wide">Nombre de usuario<input name="name" value={profile.name} onChange={updateField} required /></label>
          <button className="green-pill" type="submit"><Save size={18} /> Guardar perfil</button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </section>
    </DashboardLayout>
  );
}
