import { ResolveFn } from '@angular/router';
import { PROJECTS } from '@data/projects.data';

const findProject = (slug: string | null) => PROJECTS.find((project) => project.slug === slug);

export const projectTitleResolver: ResolveFn<string> = (route) =>
  findProject(route.paramMap.get('slug'))?.title ?? 'Proyecto no encontrado';

export const projectDescriptionResolver: ResolveFn<string> = (route) =>
  findProject(route.paramMap.get('slug'))?.summary ?? '';
