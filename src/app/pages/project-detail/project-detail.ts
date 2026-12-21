import { Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../data/projects.data';

@Component({
  selector: 'app-project-detail',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  readonly slug = input.required<string>();
  protected readonly project = computed(() => PROJECTS.find((p) => p.slug === this.slug()));
}
