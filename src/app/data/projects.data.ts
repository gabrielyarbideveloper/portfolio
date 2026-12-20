import { Project } from '../models/project.model';

export const PROJECTS: Project[] = [
  {
    slug: 'mycatalog',
    title: 'MyCatalog',
    summary: 'Catálogo web de productos.',
    role: 'Desarrollador',
    period: '2024',
    stack: ['Angular', 'TypeScript'],
    highlights: ['Catálogo de productos publicado en línea.'],
    links: [{ label: 'Sitio', url: 'https://www.mycatalog.com.ar' }],
    cover: '/img/mycatalog.jpg',
  },
];
