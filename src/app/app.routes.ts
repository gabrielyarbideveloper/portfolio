import { Routes } from '@angular/router';
import { About } from '@pages/about/about';
import { Contact } from '@pages/contact/contact';
import { Experience } from '@pages/experience/experience';
import { Home } from '@pages/home/home';
import { NotFound } from '@pages/not-found/not-found';
import { ProjectDetail } from '@pages/project-detail/project-detail';
import {
    projectDescriptionResolver,
    projectTitleResolver,
} from '@pages/project-detail/project-detail.resolvers';
import { Projects } from '@pages/projects/projects';

export const routes: Routes = [
    { path: '', component: Home },
    {
        path: 'proyectos',
        component: Projects,
        title: 'Proyectos',
        data: { description: 'Productos que diseñé y desarrollé de punta a punta, del modelo de datos a la interfaz.' },
    },
    {
        path: 'proyectos/:slug',
        component: ProjectDetail,
        title: projectTitleResolver,
        resolve: { description: projectDescriptionResolver },
    },
    {
        path: 'experiencia',
        component: Experience,
        title: 'Experiencia',
        data: { description: 'Más de 5 años en plataformas en producción: logística, sistemas del Ministerio de Transporte de Chile y un producto propio.' },
    },
    {
        path: 'sobre-mi',
        component: About,
        title: 'Sobre mí',
        data: { description: 'Desarrollador Full Stack de Jujuy, Argentina. Angular, Node.js/NestJS, PHP/Laravel y PostgreSQL.' },
    },
    {
        path: 'contacto',
        component: Contact,
        title: 'Contacto',
        data: { description: 'Contacto para búsquedas laborales o proyectos: email, LinkedIn y CV.' },
    },
    {
        path: '404',
        component: NotFound,
        title: 'Página no encontrada',
        data: { robots: 'noindex' },
    },

    {
        path: '**',
        component: NotFound,
        title: 'Página no encontrada',
        data: { robots: 'noindex' },
    },
];
