# Gabriel Yarbi · Portfolio

Portfolio personal de **Gabriel Yarbi**, desarrollador Full Stack especializado en Angular.
Muestra mis proyectos, empezando por **MyCatalog**: catálogos online para vendedores que hoy venden por WhatsApp.

**Sitio:** [gabrielyarbi-dev.vercel.app](https://gabrielyarbi-dev.vercel.app)

## Stack

- **Angular 21**: componentes standalone, signals y control flow (`@if`, `@for`)
- **Prerender (SSG)**: todas las páginas se generan como HTML estático en el build, incluido el detalle de cada proyecto
- **SCSS** con tokens de diseño propios
- **TypeScript** en modo estricto
- **Vercel** para el despliegue

## Estructura
```
src/app/
├── core/
│   ├── layout/     # header y footer
│   └── seo.ts      # títulos y metadatos por página
├── data/           # contenido tipado: perfil, experiencia y proyectos
├── models/         # interfaces
├── pages/          # home, proyectos, detalle, experiencia, sobre mí, contacto, 404
└── shared/         # componentes reutilizables: tarjetas de proyecto e íconos
```

El contenido de los proyectos vive en `src/app/data/projects.data.ts`.
Los datos de contacto (email, LinkedIn y ruta del CV) viven en `CONTACT`, en `src/app/data/profile.data.ts`.
Al agregar un proyecto nuevo, su página `/proyectos/:slug` se genera sola en el build.

## Cómo correrlo

Requiere Node.js 20.19 o superior.

```bash
npm install
npm start          # servidor de desarrollo en http://localhost:4200
npm run build      # build de producción en dist/portfolio/browser
```

## Contacto

- GitHub: [@gabrielyarbideveloper](https://github.com/gabrielyarbideveloper)
- LinkedIn: [Gabriel Horacio Yarbi](https://www.linkedin.com/in/gabriel-horacio-yarbi-185954211/)
- Email: [gabrielyarbi.developer@gmail.com](mailto:gabrielyarbi.developer@gmail.com)
