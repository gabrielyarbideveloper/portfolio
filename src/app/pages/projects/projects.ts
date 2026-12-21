import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCard } from '@shared/project-card/project-card';
import { PROJECTS } from '@data/projects.data';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = PROJECTS
}
