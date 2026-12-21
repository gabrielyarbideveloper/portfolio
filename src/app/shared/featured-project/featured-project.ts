import { Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from '@models/project.model';
import { Icon } from '@shared/icon/icon';
@Component({
  selector: 'app-featured-project',
  imports: [NgOptimizedImage, RouterLink,Icon],
  templateUrl: './featured-project.html',
  styleUrl: './featured-project.scss',
})
export class FeaturedProject {
  readonly project = input.required<Project>();
  protected readonly mainStack = computed(() => this.project().stack.slice(0, 3));
}
