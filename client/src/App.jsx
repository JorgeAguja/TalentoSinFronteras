import { AdminBlocked } from './pages/AdminBlocked.jsx';
import { AdminPqrs } from './pages/AdminPqrs.jsx';
import { AdminPublications } from './pages/AdminPublications.jsx';
import { AdminSettings } from './pages/AdminSettings.jsx';
import { AdminUsers } from './pages/AdminUsers.jsx';
import { Contact } from './pages/Contact.jsx';
import { CreatePublication } from './pages/CreatePublication.jsx';
import { DashboardPublications } from './pages/DashboardPublications.jsx';
import { DashboardReportDownload } from './pages/DashboardReportDownload.jsx';
import { DashboardReports } from './pages/DashboardReports.jsx';
import { DashboardSettings } from './pages/DashboardSettings.jsx';
import { Home } from './pages/Home.jsx';
import { Login } from './pages/Login.jsx';
import { News } from './pages/News.jsx';
import { Publications } from './pages/Publications.jsx';
import { Register } from './pages/Register.jsx';

const routes = {
  '/': Home,
  '/noticias': News,
  '/publicaciones': Publications,
  '/publicar': CreatePublication,
  '/contacto': Contact,
  '/login': Login,
  '/admin/login': Login,
  '/registro': Register,
  '/dashboard/publicaciones': DashboardPublications,
  '/dashboard/reportes': DashboardReports,
  '/dashboard/reportes/descargar': DashboardReportDownload,
  '/dashboard/configuracion': DashboardSettings,
  '/admin/publicaciones': AdminPublications,
  '/admin/pqrs': AdminPqrs,
  '/admin/usuarios': AdminUsers,
  '/admin/bloqueados': AdminBlocked,
  '/admin/configuracion': AdminSettings
};

/**
 * Root component with a lightweight route map based on the current browser path.
 * The project does not need React Router for the academic prototype because the
 * navigation surface is small and every route renders a complete page.
 */
export function App() {
  const path = window.location.pathname;
  const Page = routes[path] || Home;
  return <Page role={path.startsWith('/admin') ? 'admin' : 'user'} />;
}
