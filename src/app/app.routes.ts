import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Projects } from './pages/projects/projects';
import { ProjectDetail } from './pages/project-detail/project-detail';
import { About } from './pages/about/about';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'proyectos', component: Projects },
  { path: 'proyectos/:slug', component: ProjectDetail },
  { path: 'sobre-mi', component: About },
  { path: '**', component: NotFound },
];
