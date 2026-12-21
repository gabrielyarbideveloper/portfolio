import { Project } from '@models/project.model';

export const PROJECTS: Project[] = [
    {
        slug: 'mycatalog',
        title: 'MyCatalog',
        summary:
            'Catálogos online para emprendedores que venden por WhatsApp: productos, talles, colores y pedidos, con presencia en Google.',
        role: 'Founder & Full Stack Developer',
        period: 'Mar 2026 – Actualidad',
        stack: ['Angular 21', 'Supabase', 'SSR', 'PostgreSQL', 'Vercel', 'Cloudinary'],
        highlights: [
            'Diseñé y desarrollé una plataforma SaaS: tienda pública, ficha de producto, carrito con pedido por WhatsApp y panel de administración.',
            'Frontend en Angular con SSR y SEO técnico: sitemap, metadatos por tienda y optimización con PageSpeed.',
            'Modelé la base en PostgreSQL con reglas de seguridad (RLS) y validaciones de negocio en la propia base.',
            'Integré pagos por suscripción con planes y límites por plan.',
            'Armé el sistema de diseño (tokens y componentes reutilizables) y la landing animada del producto.',
            'Organizo el trabajo en Linear con tareas chicas y revisables, y reviso cada cambio, incluso los asistidos por IA.',
        ],
        sections: [
            {
                title: 'El problema',
                body: 'Muchos emprendedores venden por WhatsApp e Instagram: mandan fotos sueltas, repiten precios a mano y no aparecen en Google cuando alguien busca lo que venden.',
            },
            {
                title: 'La solución',
                body: 'Una tienda online propia en minutos: catálogo con talles y colores, ficha de producto, carrito y pedido directo por WhatsApp, más un panel para administrar todo. Tiene tres planes: Gratis, Emprendedor y PRO.',
            },
            {
                title: 'Cómo está hecho',
                body: 'Angular 21 con SSR, signals y componentes standalone, para que Google indexe cada tienda. El backend es Supabase: PostgreSQL con RLS, triggers PL/pgSQL que validan talles y colores, funciones RPC y Edge Functions. Las imágenes van por Cloudinary y el deploy, por Vercel.',
            },
            {
                title: 'Resultados',
                body: 'Está en producción en mycatalog.com.ar, con más de 90 páginas indexadas en Google y usuarios registrados en Argentina, Chile, México y Perú. Lo uso en mis propios emprendimientos para validar cada función con uso real.',
            },
        ],
        cover: {
            src: '/img/mycatalog-og.png',
            alt: 'MyCatalog: tu emprendimiento, en Google',
            width: 1200,
            height: 630,
        },
        screenshot: {
            src: '/img/mycatalog-mobile.webp',
            alt: 'Catálogo de MyCatalog en un celular',
            width: 390,
            height: 844,
        },
        links: [{ label: 'Ver sitio', url: 'https://www.mycatalog.com.ar' }],
        featured: true,
    },
];

export const FEATURED_PROJECT = PROJECTS.find((project) => project.featured);
