import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Projects } from './pages/projects/projects';
import { ProjectDetail } from './pages/project-detail/project-detail';
import { Experience } from './pages/experience/experience';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'proyectos', component: Projects },
  { path: 'proyectos/:slug', component: ProjectDetail },
  { path: 'experiencia', component: Experience },
  { path: 'sobre-mi', component: About },
  { path: 'contacto', component: Contact },
  { path: '**', component: NotFound },
];
