import { Publication } from '../models/Publication.js';
import { User } from '../models/User.js';

const now = '2026-06-02T10:00:00.000Z';

/**
 * In-memory repository used by the prototype.
 * It simulates persistence while keeping the project easy to run locally and in tests.
 * A future database adapter can replace this class without changing controllers.
 */
export class InMemoryDatabase {
  constructor() {
    this.users = [
      new User({
        id: 'u-1',
        name: 'Olga Mercedes',
        email: 'olga@comunidad.test',
        password: '123456',
        role: 'user',
        accountType: 'Tienda',
        businessName: 'Papeleria Olga',
        nit: '901234567-8',
        phone: '3001234567',
        address: 'Calle 21 # 8-15',
        createdAt: '2026-05-03T10:14:00.000Z'
      }),
      new User({
        id: 'u-2',
        name: 'John Miles',
        email: 'john@comunidad.test',
        password: '123456',
        role: 'user',
        accountType: 'Independiente',
        businessName: 'Servicios John',
        nit: '1020304050-1',
        phone: '3009876543',
        address: 'Carrera 7 # 12-40',
        createdAt: '2026-04-23T21:14:00.000Z'
      }),
      new User({
        id: 'u-3',
        name: 'Mariana Gomez',
        email: 'mariana@comunidad.test',
        password: '123456',
        role: 'user',
        accountType: 'Tienda',
        businessName: 'Tienda Mariana',
        nit: '901555777-2',
        phone: '3012223344',
        address: 'Diagonal 4 # 19-22',
        createdAt: '2026-05-12T08:20:00.000Z'
      }),
      new User({
        id: 'u-4',
        name: 'Sofia Diaz',
        email: 'sofia@comunidad.test',
        password: '123456',
        role: 'user',
        accountType: 'Independiente',
        businessName: 'Tutorias Sofia',
        nit: '1022334455-6',
        phone: '3025556677',
        address: 'Calle 9 # 14-11',
        createdAt: '2026-06-01T16:45:00.000Z'
      }),
      new User({
        id: 'u-5',
        name: 'Carlos Rojas',
        email: 'carlos@comunidad.test',
        password: '123456',
        role: 'user',
        accountType: 'Emprendimiento',
        businessName: 'Tecnologia Movil',
        nit: '900888444-1',
        phone: '3041112233',
        address: 'Carrera 12 # 6-18',
        createdAt: '2026-03-15T11:00:00.000Z'
      }),
      new User({
        id: 'u-6',
        name: 'Diego Pardo',
        email: 'diego@comunidad.test',
        password: '123456',
        role: 'user',
        status: 'inactive',
        accountType: 'Tienda',
        businessName: 'Variedades Diego',
        nit: '900777222-4',
        phone: '3052221144',
        address: 'Calle 18 # 3-30',
        createdAt: '2026-04-02T10:10:00.000Z'
      }),
      new User({ id: 'admin-1', name: 'Admin Comunidad', email: 'admin@comunidad.test', password: 'admin123', role: 'admin', accountType: 'Administrador', businessName: 'Comunidad Local', createdAt: now })
    ];
    this.publications = [
      new Publication({
        id: 'p-1',
        title: 'Cuadernos y utiles escolares',
        type: 'Producto',
        category: 'Papeleria',
        description: 'Variedad de cuadernos, lapices, boligrafos y materiales esenciales para estudiantes.',
        contactEmail: 'olga@comunidad.test',
        phone: '3001234567',
        ownerId: 'u-1',
        ownerName: 'Papeleria Olga',
        image: '/assets/generated/product-school.jpg',
        views: 20
      }),
      new Publication({
        id: 'p-2',
        title: 'Apoyo emocional guiado',
        type: 'Servicio',
        category: 'Bienestar',
        description: 'Acompanamiento inicial para estudiantes que enfrentan ansiedad social.',
        contactEmail: 'john@comunidad.test',
        phone: '3009876543',
        ownerId: 'u-2',
        ownerName: 'Servicios John',
        image: '/assets/generated/service-support.jpg',
        views: 10
      }),
      new Publication({
        id: 'p-3',
        title: 'Snacks y bebidas',
        type: 'Producto',
        category: 'Alimentos',
        description: 'Bebidas frias y productos rapidos ideales para el dia a dia.',
        contactEmail: 'olga@comunidad.test',
        phone: '3001234567',
        ownerId: 'u-1',
        ownerName: 'Papeleria Olga',
        image: '/assets/generated/product-snacks.jpg',
        views: 30
      }),
      new Publication({
        id: 'p-4',
        title: 'Publicacion bloqueada por incumplir normas',
        type: 'Producto',
        category: 'Revision',
        description: 'Contenido retirado por politicas de comunidad.',
        contactEmail: 'revision@comunidad.test',
        phone: '0000000000',
        ownerId: 'u-2',
        ownerName: 'John Miles',
        image: '/assets/generated/publication-muted.jpg',
        views: 4,
        status: 'blocked',
        createdAt: '2026-05-01T09:00:00.000Z'
      }),
      new Publication({
        id: 'p-5',
        title: 'Tutorias de matematicas',
        type: 'Servicio',
        category: 'Educacion',
        description: 'Clases de refuerzo en algebra, calculo basico y preparacion para evaluaciones.',
        contactEmail: 'sofia@comunidad.test',
        phone: '3025556677',
        ownerId: 'u-4',
        ownerName: 'Tutorias Sofia',
        image: '/assets/generated/service-support.jpg',
        views: 18,
        createdAt: '2026-05-20T15:30:00.000Z'
      }),
      new Publication({
        id: 'p-6',
        title: 'Combos de snacks para clase',
        type: 'Producto',
        category: 'Alimentos',
        description: 'Paquetes de snacks, bebidas y frutas para estudiantes durante la jornada academica.',
        contactEmail: 'mariana@comunidad.test',
        phone: '3012223344',
        ownerId: 'u-3',
        ownerName: 'Tienda Mariana',
        image: '/assets/generated/product-snacks.jpg',
        views: 22,
        createdAt: '2026-05-18T12:15:00.000Z'
      }),
      new Publication({
        id: 'p-7',
        title: 'Accesorios para celular',
        type: 'Producto',
        category: 'Tecnologia',
        description: 'Cargadores, audifonos, soportes y accesorios practicos para estudiantes y vecinos.',
        contactEmail: 'carlos@comunidad.test',
        phone: '3041112233',
        ownerId: 'u-5',
        ownerName: 'Tecnologia Movil',
        image: '/assets/generated/product-school.jpg',
        views: 12,
        createdAt: '2026-05-25T10:05:00.000Z'
      }),
      new Publication({
        id: 'p-8',
        title: 'Feria de emprendimientos locales',
        type: 'Noticia',
        category: 'Comunidad',
        description: 'La comunidad prepara una feria para que tiendas, servicios y emprendimientos muestren sus ofertas.',
        contactEmail: 'admin@comunidad.test',
        phone: '3000000000',
        ownerId: 'admin-1',
        ownerName: 'Comunidad Local',
        image: '/assets/generated/community-learning.jpg',
        views: 9,
        createdAt: '2026-06-03T09:00:00.000Z'
      }),
      new Publication({
        id: 'p-9',
        title: 'Nueva ruta de apoyo academico',
        type: 'Noticia',
        category: 'Educacion',
        description: 'Usuarios independientes ofreceran acompanamiento academico y recursos de estudio a estudiantes nuevos.',
        contactEmail: 'sofia@comunidad.test',
        phone: '3025556677',
        ownerId: 'u-4',
        ownerName: 'Tutorias Sofia',
        image: '/assets/generated/community-learning.jpg',
        views: 14,
        createdAt: '2026-06-04T13:25:00.000Z'
      }),
      new Publication({
        id: 'p-10',
        title: 'Asesoria para hojas de vida',
        type: 'Servicio',
        category: 'Empleabilidad',
        description: 'Revision inicial de hoja de vida y preparacion para entrevistas laborales o academicas.',
        contactEmail: 'john@comunidad.test',
        phone: '3009876543',
        ownerId: 'u-2',
        ownerName: 'Servicios John',
        image: '/assets/generated/service-support.jpg',
        views: 7,
        createdAt: '2026-05-28T17:40:00.000Z'
      }),
      new Publication({
        id: 'p-11',
        title: 'Tienda Mariana abre punto de atencion',
        type: 'Noticia',
        category: 'Comercio local',
        description: 'La tienda amplia sus horarios para apoyar a estudiantes con compras rapidas antes de clase.',
        contactEmail: 'mariana@comunidad.test',
        phone: '3012223344',
        ownerId: 'u-3',
        ownerName: 'Tienda Mariana',
        image: '/assets/generated/community-learning.jpg',
        views: 5,
        createdAt: '2026-06-05T08:05:00.000Z'
      })
    ];
    this.messages = [
      {
        id: 'm-1',
        name: 'Laura',
        lastName: 'Bernal',
        email: 'laura@test.com',
        type: 'Peticion',
        subject: 'Ayuda para publicar un producto',
        message: 'Necesito orientacion para crear una publicacion de mi negocio local.',
        status: 'open',
        createdAt: '2026-06-01T14:30:00.000Z'
      },
      {
        id: 'm-2',
        name: 'Carlos',
        lastName: 'Rojas',
        email: 'carlos@test.com',
        type: 'Sugerencia',
        subject: 'Agregar mas filtros al catalogo',
        message: 'Seria util poder filtrar publicaciones por barrio y tipo de comercio.',
        status: 'in_review',
        createdAt: '2026-06-02T09:10:00.000Z'
      }
    ];
    this.newsletter = [];
  }

  /**
   * Generates a readable unique id for demo records.
   * @param {string} prefix Entity prefix.
   * @returns {string} Generated id.
   */
  nextId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }
}
