import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeaturedProject } from '@shared/featured-project/featured-project';
import { FEATURED_PROJECT } from '@data/projects.data';
import { Icon } from '@shared/icon/icon';

interface HeroMetric {
  value: string;
  label: string;
}
@Component({
  selector: 'app-home',
  imports: [RouterLink, FeaturedProject,Icon],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})

export class Home {
  protected readonly featured = FEATURED_PROJECT;

  protected readonly metrics: HeroMetric[] = [
    { value: '5+ años', label: 'de experiencia full stack' },
    { value: '4 plataformas', label: 'en producción' },
    { value: '4 países', label: 'con usuarios registrados' },
  ];
}
