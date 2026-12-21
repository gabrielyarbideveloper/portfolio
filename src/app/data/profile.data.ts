import { ProfileFact, SkillGroup } from '@models/profile.model';

export const CONTACT = {
  email: 'gabrielyarbi.developer@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabriel-horacio-yarbi-185954211',
  linkedinHandle: 'gabriel-horacio-yarbi',
  location: 'San Salvador de Jujuy, Argentina',
  cvUrl: '/cv-gabriel-yarbi.pdf',
} as const;

export const BIO: string[] = [
  'Soy Gabriel, desarrollador Full Stack de San Salvador de Jujuy, Argentina. Hace más de 5 años construyo plataformas web en producción con Angular, Node.js/NestJS y PHP/Laravel.',
  'Trabajé en una plataforma de logística y transporte, y en dos sistemas del Ministerio de Transporte de Chile. Hoy desarrollo MyCatalog, un producto propio que construí de punta a punta y que uso en mis propios emprendimientos.',
  'Uso IA en el día a día para ganar velocidad, con criterio propio: organizo el trabajo en tareas chicas y reviso cada cambio antes de subirlo.',
];

export const SKILLS: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['Angular (v6–21)', 'Signals', 'SSR', 'TypeScript', 'RxJS', 'SCSS', 'Tailwind', 'Angular Material'],
  },
  { title: 'Backend', items: ['Node.js', 'NestJS', 'PHP', 'Laravel', 'Yii2', 'APIs REST'] },
  { title: 'Datos', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase'] },
  {
    title: 'Infra',
    items: ['Vercel', 'Cloudinary', 'GitHub Actions', 'Docker', 'AWS serverless (básico)'],
  },
  {
    title: 'Forma de trabajo',
    items: ['Git', 'Scrum', 'Jira', 'Linear', 'Code review', 'Desarrollo asistido por IA'],
  },
];

export const PROFILE_FACTS: ProfileFact[] = [
  {
    label: 'Formación',
    value: 'Analista Programador Universitario · Universidad Nacional de Jujuy (2020)',
  },
  { label: 'Idiomas', value: 'Español nativo · Inglés básico' },
  { label: 'Modalidad', value: 'Remoto, desde Argentina' },
];
