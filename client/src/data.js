/**
 * Local publication fallback used when the API is offline.
 * It mirrors the backend seed data so public and admin views remain usable.
 */
export const samplePublications = [
  {
    id: 'p-1',
    title: 'Cuadernos y utiles escolares',
    type: 'Producto',
    category: 'Papeleria',
    description: 'Variedad de cuadernos, lapices, boligrafos y materiales esenciales para estudiantes.',
    ownerName: 'Papeleria Olga',
    views: 20,
    status: 'active',
    image: '/assets/generated/product-school.jpg'
  },
  {
    id: 'p-2',
    title: 'Apoyo emocional guiado',
    type: 'Servicio',
    category: 'Bienestar',
    description: 'Acompanamiento inicial a estudiantes que enfrentan ansiedad social.',
    ownerName: 'Servicios John',
    views: 10,
    status: 'active',
    image: '/assets/generated/service-support.jpg'
  },
  {
    id: 'p-3',
    title: 'Snacks y bebidas',
    type: 'Producto',
    category: 'Alimentos',
    description: 'Bebidas frias y productos rapidos ideales para el dia a dia.',
    ownerName: 'Papeleria Olga',
    views: 30,
    status: 'active',
    image: '/assets/generated/product-snacks.jpg'
  },
  {
    id: 'p-4',
    title: 'Publicacion bloqueada por incumplir normas',
    type: 'Producto',
    category: 'Revision',
    description: 'Contenido retirado por politicas de comunidad.',
    ownerName: 'John Miles',
    views: 4,
    status: 'blocked',
    image: '/assets/generated/publication-muted.jpg'
  },
  {
    id: 'p-5',
    title: 'Tutorias de matematicas',
    type: 'Servicio',
    category: 'Educacion',
    description: 'Clases de refuerzo en algebra, calculo basico y preparacion para evaluaciones.',
    ownerName: 'Tutorias Sofia',
    views: 18,
    status: 'active',
    image: '/assets/generated/service-support.jpg'
  },
  {
    id: 'p-6',
    title: 'Combos de snacks para clase',
    type: 'Producto',
    category: 'Alimentos',
    description: 'Paquetes de snacks, bebidas y frutas para estudiantes durante la jornada academica.',
    ownerName: 'Tienda Mariana',
    views: 22,
    status: 'active',
    image: '/assets/generated/product-snacks.jpg'
  },
  {
    id: 'p-7',
    title: 'Accesorios para celular',
    type: 'Producto',
    category: 'Tecnologia',
    description: 'Cargadores, audifonos, soportes y accesorios practicos para estudiantes y vecinos.',
    ownerName: 'Tecnologia Movil',
    views: 12,
    status: 'active',
    image: '/assets/generated/product-school.jpg'
  },
  {
    id: 'p-8',
    title: 'Feria de emprendimientos locales',
    type: 'Noticia',
    category: 'Comunidad',
    description: 'La comunidad prepara una feria para que tiendas, servicios y emprendimientos muestren sus ofertas.',
    ownerName: 'Comunidad Local',
    views: 9,
    status: 'active',
    image: '/assets/generated/community-learning.jpg'
  },
  {
    id: 'p-9',
    title: 'Nueva ruta de apoyo academico',
    type: 'Noticia',
    category: 'Educacion',
    description: 'Usuarios independientes ofreceran acompanamiento academico y recursos de estudio a estudiantes nuevos.',
    ownerName: 'Tutorias Sofia',
    views: 14,
    status: 'active',
    image: '/assets/generated/community-learning.jpg'
  },
  {
    id: 'p-10',
    title: 'Asesoria para hojas de vida',
    type: 'Servicio',
    category: 'Empleabilidad',
    description: 'Revision inicial de hoja de vida y preparacion para entrevistas laborales o academicas.',
    ownerName: 'Servicios John',
    views: 7,
    status: 'active',
    image: '/assets/generated/service-support.jpg'
  },
  {
    id: 'p-11',
    title: 'Tienda Mariana abre punto de atencion',
    type: 'Noticia',
    category: 'Comercio local',
    description: 'La tienda amplia sus horarios para apoyar a estudiantes con compras rapidas antes de clase.',
    ownerName: 'Tienda Mariana',
    views: 5,
    status: 'active',
    image: '/assets/generated/community-learning.jpg'
  }
];

/**
 * Months shown in the report dashboard prototype.
 */
export const months = ['Abril', 'Marzo', 'Febrero', 'Enero', 'Diciembre', 'Noviembre', 'Septiembre', 'Agosto'];

/**
 * Historic public counters kept for legacy/static sections.
 */
export const publicStats = {
  publications: 500,
  users: 200,
  reviews: 150,
  services: 80
};
