import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CONTACT } from '@data/profile.data';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly cvUrl = CONTACT.cvUrl;
  protected readonly navItems: NavItem[] = [

    { label: 'Proyectos', path: '/proyectos' },
    { label: 'Experiencia', path: '/experiencia' },
    { label: 'Sobre mí', path: '/sobre-mi' },
    { label: 'Contacto', path: '/contacto' },
  ];

  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
