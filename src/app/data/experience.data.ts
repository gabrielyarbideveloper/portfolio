import { WorkExperience } from '@models/work-experience.model';

export const EXPERIENCE: WorkExperience[] = [
  {
    role: 'Founder & Full Stack Developer',
    company: 'MyCatalog',
    period: 'Mar 2026 – Actualidad',
    location: 'Producto propio',
    highlights: [
      'Diseñé y desarrollé una plataforma SaaS de catálogos online para emprendedores: tienda pública, ficha de producto, carrito con pedido por WhatsApp y panel de administración.',
      'Frontend en Angular con SSR y SEO técnico. Ya tiene usuarios registrados en Argentina, Chile, México y Perú.',
      'Modelé la base de datos en PostgreSQL con reglas de seguridad y validaciones de negocio en la propia base.',
      'Integré pagos por suscripción con planes y límites por plan.',
    ],
    stack: ['Angular', 'Supabase', 'PostgreSQL'],
    projectSlug: 'mycatalog',
    current: true,
  },
  {
    role: 'Full Stack Developer',
    company: 'SAILO',
    context: 'MUVIN, plataforma de logística y transporte',
    period: 'Mar 2022 – Mar 2026',
    location: 'Rosario, Argentina · Remoto',
    highlights: [
      'Desarrollé funcionalidades de frontend y backend en producción: reservas, gestión documental y flujos para transportistas.',
      'En la migración del monolito a servicios en Node.js, diseñé las tablas de un microservicio nuevo y trasladé los datos de tablas heredadas sin normalizar.',
      'Optimicé consultas y sumé una caché reutilizable para bajar la carga de la base y mejorar los tiempos de respuesta.',
      'Trabajé en Scrum (refinamiento y estimación) con QA y líderes técnicos.',
    ],
    stack: ['Angular', 'Node.js', 'PHP', 'Yii2'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Ministerio de Transporte de Chile',
    context: 'Sistema de Gestión de Licencias de Conducir (SGLC)',
    period: 'Nov 2021 – Mar 2022',
    location: 'Chile · Remoto',
    highlights: [
      'Desarrollé funcionalidades para el sistema de licencias de conducir que se usa en todo Chile.',
      'Resolví incidencias en producción de una plataforma crítica.',
      'Implementé guards de navegación para que no se pierdan datos en formularios largos.',
    ],
    stack: ['NestJS', 'Angular'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Ministerio de Transporte de Chile',
    context: 'Red.cl, gestión de señalética del transporte público',
    period: 'Oct 2020 – Nov 2021',
    location: 'Chile · Remoto',
    highlights: [
      'Desarrollé la plataforma de gestión de señalética que reemplazó un sistema hecho en Java.',
      'Integré el inicio de sesión centralizado con Keycloak.',
      'Programé la carga de archivos CSV y la generación de PDF para impresión en gran formato.',
    ],
    stack: ['Angular', 'Laravel', 'PostgreSQL', 'Keycloak'],
  },
];
