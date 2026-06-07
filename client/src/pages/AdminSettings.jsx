import { Save, Settings } from 'lucide-react';
import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout.jsx';

const initialSettings = {
  platformName: 'Comunidad Local',
  supportEmail: 'soporte@comunidad.test',
  moderationMode: 'Revision manual',
  allowPublicRegister: true
};

/**
 * Administrator settings page.
 * Values are persisted in localStorage because they configure the academic demo environment.
 * @returns {JSX.Element}
 */
export function AdminSettings() {
  const stored = JSON.parse(localStorage.getItem('comunidadLocal.adminSettings') || 'null');
  const [settings, setSettings] = useState(stored || initialSettings);
  const [status, setStatus] = useState('');

  /**
   * Updates text/select/checkbox fields using the input name as settings key.
   * @param {React.ChangeEvent<HTMLInputElement|HTMLSelectElement>} event Field change event.
   */
  function updateField(event) {
    const { name, type, checked, value } = event.target;
    setSettings((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  /**
   * Persists current admin settings for the local demo session.
   * @param {React.FormEvent<HTMLFormElement>} event Submit event.
   */
  function submit(event) {
    event.preventDefault();
    localStorage.setItem('comunidadLocal.adminSettings', JSON.stringify(settings));
    setStatus('Configuracion guardada para esta demo.');
  }

  return (
    <DashboardLayout active="Configuracion" role="admin">
      <div className="dash-heading">
        <h1>Configuracion</h1>
      </div>
      <section className="admin-settings">
        <aside>
          <span><Settings size={30} /></span>
          <strong>Ajustes generales</strong>
          <p>Opciones basicas para personalizar la demo administrativa y documentar decisiones de moderacion.</p>
        </aside>
        <form className="profile-form" onSubmit={submit}>
          <label>Nombre de plataforma<input name="platformName" value={settings.platformName} onChange={updateField} /></label>
          <label>Correo de soporte<input name="supportEmail" type="email" value={settings.supportEmail} onChange={updateField} /></label>
          <label className="wide">Modo de moderacion<select name="moderationMode" value={settings.moderationMode} onChange={updateField}><option>Revision manual</option><option>Bloqueo preventivo</option><option>Solo reportes</option></select></label>
          <label className="settings-toggle wide"><input name="allowPublicRegister" type="checkbox" checked={settings.allowPublicRegister} onChange={updateField} /> Permitir registro publico de usuarios</label>
          <button className="green-pill" type="submit"><Save size={18} /> Guardar configuracion</button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </section>
    </DashboardLayout>
  );
}
